import { NextResponse } from "next/server";
import { bookedSlots } from "@/lib/appointment-store";
import { BOOKING_RULES, generateOpenSlots } from "@/lib/booking";
import { calendarEnabled, listBusy } from "@/lib/google-calendar";

export const runtime = "nodejs";
export const dynamic = "force-dynamic";

export async function GET() {
  try {
    const booked = await bookedSlots();
    const now = new Date();

    // 把 Google 行事曆上已占用的時間也視為不可預約，
    // 客戶就不會約到你正在帶看的時段。
    if (calendarEnabled) {
      const until = new Date(now.getTime() + (BOOKING_RULES.daysAhead + 1) * 86_400_000);
      const busy = await listBusy(now, until);
      const slotMs = BOOKING_RULES.slotMinutes * 60_000;

      for (const period of busy) {
        const busyStart = new Date(period.start).getTime();
        const busyEnd = new Date(period.end).getTime();
        if (Number.isNaN(busyStart) || Number.isNaN(busyEnd)) continue;

        // 逐一比對整點時段，只要與忙碌區間有重疊就標記為已占用
        const first = Math.floor(busyStart / slotMs) * slotMs;
        for (let t = first; t < busyEnd; t += slotMs) {
          if (t + slotMs > busyStart) booked.add(new Date(t).toISOString());
        }
      }
    }

    return NextResponse.json({ ok: true, days: generateOpenSlots(now, booked) });
  } catch (error) {
    console.error("[slots]", error);
    return NextResponse.json({ ok: false, days: [], error: "無法取得可預約時段。" }, { status: 500 });
  }
}
