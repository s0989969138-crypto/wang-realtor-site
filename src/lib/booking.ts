export const BOOKING_RULES = {
  startHour: 9,          // 服務時間 09:00–21:00
  endHour: 21,
  slotMinutes: 60,
  workDays: [0, 1, 2, 3, 4, 5, 6],   // 例假日可預約
  leadHours: 2,
  daysAhead: 14
} as const;

export const INTENTS = [
  { key: "buy", label: "我要買房", hint: "預算、區域、房型" },
  { key: "sell", label: "我要賣房", hint: "屋況、期望售價、時間" },
  { key: "valuation", label: "免費估價", hint: "實價登錄比對與可售價區間" },
  { key: "presale", label: "預售屋諮詢", hint: "建商查核、公設比、付款期程" },
  { key: "asset", label: "資產配置", hint: "續抱、換屋還是變現" },
  { key: "tax", label: "稅務諮詢", hint: "房地合一、土增稅、重購退稅" },
  // 表單第一步 TRACKS 的每個 key 都必須列在這裡，否則 API 會拒收
  { key: "ask", label: "還在了解，想先問問", hint: "先聊聊，不急著決定" }
] as const;

/* =========================================================
   第一步：先分流。
   買方與賣方在意的事完全不同，問一樣的題目只會讓兩邊都覺得問卷冗長。
   ========================================================= */

export const TRACKS = [
  { key: "buy", label: "我想買房", hint: "自住、換屋或置產都可以" },
  { key: "sell", label: "我想賣房", hint: "含免費估價與稅務試算" },
  { key: "ask", label: "還在了解，想先問問", hint: "不用急著決定，先聊聊也可以" }
] as const;

export type TrackKey = (typeof TRACKS)[number]["key"];

/** 專營商圈。順序即為網站上的呈現順序。 */
export const AREAS = [
  "高鐵特區", "巨蛋商圈", "農十六", "美術館特區", "亞灣",
  "左營其他", "鼓山", "三民", "還沒決定"
] as const;

/* ---------------- 買方 ---------------- */

export const BUY_PURPOSES = [
  { key: "self", label: "自住" },
  { key: "upgrade", label: "換屋" },
  { key: "invest", label: "投資收租" },
  { key: "family", label: "置產給家人" }
] as const;

export const FIRST_HOME = [
  { key: "yes", label: "是，第一次買房", hint: "可評估新青安貸款資格" },
  { key: "no", label: "不是，已有房產" },
  { key: "unsure", label: "不確定" }
] as const;

export const BUDGETS = [
  { key: "u800", label: "800 萬以下" },
  { key: "800-1200", label: "800–1200 萬" },
  { key: "1200-1800", label: "1200–1800 萬" },
  { key: "1800-2500", label: "1800–2500 萬" },
  { key: "2500-4000", label: "2500–4000 萬" },
  { key: "o4000", label: "4000 萬以上" },
  { key: "unsure", label: "還沒抓預算" }
] as const;

export const ROOM_COUNTS = [
  { key: "1-2", label: "2 房以下" },
  { key: "3", label: "3 房" },
  { key: "4", label: "4 房以上" },
  { key: "any", label: "都可以" }
] as const;

export const HOUSE_AGES = [
  { key: "presale", label: "預售屋" },
  { key: "new", label: "新成屋（5 年內）" },
  { key: "mid", label: "中古屋（5–20 年）" },
  { key: "old", label: "20 年以上" },
  { key: "any", label: "不限" }
] as const;

export const MUST_HAVES = [
  { key: "parking", label: "要有車位" },
  { key: "elevator", label: "要有電梯" },
  { key: "school", label: "重視學區" },
  { key: "park", label: "面公園或有景觀" },
  { key: "mrt", label: "近捷運或高鐵" },
  { key: "pet", label: "可養寵物" }
] as const;

export const LOAN_HELP = [
  { key: "need", label: "需要，想先知道貸得到多少" },
  { key: "done", label: "已經問過銀行了" },
  { key: "cash", label: "不需要貸款" }
] as const;

/* ---------------- 賣方 ---------------- */

/** 持有年限直接對應房地合一稅級距，是賣方最關鍵的一題。 */
export const HOLD_YEARS = [
  { key: "u2", label: "未滿 2 年", hint: "房地合一稅率較高，建議先試算" },
  { key: "2-5", label: "2 到 5 年" },
  { key: "5-10", label: "5 到 10 年" },
  { key: "o10", label: "超過 10 年" },
  { key: "inherit", label: "繼承或受贈取得" }
] as const;

export const SELL_TIMING = [
  { key: "asap", label: "越快越好" },
  { key: "3m", label: "三個月內" },
  { key: "halfyear", label: "半年內" },
  { key: "watch", label: "價格到了才賣" }
] as const;

export const MORTGAGE_STATUS = [
  { key: "yes", label: "還有貸款" },
  { key: "no", label: "已清償" },
  { key: "unsure", label: "不確定餘額" }
] as const;

export const ENTRUST_STATUS = [
  { key: "none", label: "還沒委託任何人" },
  { key: "general", label: "有一般約委託中" },
  { key: "exclusive", label: "有專任約委託中" }
] as const;

export const URGENCIES = [
  { key: "asap", label: "這個月內" },
  { key: "soon", label: "1 至 3 個月" },
  { key: "explore", label: "先了解" }
] as const;

export const MEET_TYPES = [
  { key: "office", label: "門市面談", description: "高雄市左營區博愛四路 152 號 1 樓" },
  { key: "phone", label: "電話聯繫", description: "由王靚瑜主動致電" },
  { key: "video", label: "線上視訊", description: "Google Meet 或 LINE 視訊" }
] as const;

export const INTENT_KEYS = INTENTS.map((item) => item.key) as readonly string[];
export const URGENCY_KEYS = URGENCIES.map((item) => item.key) as readonly string[];
export const MEET_TYPE_KEYS = MEET_TYPES.map((item) => item.key) as readonly string[];

export function intentLabel(key: string) {
  return INTENTS.find((item) => item.key === key)?.label ?? key;
}

export function urgencyLabel(key: string | null) {
  return URGENCIES.find((item) => item.key === key)?.label ?? "未填";
}

export function meetTypeLabel(key: string) {
  return MEET_TYPES.find((item) => item.key === key)?.label ?? key;
}

const TAIPEI_OFFSET = 8 * 60 * 60 * 1000;

export function formatSlotTaipei(value: string | Date) {
  const source = value instanceof Date ? value : new Date(value);
  const local = new Date(source.getTime() + TAIPEI_OFFSET);
  const weekdays = ["日", "一", "二", "三", "四", "五", "六"];
  const year = local.getUTCFullYear();
  const month = String(local.getUTCMonth() + 1).padStart(2, "0");
  const date = String(local.getUTCDate()).padStart(2, "0");
  const hour = local.getUTCHours();
  const minute = String(local.getUTCMinutes()).padStart(2, "0");
  const end = new Date(local.getTime() + BOOKING_RULES.slotMinutes * 60_000);
  return `${year}/${month}/${date}（週${weekdays[local.getUTCDay()]}）${String(hour).padStart(2, "0")}:${minute}–${String(end.getUTCHours()).padStart(2, "0")}:${String(end.getUTCMinutes()).padStart(2, "0")}`;
}

export type OpenSlot = { iso: string; label: string };
export type OpenDay = { date: string; label: string; slots: OpenSlot[] };

export function generateOpenSlots(now: Date, booked: Set<string>): OpenDay[] {
  const result: OpenDay[] = [];
  const earliest = now.getTime() + BOOKING_RULES.leadHours * 60 * 60 * 1000;
  const taipeiNow = new Date(now.getTime() + TAIPEI_OFFSET);
  const year = taipeiNow.getUTCFullYear();
  const month = taipeiNow.getUTCMonth();
  const date = taipeiNow.getUTCDate();
  const weekdays = ["日", "一", "二", "三", "四", "五", "六"];

  for (let offset = 0; offset <= BOOKING_RULES.daysAhead; offset += 1) {
    const localDay = new Date(Date.UTC(year, month, date + offset));
    const weekday = localDay.getUTCDay();
    if (!(BOOKING_RULES.workDays as readonly number[]).includes(weekday)) continue;

    const slots: OpenSlot[] = [];
    for (let hour = BOOKING_RULES.startHour; hour < BOOKING_RULES.endHour; hour += 1) {
      const utc = new Date(Date.UTC(
        localDay.getUTCFullYear(),
        localDay.getUTCMonth(),
        localDay.getUTCDate(),
        hour - 8
      ));
      if (utc.getTime() < earliest || booked.has(utc.toISOString())) continue;
      slots.push({
        iso: utc.toISOString(),
        label: `${String(hour).padStart(2, "0")}:00–${String(hour + 1).padStart(2, "0")}:00`
      });
    }

    if (slots.length) {
      result.push({
        date: `${localDay.getUTCFullYear()}-${String(localDay.getUTCMonth() + 1).padStart(2, "0")}-${String(localDay.getUTCDate()).padStart(2, "0")}`,
        label: `${localDay.getUTCMonth() + 1}/${localDay.getUTCDate()} 週${weekdays[weekday]}`,
        slots
      });
    }
  }

  return result;
}

export function isValidSlot(slotIso: string) {
  const slot = new Date(slotIso);
  if (Number.isNaN(slot.getTime())) return false;
  if (slot.getTime() < Date.now() + BOOKING_RULES.leadHours * 60 * 60 * 1000) return false;
  if (slot.getTime() > Date.now() + (BOOKING_RULES.daysAhead + 1) * 86_400_000) return false;
  if (slot.getUTCMinutes() !== 0 || slot.getUTCSeconds() !== 0) return false;

  const taipei = new Date(slot.getTime() + TAIPEI_OFFSET);
  const hour = taipei.getUTCHours();
  const weekday = taipei.getUTCDay();
  return (
    hour >= BOOKING_RULES.startHour &&
    hour < BOOKING_RULES.endHour &&
    (BOOKING_RULES.workDays as readonly number[]).includes(weekday)
  );
}
