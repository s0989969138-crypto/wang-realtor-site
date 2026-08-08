import { Pool } from "pg";

/**
 * 資料庫連線。
 *
 * 有設定連線字串時走 Postgres（正式環境），
 * 沒設定時回傳 null，appointment-store 會自動改用本機 JSON 檔（本機開發）。
 *
 * 連線字串會由 Vercel 的資料庫整合自動注入，不需要手動填。
 * 其他平台（Supabase 等）則設定 DATABASE_URL 即可。
 */
const CONNECTION_STRING =
  process.env.POSTGRES_URL ||
  process.env.DATABASE_URL ||
  process.env.POSTGRES_PRISMA_URL ||
  "";

export const hasDatabase = CONNECTION_STRING.length > 0;

let pool: Pool | null = null;

export function getPool(): Pool | null {
  if (!hasDatabase) return null;
  if (!pool) {
    pool = new Pool({
      connectionString: CONNECTION_STRING,
      // 雲端 Postgres 幾乎都要求 TLS，但憑證鏈不一定驗得過
      ssl: { rejectUnauthorized: false },
      max: 3,
      idleTimeoutMillis: 10_000,
      connectionTimeoutMillis: 10_000
    });
  }
  return pool;
}

let initialised: Promise<void> | null = null;

/**
 * 建表。只會執行一次。
 *
 * slot_iso 上的部分唯一索引是撞號防護的關鍵：
 * 同一個時段只允許存在一筆狀態為 confirmed 的預約，
 * 由資料庫本身保證，即使兩個人同一秒送出也不會重複。
 */
export function ensureSchema(): Promise<void> {
  if (!initialised) {
    initialised = (async () => {
      const db = getPool();
      if (!db) return;
      await db.query(`
        CREATE TABLE IF NOT EXISTS appointments (
          id             TEXT PRIMARY KEY,
          name           TEXT NOT NULL,
          phone          TEXT NOT NULL,
          email          TEXT NOT NULL,
          meet_type      TEXT NOT NULL,
          intent         JSONB NOT NULL DEFAULT '[]'::jsonb,
          urgency        TEXT,
          note           TEXT NOT NULL DEFAULT '',
          slot_iso       TIMESTAMPTZ NOT NULL,
          status         TEXT NOT NULL DEFAULT 'confirmed',
          ai_heat        TEXT NOT NULL DEFAULT 'low',
          ai_suggestion  TEXT NOT NULL DEFAULT '',
          ai_summary     TEXT NOT NULL DEFAULT '',
          ai_next_action TEXT NOT NULL DEFAULT '',
          preview_file   TEXT,
          details        JSONB NOT NULL DEFAULT '{}'::jsonb,
          created_at     TIMESTAMPTZ NOT NULL DEFAULT now()
        );
      `);
      // 舊資料表補欄位（第一次部署後才加的欄位）
      await db.query(
        `ALTER TABLE appointments ADD COLUMN IF NOT EXISTS details JSONB NOT NULL DEFAULT '{}'::jsonb;`
      );
      await db.query(`
        CREATE UNIQUE INDEX IF NOT EXISTS appointments_confirmed_slot_unique
        ON appointments (slot_iso)
        WHERE status = 'confirmed';
      `);
    })().catch((error) => {
      initialised = null; // 失敗時允許下次重試
      throw error;
    });
  }
  return initialised;
}

/** 唯一索引衝突（撞號） */
export function isUniqueViolation(error: unknown) {
  return (error as { code?: string })?.code === "23505";
}
