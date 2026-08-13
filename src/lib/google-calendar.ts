import crypto from "node:crypto";

/**
 * Google 行事曆串接（服務帳戶）。
 *
 * 用途有兩個：
 *   1. 讀取忙碌時段 → 客戶只看得到你真的有空的時間，避免撞到帶看
 *   2. 客戶預約後 → 立刻寫一筆行程進你的行事曆
 *
 * 設定三個環境變數即可啟用；沒設定時全部功能自動略過，
 * 預約流程照常運作，絕不因為行事曆掛掉就讓客戶預約失敗。
 *
 * 這裡刻意不使用 googleapis 套件（約 50MB），
 * 改以 node:crypto 自行簽發 JWT，零額外相依。
 */

const CLIENT_EMAIL = process.env.GOOGLE_SERVICE_ACCOUNT_EMAIL || "";
const CALENDAR_ID  = process.env.GOOGLE_CALENDAR_ID || "";
// Vercel 環境變數會把換行存成 \n 字面值，要還原
const PRIVATE_KEY  = (process.env.GOOGLE_PRIVATE_KEY || "").replace(/\\n/g, "\n");

export const calendarEnabled =
  CLIENT_EMAIL.length > 0 && CALENDAR_ID.length > 0 && PRIVATE_KEY.length > 0;

const SCOPE = "https://www.googleapis.com/auth/calendar";

function base64url(input: Buffer | string) {
  return Buffer.from(input)
    .toString("base64")
    .replace(/\+/g, "-")
    .replace(/\//g, "_")
    .replace(/=+$/, "");
}

let cachedToken: { value: string; expiresAt: number } | null = null;

async function getAccessToken(): Promise<string | null> {
  if (!calendarEnabled) return null;
  if (cachedToken && cachedToken.expiresAt > Date.now() + 60_000) return cachedToken.value;

  const now = Math.floor(Date.now() / 1000);
  const header = base64url(JSON.stringify({ alg: "RS256", typ: "JWT" }));
  const claim = base64url(
    JSON.stringify({
      iss: CLIENT_EMAIL,
      scope: SCOPE,
      aud: "https://oauth2.googleapis.com/token",
      iat: now,
      exp: now + 3600
    })
  );
  const signature = base64url(
    crypto.createSign("RSA-SHA256").update(`${header}.${claim}`).sign(PRIVATE_KEY)
  );

  const res = await fetch("https://oauth2.googleapis.com/token", {
    method: "POST",
    headers: { "Content-Type": "application/x-www-form-urlencoded" },
    body: new URLSearchParams({
      grant_type: "urn:ietf:params:oauth:grant-type:jwt-bearer",
      assertion: `${header}.${claim}.${signature}`
    })
  });

  if (!res.ok) {
    console.error("[calendar] 取得存取權杖失敗", res.status, await res.text());
    return null;
  }
  const json = (await res.json()) as { access_token: string; expires_in: number };
  cachedToken = { value: json.access_token, expiresAt: Date.now() + json.expires_in * 1000 };
  return cachedToken.value;
}

export type BusyPeriod = { start: string; end: string };

/** 查詢指定區間內行事曆上已被占用的時段 */
export async function listBusy(timeMin: Date, timeMax: Date): Promise<BusyPeriod[]> {
  const token = await getAccessToken();
  if (!token) return [];
  try {
    const res = await fetch("https://www.googleapis.com/calendar/v3/freeBusy", {
      method: "POST",
      headers: { Authorization: `Bearer ${token}`, "Content-Type": "application/json" },
      body: JSON.stringify({
        timeMin: timeMin.toISOString(),
        timeMax: timeMax.toISOString(),
        timeZone: "Asia/Taipei",
        items: [{ id: CALENDAR_ID }]
      })
    });
    if (!res.ok) {
      console.error("[calendar] freeBusy 失敗", res.status, await res.text());
      return [];
    }
    const json = (await res.json()) as {
      calendars?: Record<string, { busy?: BusyPeriod[]; errors?: unknown }>;
    };
    return json.calendars?.[CALENDAR_ID]?.busy ?? [];
  } catch (error) {
    console.error("[calendar] freeBusy 例外", error);
    return [];
  }
}

export type CalendarEventInput = {
  summary: string;
  description: string;
  startIso: string;
  endIso: string;
  location?: string;
};

/** 在行事曆上建立一筆行程，回傳事件 ID；失敗時回傳 null，不影響預約流程 */
export async function createEvent(input: CalendarEventInput): Promise<string | null> {
  const token = await getAccessToken();
  if (!token) return null;
  try {
    const res = await fetch(
      `https://www.googleapis.com/calendar/v3/calendars/${encodeURIComponent(CALENDAR_ID)}/events`,
      {
        method: "POST",
        headers: { Authorization: `Bearer ${token}`, "Content-Type": "application/json" },
        body: JSON.stringify({
          summary: input.summary,
          description: input.description,
          location: input.location,
          start: { dateTime: input.startIso, timeZone: "Asia/Taipei" },
          end: { dateTime: input.endIso, timeZone: "Asia/Taipei" },
          reminders: {
            useDefault: false,
            overrides: [
              { method: "popup", minutes: 60 },
              { method: "popup", minutes: 10 }
            ]
          }
        })
      }
    );
    if (!res.ok) {
      console.error("[calendar] 建立行程失敗", res.status, await res.text());
      return null;
    }
    const json = (await res.json()) as { id?: string };
    return json.id ?? null;
  } catch (error) {
    console.error("[calendar] 建立行程例外", error);
    return null;
  }
}
