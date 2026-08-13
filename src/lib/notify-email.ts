import { formatSlotTaipei, intentLabel, meetTypeLabel, urgencyLabel } from "@/lib/booking";
import type { Appointment } from "@/lib/appointment-store";
import { PROFILE } from "@/lib/profile";

/**
 * 有人預約時寄一封通知信給本人。
 *
 * 用 Resend（免費方案每月 3000 封），零額外相依，直接打 REST API。
 * 未設定環境變數時自動略過，不影響預約流程。
 *
 * 寄信失敗絕不可以讓客戶的預約失敗——客戶已經填完送出了，
 * 資料進得了資料庫就算成功，通知只是加分。
 */

const API_KEY = process.env.RESEND_API_KEY || "";
const TO      = process.env.NOTIFY_EMAIL || PROFILE.email;
// Resend 未驗證網域時只能用這個寄件位址
const FROM    = process.env.NOTIFY_FROM || "預約通知 <onboarding@resend.dev>";

export const emailEnabled = API_KEY.length > 0 && TO.length > 0;

const HEAT_LABEL: Record<string, string> = { high: "高溫", mid: "中溫", low: "低溫" };

const DETAIL_LABELS: Record<string, string> = {
  purpose: "買房目的", firstHome: "首購", budget: "預算", areas: "想看區域",
  rooms: "房數", houseAge: "屋齡", mustHaves: "必要條件", loan: "貸款",
  address: "物件位置", ping: "坪數", layout: "格局", holdYears: "持有年限",
  mortgage: "貸款狀況", sellTiming: "出售時程", entrust: "委託狀況",
  expectPrice: "期望價", topics: "想了解"
};

const VALUE_LABELS: Record<string, string> = {
  self: "自住", upgrade: "換屋", invest: "投資收租", family: "置產給家人",
  yes: "是", no: "否", unsure: "不確定",
  u800: "800萬以下", "800-1200": "800–1200萬", "1200-1800": "1200–1800萬",
  "1800-2500": "1800–2500萬", "2500-4000": "2500–4000萬", o4000: "4000萬以上",
  "1-2": "2房以下", "3": "3房", "4": "4房以上", any: "不限",
  presale: "預售屋", new: "新成屋", mid: "中古屋", old: "20年以上",
  parking: "車位", elevator: "電梯", school: "學區", park: "景觀",
  mrt: "近捷運", pet: "可養寵物",
  need: "需要評估", done: "已問過銀行", cash: "免貸款",
  u2: "未滿2年", "2-5": "2–5年", "5-10": "5–10年", o10: "逾10年", inherit: "繼承取得",
  asap: "越快越好", "3m": "三個月內", halfyear: "半年內", watch: "價格到了才賣",
  none: "尚未委託", general: "一般約中", exclusive: "專任約中",
  price: "行情", tax: "稅務", timing: "進場時機", asset: "資產配置"
};

function esc(v: string) {
  return v
    .replaceAll("&", "&amp;").replaceAll("<", "&lt;").replaceAll(">", "&gt;")
    .replaceAll('"', "&quot;").replaceAll("'", "&#039;");
}

function detailRows(details: Appointment["details"]) {
  if (!details) return "";
  return Object.entries(details)
    .filter(([, v]) => (Array.isArray(v) ? v.length > 0 : String(v).trim() !== ""))
    .map(([k, v]) => {
      const label = DETAIL_LABELS[k] || k;
      const value = Array.isArray(v)
        ? v.map((x) => VALUE_LABELS[x] || x).join("、")
        : VALUE_LABELS[v as string] || (v as string);
      return `<tr>
        <td style="padding:6px 14px 6px 0;color:#6B6862;white-space:nowrap;vertical-align:top">${esc(label)}</td>
        <td style="padding:6px 0;font-weight:700">${esc(value)}</td>
      </tr>`;
    })
    .join("");
}

export async function sendBookingNotification(a: Appointment): Promise<boolean> {
  if (!emailEnabled) return false;

  const heat = HEAT_LABEL[a.aiHeat] || a.aiHeat;
  const heatColor = a.aiHeat === "high" ? "#CA2D42" : a.aiHeat === "mid" ? "#F9BE00" : "#6B6862";
  const when = formatSlotTaipei(a.slotIso);

  const subject = `【${heat}】${a.name} 預約 ${when.slice(0, 16)}`;

  const html = `<!doctype html><html lang="zh-Hant"><head><meta charset="utf-8"></head>
<body style="margin:0;background:#FBFAF7;font-family:'Noto Sans TC','Microsoft JhengHei',Arial,sans-serif;color:#23211E">
  <div style="max-width:600px;margin:0 auto;background:#fff">
    <div style="height:6px;background:linear-gradient(90deg,#009750 0 33%,#F9BE00 33% 66%,#CA2D42 66%)"></div>
    <div style="padding:26px 28px 8px">
      <div style="display:inline-block;background:${heatColor};color:#fff;font-size:13px;font-weight:800;padding:4px 12px;border-radius:999px">${esc(heat)}客戶</div>
      <h1 style="margin:14px 0 4px;font-size:24px">有新的預約</h1>
      <p style="margin:0;color:#6B6862;font-size:15px">${esc(a.intent.map(intentLabel).join("、"))}　·　${esc(urgencyLabel(a.urgency))}</p>
    </div>

    <div style="padding:18px 28px">
      <div style="background:#F3F0E9;border-radius:10px;padding:18px 20px;line-height:1.9">
        <div style="font-size:19px;font-weight:900">${esc(a.name)}</div>
        <div style="font-size:22px;font-weight:900;color:#CA2D42;letter-spacing:.02em;margin:2px 0 8px">
          <a href="tel:${esc(a.phone)}" style="color:#CA2D42;text-decoration:none">${esc(a.phone)}</a>
        </div>
        <div style="font-size:15px"><b>時間</b>　${esc(when)}</div>
        <div style="font-size:15px"><b>方式</b>　${esc(meetTypeLabel(a.meetType))}</div>
        ${a.email ? `<div style="font-size:15px"><b>Email</b>　${esc(a.email)}</div>` : ""}
      </div>
    </div>

    ${detailRows(a.details) ? `<div style="padding:0 28px 18px">
      <div style="font-size:13px;font-weight:800;color:#6B6862;letter-spacing:.1em;margin-bottom:8px">客戶填答</div>
      <table style="border-collapse:collapse;font-size:15px;width:100%">${detailRows(a.details)}</table>
    </div>` : ""}

    ${a.note ? `<div style="padding:0 28px 18px">
      <div style="font-size:13px;font-weight:800;color:#6B6862;letter-spacing:.1em;margin-bottom:8px">補充說明</div>
      <div style="font-size:15px;line-height:1.85">${esc(a.note)}</div>
    </div>` : ""}

    <div style="padding:0 28px 26px">
      <div style="background:rgba(249,190,0,.14);border-radius:10px;padding:16px 18px">
        <div style="font-size:13px;font-weight:800;color:#7A5C00;letter-spacing:.1em;margin-bottom:6px">建議下一步</div>
        <div style="font-size:15px;font-weight:700;line-height:1.85">${esc(a.aiNextAction)}</div>
        <div style="font-size:14px;color:#6B6862;line-height:1.8;margin-top:6px">${esc(a.aiSuggestion)}</div>
      </div>
    </div>

    <div style="padding:16px 28px 26px;border-top:1px solid #E6E2DA;font-size:13px;color:#6B6862;line-height:1.8">
      這封信由你的線上預約系統自動寄出。<br>
      到後台可以更新處理狀態。
    </div>
  </div>
</body></html>`;

  try {
    const res = await fetch("https://api.resend.com/emails", {
      method: "POST",
      headers: { Authorization: `Bearer ${API_KEY}`, "Content-Type": "application/json" },
      body: JSON.stringify({ from: FROM, to: [TO], subject, html })
    });
    if (!res.ok) {
      console.error("[email] 寄送失敗", res.status, await res.text());
      return false;
    }
    return true;
  } catch (error) {
    console.error("[email] 寄送例外", error);
    return false;
  }
}
