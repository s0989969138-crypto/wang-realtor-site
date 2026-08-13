import { NextResponse } from "next/server";
import {
  BOOKING_RULES,
  INTENT_KEYS,
  MEET_TYPE_KEYS,
  URGENCY_KEYS,
  formatSlotTaipei,
  intentLabel,
  isValidSlot,
  meetTypeLabel
} from "@/lib/booking";
import { calendarEnabled, createEvent } from "@/lib/google-calendar";
import { sendBookingNotification } from "@/lib/notify-email";
import {
  ReadOnlyStorageError,
  SlotConflictError,
  attachPreview,
  createAppointment
} from "@/lib/appointment-store";
import { PROFILE } from "@/lib/profile";
import { gradeLead } from "@/lib/grading";
import { createEmailPreview } from "@/lib/appointment-notify";

export const runtime = "nodejs";
export const dynamic = "force-dynamic";

function bad(error: string) {
  return NextResponse.json({ ok: false, error }, { status: 400 });
}

export async function POST(request: Request) {
  try {
    const body = await request.json().catch(() => ({}));
    const name = String(body.name || "").trim();
    const phone = String(body.phone || "").trim();
    const email = String(body.email || "").trim();
    const meetType = String(body.meetType || "").trim();
    const urgency = String(body.urgency || "").trim();
    const note = String(body.note || "").trim();
    const slotIso = String(body.slotIso || "").trim();
    const intent = Array.isArray(body.intent) ? body.intent.map(String) : [];

    // 只有稱呼與電話是必填。多一個必填欄位就少一批願意送出的客戶，
    // 其餘資訊寧可之後電話裡問。
    if (!name || name.length > 80) return bad("請留下稱呼。");
    if (!/^[0-9+() -]{8,20}$/.test(phone)) return bad("電話格式看起來不正確。");
    if (email && (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email) || email.length > 160)) {
      return bad("Email 格式看起來不正確，不需要的話可以留空。");
    }
    if (!MEET_TYPE_KEYS.includes(meetType)) return bad("請選擇聯絡方式。");
    if (!intent.length || !intent.every((key: string) => INTENT_KEYS.includes(key))) {
      return bad("請選擇你想處理的事情。");
    }
    if (urgency && !URGENCY_KEYS.includes(urgency)) return bad("處理時間的選項不正確。");
    if (note.length > 2000) return bad("補充說明太長了，請精簡一些。");
    if (!isValidSlot(slotIso)) return bad("這個時段目前不能預約，請重新選擇。");

    // details 只收字串與字串陣列，長度設上限避免被塞垃圾
    const rawDetails = (body.details && typeof body.details === "object") ? body.details : {};
    const details: Record<string, string | string[]> = {};
    for (const [key, value] of Object.entries(rawDetails).slice(0, 30)) {
      if (typeof key !== "string" || key.length > 40) continue;
      if (typeof value === "string" && value.length <= 200) details[key] = value;
      else if (Array.isArray(value)) {
        const list = value.filter((v) => typeof v === "string" && v.length <= 60).slice(0, 20);
        if (list.length) details[key] = list as string[];
      }
    }

    const grade = gradeLead(intent, urgency, note, details);
    const appointment = await createAppointment({
      name,
      phone,
      email,
      meetType,
      urgency,
      intent,
      note,
      details,
      slotIso,
      aiHeat: grade.heat,
      aiSuggestion: grade.suggestion,
      aiSummary: grade.summary,
      aiNextAction: grade.nextAction
    });

    let previewFile: string | null = null;
    try {
      previewFile = await createEmailPreview(appointment);
      await attachPreview(appointment.id, previewFile);
    } catch (error) {
      console.error("[preview]", error);
    }

    // 通知與行事曆都是「加分項」：任何一個失敗都不能讓客戶的預約失敗。
    // 客戶已經填完送出，資料進得了資料庫就算成功。
    void Promise.allSettled([
      sendBookingNotification(appointment),
      (async () => {
        if (!calendarEnabled) return;
        const start = new Date(appointment.slotIso);
        const end = new Date(start.getTime() + BOOKING_RULES.slotMinutes * 60_000);
        const detailLines = Object.entries(appointment.details || {})
          .filter(([, v]) => (Array.isArray(v) ? v.length : String(v).trim()))
          .map(([k, v]) => `${k}：${Array.isArray(v) ? v.join("、") : v}`)
          .join("\n");
        await createEvent({
          summary: `【預約】${appointment.name}　${appointment.phone}`,
          location: meetTypeLabel(appointment.meetType),
          startIso: start.toISOString(),
          endIso: end.toISOString(),
          description: [
            `姓名：${appointment.name}`,
            `電話：${appointment.phone}`,
            appointment.email ? `Email：${appointment.email}` : "",
            `需求：${appointment.intent.map(intentLabel).join("、")}`,
            `方式：${meetTypeLabel(appointment.meetType)}`,
            detailLines ? `\n${detailLines}` : "",
            appointment.note ? `\n備註：${appointment.note}` : "",
            `\n客戶溫度：${appointment.aiHeat}`,
            `建議下一步：${appointment.aiNextAction}`
          ].filter(Boolean).join("\n")
        });
      })()
    ]).then((results) => {
      results.forEach((r) => {
        if (r.status === "rejected") console.error("[notify/calendar]", r.reason);
      });
    });

    return NextResponse.json({
      ok: true,
      id: appointment.id,
      slotLabel: formatSlotTaipei(appointment.slotIso),
      previewFile
    });
  } catch (error) {
    if (error instanceof SlotConflictError) {
      return NextResponse.json({ ok: false, error: error.message }, { status: 409 });
    }
    if (error instanceof ReadOnlyStorageError) {
      // 部署環境檔案系統唯讀且尚未接資料庫：不要讓客戶看到系統錯誤，
      // 直接給他一條走得通的路。
      console.error("[create] 儲存空間唯讀，預約未寫入。請盡快接上資料庫。");
      return NextResponse.json(
        {
          ok: false,
          error:
            `線上預約系統維護中，請直接加 LINE（ID：${PROFILE.social.lineId}）` +
            `或來電 ${PROFILE.phone}，我會盡快與你安排時間。`
        },
        { status: 503 }
      );
    }
    console.error("[create]", error);
    return NextResponse.json({ ok: false, error: "系統忙碌，請稍後重試。" }, { status: 500 });
  }
}
