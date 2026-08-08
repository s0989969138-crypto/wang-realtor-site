import crypto from "node:crypto";
import { promises as fs } from "node:fs";
import path from "node:path";
import { ensureSchema, getPool, hasDatabase, isUniqueViolation } from "@/lib/db";

const DATA_DIR = path.join(process.cwd(), "data");
const DATABASE_FILE = path.join(DATA_DIR, "appointments.json");
const SEED_FILE = path.join(DATA_DIR, "appointments.seed.json");

export type AppointmentStatus = "confirmed" | "completed" | "cancelled";

export type Appointment = {
  id: string;
  name: string;
  phone: string;
  email: string;
  meetType: string;
  intent: string[];
  urgency: string | null;
  note: string;
  slotIso: string;
  status: AppointmentStatus;
  aiHeat: "high" | "mid" | "low";
  aiSuggestion: string;
  aiSummary: string;
  aiNextAction: string;
  previewFile: string | null;
  /** 依買方／賣方分流問到的答案，鍵值皆為 booking.ts 定義的 key */
  details: Record<string, string | string[]>;
  createdAt: string;
};

export class SlotConflictError extends Error {
  constructor() {
    super("這個時段剛剛被預約，請重新選擇。");
    this.name = "SlotConflictError";
  }
}

/**
 * 儲存空間唯讀。
 *
 * 沒接資料庫又部署到 Vercel 這類唯讀檔案系統時會發生。
 * 接上資料庫後就不會再出現。
 */
export class ReadOnlyStorageError extends Error {
  constructor() {
    super("目前無法寫入預約資料。");
    this.name = "ReadOnlyStorageError";
  }
}

const READ_ONLY_CODES = new Set(["EROFS", "EACCES", "EPERM", "ENOSPC"]);

function isReadOnlyError(error: unknown) {
  const code = (error as NodeJS.ErrnoException)?.code;
  return typeof code === "string" && READ_ONLY_CODES.has(code);
}

/* =========================================================
   Postgres（正式環境）
   ========================================================= */

type Row = {
  id: string;
  name: string;
  phone: string;
  email: string;
  meet_type: string;
  intent: unknown;
  urgency: string | null;
  note: string;
  slot_iso: Date;
  status: string;
  ai_heat: string;
  ai_suggestion: string;
  ai_summary: string;
  ai_next_action: string;
  preview_file: string | null;
  details: unknown;
  created_at: Date;
};

function fromRow(row: Row): Appointment {
  return {
    id: row.id,
    name: row.name,
    phone: row.phone,
    email: row.email,
    meetType: row.meet_type,
    intent: Array.isArray(row.intent) ? (row.intent as string[]) : [],
    urgency: row.urgency,
    note: row.note,
    slotIso: new Date(row.slot_iso).toISOString(),
    status: row.status as AppointmentStatus,
    aiHeat: row.ai_heat as Appointment["aiHeat"],
    aiSuggestion: row.ai_suggestion,
    aiSummary: row.ai_summary,
    aiNextAction: row.ai_next_action,
    previewFile: row.preview_file,
    details:
      row.details && typeof row.details === "object"
        ? (row.details as Appointment["details"])
        : {},
    createdAt: new Date(row.created_at).toISOString()
  };
}

async function dbAll(status = "all"): Promise<Appointment[]> {
  await ensureSchema();
  const db = getPool()!;
  const result =
    status === "all"
      ? await db.query<Row>(`SELECT * FROM appointments ORDER BY created_at DESC`)
      : await db.query<Row>(
          `SELECT * FROM appointments WHERE status = $1 ORDER BY created_at DESC`,
          [status]
        );
  return result.rows.map(fromRow);
}

/* =========================================================
   本機 JSON 檔（開發用）
   ========================================================= */

let writeQueue: Promise<unknown> = Promise.resolve();

function withLock<T>(operation: () => Promise<T>) {
  const run = writeQueue.then(operation, operation);
  writeQueue = run.catch(() => undefined);
  return run;
}

async function readJson(file: string): Promise<Appointment[]> {
  const raw = await fs.readFile(file, "utf8");
  const parsed = JSON.parse(raw);
  return Array.isArray(parsed) ? (parsed as Appointment[]) : [];
}

async function fileAll(): Promise<Appointment[]> {
  try {
    return await readJson(DATABASE_FILE);
  } catch (error) {
    if ((error as NodeJS.ErrnoException).code !== "ENOENT") throw error;
    try {
      return await readJson(SEED_FILE);
    } catch (seedError) {
      if ((seedError as NodeJS.ErrnoException).code !== "ENOENT") throw seedError;
      return [];
    }
  }
}

async function fileWrite(rows: Appointment[]) {
  try {
    await fs.mkdir(DATA_DIR, { recursive: true });
    const temporary = `${DATABASE_FILE}.${process.pid}.tmp`;
    await fs.writeFile(temporary, `${JSON.stringify(rows, null, 2)}\n`, "utf8");
    await fs.rename(temporary, DATABASE_FILE);
  } catch (error) {
    if (isReadOnlyError(error)) throw new ReadOnlyStorageError();
    throw error;
  }
}

/* =========================================================
   對外 API：兩種儲存共用同一組介面
   ========================================================= */

export async function readAppointments(): Promise<Appointment[]> {
  return hasDatabase ? dbAll("all") : fileAll();
}

export async function bookedSlots() {
  const rows = await readAppointments();
  return new Set(rows.filter((row) => row.status === "confirmed").map((row) => row.slotIso));
}

export async function listAppointments(status = "all") {
  if (hasDatabase) return dbAll(status);
  const rows = await fileAll();
  const filtered = status === "all" ? rows : rows.filter((row) => row.status === status);
  return filtered.sort((a, b) => b.createdAt.localeCompare(a.createdAt));
}

type CreateAppointmentInput = Omit<Appointment, "id" | "status" | "previewFile" | "createdAt">;

export async function createAppointment(input: CreateAppointmentInput) {
  const appointment: Appointment = {
    ...input,
    id: crypto.randomUUID(),
    status: "confirmed",
    previewFile: null,
    createdAt: new Date().toISOString()
  };

  if (hasDatabase) {
    await ensureSchema();
    const db = getPool()!;
    try {
      // 撞號由資料庫的唯一索引擋下，不需要先查再寫，
      // 因此兩人同時送出也不會同時通過。
      await db.query(
        `INSERT INTO appointments
           (id, name, phone, email, meet_type, intent, urgency, note, slot_iso,
            status, ai_heat, ai_suggestion, ai_summary, ai_next_action, details, created_at)
         VALUES ($1,$2,$3,$4,$5,$6::jsonb,$7,$8,$9,$10,$11,$12,$13,$14,$15::jsonb,$16)`,
        [
          appointment.id, appointment.name, appointment.phone, appointment.email,
          appointment.meetType, JSON.stringify(appointment.intent), appointment.urgency,
          appointment.note, appointment.slotIso, appointment.status, appointment.aiHeat,
          appointment.aiSuggestion, appointment.aiSummary, appointment.aiNextAction,
          JSON.stringify(appointment.details ?? {}), appointment.createdAt
        ]
      );
    } catch (error) {
      if (isUniqueViolation(error)) throw new SlotConflictError();
      throw error;
    }
    return appointment;
  }

  return withLock(async () => {
    const rows = await fileAll();
    if (rows.some((row) => row.status === "confirmed" && row.slotIso === input.slotIso)) {
      throw new SlotConflictError();
    }
    rows.push(appointment);
    await fileWrite(rows);
    return appointment;
  });
}

export async function attachPreview(id: string, previewFile: string) {
  if (hasDatabase) {
    await ensureSchema();
    await getPool()!.query(`UPDATE appointments SET preview_file = $2 WHERE id = $1`, [
      id,
      previewFile
    ]);
    return;
  }
  return withLock(async () => {
    const rows = await fileAll();
    const appointment = rows.find((row) => row.id === id);
    if (!appointment) return;
    appointment.previewFile = previewFile;
    await fileWrite(rows);
  });
}

export async function updateAppointmentStatus(id: string, status: AppointmentStatus) {
  if (hasDatabase) {
    await ensureSchema();
    const result = await getPool()!.query<Row>(
      `UPDATE appointments SET status = $2 WHERE id = $1 RETURNING *`,
      [id, status]
    );
    return result.rows[0] ? fromRow(result.rows[0]) : null;
  }
  return withLock(async () => {
    const rows = await fileAll();
    const appointment = rows.find((row) => row.id === id);
    if (!appointment) return null;
    appointment.status = status;
    await fileWrite(rows);
    return appointment;
  });
}

export async function resetDemoAppointments() {
  if (hasDatabase) {
    await ensureSchema();
    await getPool()!.query(`DELETE FROM appointments`);
    return;
  }
  return withLock(async () => {
    try {
      await fs.unlink(DATABASE_FILE);
    } catch (error) {
      if ((error as NodeJS.ErrnoException).code !== "ENOENT") throw error;
    }
  });
}
