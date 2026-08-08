import { intentLabel, urgencyLabel } from "@/lib/booking";

export type LeadGrade = {
  heat: "high" | "mid" | "low";
  suggestion: string;
  summary: string;
  nextAction: string;
};

type Details = Record<string, string | string[]>;

const str = (d: Details, k: string) => (typeof d[k] === "string" ? (d[k] as string) : "");
const list = (d: Details, k: string) => (Array.isArray(d[k]) ? (d[k] as string[]) : []);

export function gradeLead(
  intent: string[],
  urgency: string | null,
  note: string,
  details: Details = {}
): LeadGrade {
  let score = 0;
  const track = intent[0] || "";

  if (track === "buy" || track === "sell") score += 3;
  if (track === "ask") score += 1;

  if (urgency === "asap") score += 2;
  if (urgency === "soon") score += 1;

  // 買方訊號
  if (str(details, "budget") && str(details, "budget") !== "unsure") score += 2;
  if (list(details, "areas").filter((a) => a !== "還沒決定").length) score += 1;
  if (str(details, "rooms") && str(details, "rooms") !== "any") score += 1;
  if (str(details, "loan") === "done") score += 1;   // 已問過銀行＝進度較前面
  if (str(details, "loan") === "cash") score += 2;   // 免貸款＝成交阻力最低

  // 賣方訊號
  if (str(details, "address")) score += 2;           // 願意講物件位置＝認真
  if (str(details, "expectPrice")) score += 1;
  if (str(details, "sellTiming") === "asap") score += 2;
  if (str(details, "sellTiming") === "3m") score += 1;
  if (str(details, "entrust") === "none") score += 1; // 尚未委託＝可以爭取
  if (str(details, "entrust") === "exclusive") score -= 2; // 專任約在身，短期難動

  if (/急|盡快|這個月|現金|週轉|出售|想賣|換屋|自住|首購/.test(note)) score += 1;

  const heat: LeadGrade["heat"] = score >= 6 ? "high" : score >= 3 ? "mid" : "low";

  // 摘要：把最有用的資訊擺前面，讓她掃一眼就知道要不要先打
  const bits: string[] = [];
  const areas = list(details, "areas").filter((a) => a !== "還沒決定");
  if (areas.length) bits.push(areas.join("、"));

  if (track === "buy") {
    const budget = str(details, "budget");
    if (budget && budget !== "unsure") bits.push(`預算 ${budgetLabel(budget)}`);
    const rooms = str(details, "rooms");
    if (rooms && rooms !== "any") bits.push(`${roomLabel(rooms)}`);
    if (str(details, "firstHome") === "yes") bits.push("首購");
    if (str(details, "loan") === "cash") bits.push("免貸款");
  }

  if (track === "sell") {
    if (str(details, "address")) bits.push(str(details, "address"));
    if (str(details, "ping")) bits.push(`${str(details, "ping")} 坪`);
    const hold = str(details, "holdYears");
    if (hold) bits.push(`持有${holdLabel(hold)}`);
    if (str(details, "expectPrice")) bits.push(`期望 ${str(details, "expectPrice")}`);
    if (str(details, "entrust") === "exclusive") bits.push("⚠ 專任約中");
  }

  const head = bits.length ? bits.join("｜") : intentLabel(track);
  const summary = `${head}　${urgencyLabel(urgency)}${note ? `。${note.slice(0, 80)}` : ""}`;

  // 下一步：依身分給實際可執行的動作
  let nextAction: string;
  if (track === "sell") {
    const hold = str(details, "holdYears");
    nextAction =
      hold === "u2" || hold === "2-5"
        ? "先算房地合一稅再談價格，稅負可能改變他的出售時機。"
        : str(details, "entrust") === "exclusive"
          ? "專任約在身，先建立關係並約定到期日再聯繫。"
          : "24 小時內回電，帶同社區近期成交資料。";
  } else if (track === "buy") {
    nextAction =
      str(details, "firstHome") === "yes"
        ? "先確認新青安貸款資格，再篩物件。"
        : heat === "high"
          ? "24 小時內回電，先確認決策者與看房時間。"
          : "整理三個符合條件的物件再聯繫。";
  } else {
    nextAction = "提供一頁式行情資料，七天後安排一次簡短追蹤。";
  }

  const suggestion =
    heat === "high"
      ? "條件明確且時程清楚，建議優先聯絡。"
      : heat === "mid"
        ? "需求已成形，通話時補齊預算、區域與決策時間。"
        : "仍在前期，先給資訊、建立信任，不要急著推物件。";

  return { heat, suggestion, summary, nextAction };
}

function budgetLabel(k: string) {
  const map: Record<string, string> = {
    u800: "800萬以下", "800-1200": "800–1200萬", "1200-1800": "1200–1800萬",
    "1800-2500": "1800–2500萬", "2500-4000": "2500–4000萬", o4000: "4000萬以上"
  };
  return map[k] || k;
}
function roomLabel(k: string) {
  const map: Record<string, string> = { "1-2": "2房以下", "3": "3房", "4": "4房以上" };
  return map[k] || k;
}
function holdLabel(k: string) {
  const map: Record<string, string> = {
    u2: "未滿2年", "2-5": "2–5年", "5-10": "5–10年", o10: "逾10年", inherit: "繼承取得"
  };
  return map[k] || k;
}
