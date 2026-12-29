/**
 * 高鐵特區專欄的文章資料。
 *
 * 新增一篇：在 ARTICLES 最上面加一筆即可，列表、內頁、首頁、sitemap 都會自動更新。
 * 原則：數字要有出處與年份；時程寫「依目前媒體報導」；不預測漲跌；不寫客戶可識別資訊。
 */
export type QA = {
  q: string;
  /** 每個字串一段，第一段就要是答案 */
  a: string[];
  list?: { ordered?: boolean; items: string[] };
  /** 列表後面的收尾句 */
  after?: string;
};

export type Article = {
  slug: string;
  title: string;
  /** 給搜尋結果與列表用的摘要，直接寫出答案 */
  summary: string;
  published: string; // YYYY-MM-DD
  updated: string; // YYYY-MM-DD
  intro: string[];
  qas: QA[];
  /** 作者親身的觀察或一句話 */
  note?: string;
  closing: string[];
  sources: { label: string; url: string }[];
  disclaimer: string;
};

export const ARTICLES: Article[] = [
  {
    slug: "zuoying-hsr-tech-heart",
    title: "左營高鐵站旁邊在蓋什麼？什麼時候會好？",
    summary:
      "左營高鐵站旁邊正在開發的是「高鐵科技之心」，高雄市政府的公辦都更案。依目前媒體報導，商四預計 2033 年、商三預計 2036 年底完工。",
    published: "2026-12-29",
    updated: "2026-12-29",
    intro: [
      "經過左營高鐵站，你可能也會好奇，旁邊那幾塊空地到底在蓋什麼。",
      "靚瑜幫大家整理好了，一次看懂。"
    ],
    qas: [
      {
        q: "左營高鐵站旁邊的案子叫什麼？",
        a: [
          "叫「高鐵科技之心」，是高雄市政府的公辦都更案，2026 年 9 月和 11 月陸續動土。",
          "位置就在新左營車站的站前路這一側，靠近半屏山。雖然已經動土，現在經過看起來還是像一片空地。"
        ]
      },
      {
        q: "高鐵科技之心會蓋什麼？",
        a: ["有轉運站、辦公室、旅館、住宅和公共設施，分成三塊基地："],
        list: {
          items: [
            "商三 A 基地：左營轉運站、A 級辦公室",
            "商三 B 基地：旅館、住宅、公共托育、里民活動中心、公園",
            "商四基地：地上 24 層的住商大樓"
          ]
        }
      },
      {
        q: "高鐵科技之心什麼時候蓋好？",
        a: [
          "依目前媒體報導，商四預計 2033 年，商三預計 2036 年底。",
          "也就是說，還要等七到十年。"
        ]
      },
      {
        q: "現在可以買左營高鐵站附近的房子嗎？",
        a: ["靚瑜不猜漲跌，會請你先問自己三件事："],
        list: {
          ordered: true,
          items: [
            "不管蓋好沒，現在的生活機能你夠不夠用？",
            "每個月房貸，付得輕不輕鬆？",
            "白天、晚上都去現場聽過噪音、看過採光了嗎？"
          ]
        },
        after: "三題都過關，再來談價格。"
      }
    ],
    note: "靚瑜已經開始習慣左營高鐵特區的生活了。以前都喜歡去漢神巨蛋的美食街吃飯，現在慢慢轉移到左營新光三越了。",
    closing: ["先把數字算清楚，再談成交。", "你還想知道高鐵特區哪件事？加 LINE 告訴靚瑜，下一篇就寫。"],
    sources: [
      { label: "經濟日報，2026/9/22（商三動土與規劃）", url: "https://money.udn.com/money/story/5638/9769372" },
      { label: "經濟日報，2026/11/17（商四動土與規劃）", url: "https://money.udn.com/money/story/5621/9884002" },
      {
        label: "壹蘋新聞網，2026/12/17（預計完工年）",
        url: "https://news.nextapple.com/property/20261217/A7435267E6A6002067D2F931E7BAC71F"
      },
      { label: "工商時報，2024/12/31（基地位置圖）", url: "https://www.ctee.com.tw/news/20241231701421-430503" }
    ],
    disclaimer: "實際時程以高雄市政府公告為準。"
  }
];

export function getArticle(slug: string): Article | undefined {
  return ARTICLES.find((a) => a.slug === slug);
}

/** 2026-12-29 → 2026 年 12 月 29 日 */
export function formatDate(iso: string): string {
  const [y, m, d] = iso.split("-").map(Number);
  return `${y} 年 ${m} 月 ${d} 日`;
}
