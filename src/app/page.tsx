import type { Metadata } from "next";
import Link from "next/link";
import Script from "next/script";
import { ARTICLES } from "@/lib/articles";
import { PROFILE } from "@/lib/profile";
import { SITE_URL } from "@/lib/site";
import ArticleList from "./articles/ArticleList";

export const metadata: Metadata = {
  title: "王靚瑜 靚瑜學姊｜高雄房仲推薦・高鐵特區．巨蛋．農十六．美術館．亞灣｜永慶不動產",
  description:
    "高雄房仲王靚瑜（靚瑜學姊），永慶不動產 高雄高鐵美家加盟店店長、房地產財務顧問，第21屆金仲獎楷模、110-111年連續兩年年度700萬。專營高鐵特區、巨蛋商圈、農十六、美術館、亞灣五大重劃區，以供需分析、持有成本試算與稅務規劃協助買賣決策——先算清楚，再談成交。",
  keywords: [
    "高雄房仲", "高雄房屋仲介", "高鐵特區房仲", "巨蛋商圈買房", "農十六房屋",
    "美術館特區", "亞灣房地產", "永慶不動產", "王靚瑜", "靚瑜學姊",
    "高雄免費估價", "高雄預售屋", "高雄中古屋"
  ],
  alternates: { canonical: SITE_URL + "/" },
  robots: { index: true, follow: true },
  openGraph: {
    type: "profile",
    locale: "zh_TW",
    siteName: "王靚瑜｜永慶不動產",
    title: "王靚瑜 靚瑜學姊｜高雄房仲・高鐵特區．巨蛋．農十六．美術館．亞灣",
    description: "第21屆金仲獎楷模、連續兩年年度700萬。高雄五大重劃區專營，中古屋、預售屋、估價、資產配置與稅務諮詢。",
    url: SITE_URL + "/",
    images: [SITE_URL + "/profile.jpg"]
  },
  twitter: { card: "summary_large_image" }
};

const JSON_LD = {
  "@context": "https://schema.org",
  "@graph": [
    {
      "@type": "RealEstateAgent",
      "@id": SITE_URL + "/#agent",
      name: "王靚瑜｜靚瑜學姊 - 永慶不動產 高雄高鐵美家加盟店",
      alternateName: "靚瑜學姊0319",
      email: PROFILE.email,
      image: SITE_URL + "/profile.jpg",
      url: SITE_URL + "/",
      telephone: "+886-909-434-913",
      priceRange: "$$",
      description:
        "永慶不動產 高雄高鐵美家加盟店店長、房地產財務顧問。專營高雄高鐵特區、巨蛋商圈、農十六、美術館特區、亞灣五大重劃區，以供需分析、持有成本試算與稅務規劃為核心，提供中古屋與預售屋買賣、免費估價、資產配置及稅務諮詢。證照字號 (103)登字第283067號。",
      slogan: "先算清楚，再談成交",
      address: {
        "@type": "PostalAddress",
        streetAddress: "左營區博愛四路 152 號 1 樓",
        addressLocality: "高雄市",
        addressRegion: "高雄市",
        addressCountry: "TW"
      },
      areaServed: [
        { "@type": "Place", name: "高雄高鐵特區" },
        { "@type": "Place", name: "高雄巨蛋商圈" },
        { "@type": "Place", name: "高雄農十六" },
        { "@type": "Place", name: "高雄美術館特區" },
        { "@type": "Place", name: "高雄亞洲新灣區" }
      ],
      award: ["第21屆金仲獎楷模", "110年度業績700萬", "111年度業績700萬"],
      // sameAs 讓 Google 把各平台上的「王靚瑜」辨識為同一個實體
      sameAs: [PROFILE.social.p591, PROFILE.social.website],
      knowsLanguage: ["zh-Hant", "zh"],
      openingHoursSpecification: [
        {
          "@type": "OpeningHoursSpecification",
          dayOfWeek: ["Monday", "Tuesday", "Wednesday", "Thursday", "Friday", "Saturday", "Sunday"],
          opens: "09:00",
          closes: "21:00"
        }
      ],
      makesOffer: [
        { "@type": "Offer", itemOffered: { "@type": "Service", name: "重劃區市場分析", description: "供給量、人口遷入、公共建設進度與實價登錄價格軌跡之綜合評估" } },
        { "@type": "Offer", itemOffered: { "@type": "Service", name: "資產配置規劃", description: "以現金流、槓桿、持有成本與流動性四維評估續抱、換屋或變現" } },
        { "@type": "Offer", itemOffered: { "@type": "Service", name: "不動產稅務諮詢", description: "房地合一稅、土地增值稅、移轉路徑與重購退稅試算" } },
        { "@type": "Offer", itemOffered: { "@type": "Service", name: "中古屋買賣" } },
        { "@type": "Offer", itemOffered: { "@type": "Service", name: "預售屋銷售" } },
        { "@type": "Offer", itemOffered: { "@type": "Service", name: "不動產免費估價" } },
        { "@type": "Offer", itemOffered: { "@type": "Service", name: "房產銷售企劃" } }
      ]
    },
    {
      "@type": "Person",
      "@id": SITE_URL + "/#person",
      name: "王靚瑜",
      alternateName: "靚瑜學姊",
      jobTitle: ["永慶不動產 高雄高鐵美家加盟店 店長", "房地產財務顧問"],
      identifier: "(103)登字第283067號",
      email: PROFILE.email,
      knowsAbout: ["重劃區市場分析", "不動產資產配置", "房地合一稅", "土地增值稅", "實價登錄分析", "預售屋評估"],
      sameAs: [PROFILE.social.p591],
      worksFor: { "@id": SITE_URL + "/#agent" },
      image: SITE_URL + "/profile.jpg",
      telephone: "+886-909-434-913"
    },
    {
      "@type": "WebSite",
      "@id": SITE_URL + "/#website",
      url: SITE_URL + "/",
      name: "王靚瑜｜高雄房仲・房地產財務顧問",
      inLanguage: "zh-Hant-TW",
      publisher: { "@id": SITE_URL + "/#agent" }
    },
    {
      "@type": "FAQPage",
      mainEntity: [
        { "@type": "Question", name: "高雄哪些區域是王靚瑜的專營範圍？", acceptedAnswer: { "@type": "Answer", text: "專營高雄高鐵特區、巨蛋商圈、農十六、美術館特區與亞洲新灣區五大精華地段，熟悉各區行情、學區、生活機能與未來重劃利多。" } },
        { "@type": "Question", name: "估價需要付費嗎？", acceptedAnswer: { "@type": "Answer", text: "免費。提供實價登錄比對、同社區成交行情與可售價區間分析，不需先簽委託。" } },
        { "@type": "Question", name: "「房地產財務顧問」跟一般房仲差在哪？", acceptedAnswer: { "@type": "Answer", text: "一般仲介的工作在簽約那天結束，重點是促成這一筆交易。我的做法是先幫你把數字算完：這個區域現在站在市場週期的哪個位置、這間房子每年的真實現金流與持有成本是多少、什麼時間點簽約的稅負最低。算完之後，結論有可能是「這筆不要買」或「再等半年」——那也是我該給你的答案。" } },
        { "@type": "Question", name: "買賣房屋要準備哪些稅費？", acceptedAnswer: { "@type": "Answer", text: "常見包含房地合一稅、土地增值稅、契稅、印花稅與代書規費。可先做持有年限與稅負試算，再決定出場時機——成交時間點差三個月，稅負可能差上百萬。" } },
        { "@type": "Question", name: "還沒決定要買賣，可以先諮詢嗎？", acceptedAnswer: { "@type": "Answer", text: "可以，而且建議越早越好。第一次諮詢不收費、不綁約，也不會有後續推銷。多數人是在還沒想清楚的階段做決定，才付出最高的代價。" } },
        { "@type": "Question", name: "如何預約諮詢？", acceptedAnswer: { "@type": "Answer", text: "可直接撥打 0909-434-913，或加 LINE（ID：a0909434913）線上諮詢，亦可使用線上預約系統選擇時段。服務時間 09:00–21:00，例假日可預約。" } }
      ]
    }
  ]
};

const AREAS = [
  {
    no: "01", name: "高鐵特區", tag: "左營高鐵・台鐵・捷運三鐵共構",
    desc: "交通紅利最集中的重劃區，新案與換屋族群密度高，適合抓「交通溢價 + 未來釋出量」的買點。",
    kpi: ["未來三年新案供給量", "屋齡 5 年內物件的轉手週期", "北高雄通勤族遷入趨勢"]
  },
  {
    no: "02", name: "巨蛋商圈", tag: "漢神巨蛋・捷運紅線",
    desc: "生活機能天花板，租售兩市場都活。自住抗跌、收租去化快，是保值型資產的首選之一。",
    kpi: ["套房與 2 房的租金投報率差距", "店面空置率與商圈人流變化", "平均待售天數"]
  },
  {
    no: "03", name: "農十六", tag: "豪宅聚落・低密度綠帶",
    desc: "高雄指標性高總價聚落，屋主惜售、釋出量少。成交關鍵在資訊速度，不在出價快慢。",
    kpi: ["各指標社區的實際釋出件數", "成交價與開價的折讓幅度", "屋主換屋動向與潛在釋出"]
  },
  {
    no: "04", name: "美術館特區", tag: "明星學區・館區公園景觀",
    desc: "學區與景觀雙題材，家庭客層黏著度高。同社區不同棟別價差大，選錯樓層等於多付幾百萬。",
    kpi: ["學區額滿與設籍門檻異動", "面公園與否的棟別價差", "3 房以上換屋需求熱度"]
  },
  {
    no: "05", name: "亞灣（亞洲新灣區）", tag: "港區重劃・5G AIoT 產業進駐",
    desc: "高雄轉型主戰場，題材長線但波動大。適合資產配置型買方，需要嚴格控制持有成本。",
    kpi: ["企業進駐與辦公需求落地進度", "公共建設完工時程 vs. 交屋潮", "預售轉手與新成屋的價格落差"]
  }
];

const ADVISORS = [
  {
    no: "01", title: "重劃區精準市場分析", sub: "判斷一個區域現在站在市場週期的哪個位置",
    list: [
      ["供給端", "未來三年推案量、素地餘量、建照與使照核發速度"],
      ["需求端", "人口遷入數、學區額滿率、租賃去化天數"],
      ["公共建設", "捷運與聯外道路開通時程、公園與商業體落成進度"],
      ["價格軌跡", "實價登錄逐季斜率、同社區棟別與樓層價差結構"]
    ],
    out: "結論是「現在該進場、該觀望、還是該出場」，而不是一句「這裡很有潛力」。"
  },
  {
    no: "02", title: "資產配置規劃", sub: "用四個維度決定該續抱、換屋，還是變現",
    list: [
      ["現金流", "租金淨報酬率（扣除管理費、稅負、修繕與空置期）"],
      ["槓桿", "可貸成數、利率敏感度、月付金佔家庭收入比重"],
      ["持有成本", "房屋稅、地價稅、管理費、折舊與修繕準備金"],
      ["流動性", "該區平均去化天數、買方輪廓、急售折價幅度"]
    ],
    out: "算出這間房子每年真正幫你賺多少、或悄悄吃掉你多少。"
  },
  {
    no: "03", title: "稅務策略", sub: "成交時間點差三個月，稅負可能差上百萬",
    list: [
      ["房地合一稅", "持有年限級距試算、自住優惠適用條件檢核"],
      ["土地增值稅", "一生一次與一生一屋自用優惠稅率評估"],
      ["移轉規劃", "買賣、贈與、繼承三種路徑的稅負與時程比較"],
      ["重購退稅", "換屋族的適用門檻與兩年期限控管"]
    ],
    out: "先把稅算完，再決定什麼時候簽約。"
  }
];

const SERVICES = [
  { ico: "🏢", h: "中古屋買賣", p: "屋況檢視、漏水與管線風險提醒、同社區實價比對，並協助議價策略與斡旋節奏規劃。" },
  { ico: "🏗️", h: "預售屋", p: "建商信用與過往交屋品質查核、公設比與坪效試算、付款期程與貸款壓力測試。" },
  { ico: "📊", h: "免費估價", p: "用實價登錄 + 同期待售量，給出「可售價區間」與「合理成交價」，不給灌水的漂亮數字。" },
  { ico: "📣", h: "房屋銷售", p: "物件包裝、影音與網路曝光、帶看動線設計與買方回饋回報，讓你清楚知道市場怎麼看你的房子。" },
  { ico: "📈", h: "資產配置", p: "從租金報酬、貸款成數、持有成本與流動性四個面向，評估該續抱、換屋還是出場。" },
  { ico: "🧾", h: "稅務諮詢", p: "房地合一稅、土增稅、贈與與繼承移轉試算，先算清楚稅，再決定成交時間點。" }
];

const FAQS = [
  { q: "高雄哪些區域是王靚瑜的專營範圍？", a: "專營高雄高鐵特區、巨蛋商圈、農十六、美術館特區與亞洲新灣區五大精華地段，熟悉各區行情、學區、生活機能與未來重劃利多。" },
  { q: "估價需要付費嗎？", a: "免費。提供實價登錄比對、同社區成交行情與可售價區間分析，不需先簽委託。" },
  { q: "「房地產財務顧問」跟一般房仲差在哪？", a: "一般仲介的工作在簽約那天結束，重點是促成這一筆交易。我的做法是先幫你把數字算完：這個區域現在站在市場週期的哪個位置、這間房子每年的真實現金流與持有成本是多少、什麼時間點簽約的稅負最低。算完之後，結論有可能是「這筆不要買」或「再等半年」——那也是我該給你的答案。" },
  { q: "買賣房屋要準備哪些稅費？", a: "常見包含房地合一稅、土地增值稅、契稅、印花稅與代書規費。可先做持有年限與稅負試算，再決定出場時機——成交時間點差三個月，稅負可能差上百萬。" },
  { q: "還沒決定要買賣，可以先諮詢嗎？", a: "可以，而且建議越早越好。第一次諮詢不收費、不綁約，也不會有後續推銷。多數人是在還沒想清楚的階段做決定，才付出最高的代價。" },
  { q: "如何預約諮詢？", a: "可直接撥打 0909-434-913，或加 LINE（ID：a0909434913）線上諮詢，亦可使用線上預約系統選擇時段。服務時間 09:00–21:00，例假日可預約。" }
];

/* 成交數據：填入實際紀錄後把 placeholder 設為 false。
   查不到的欄位請整筆刪除，不要放推估值。 */
const PROOFS = [
  { value: "⟨ 待填 ⟩", label: "累積成交件數", desc: "從業至今完成過戶的件數", placeholder: true },
  { value: "⟨ 待填 ⟩", label: "累積成交總金額", desc: "所有成交案件合計總價", placeholder: true },
  { value: "⟨ 待填 ⟩", label: "平均成交天數", desc: "自簽委託至成交之平均時間", placeholder: true },
  { value: "⟨ 待填 ⟩", label: "老客戶轉介佔比", desc: "由既有客戶介紹而來的成交比例", placeholder: true }
];

/* 客戶見證：務必替換成客戶實際說過、且書面同意公開的內容。
   尚未取得任何見證前，把 VOICES 設為空陣列，整個區塊就不會顯示。 */
const VOICES = [
  { tag: "賣方 · 農十六", quote: "⟨ 待填：請貼上客戶實際說過的話。建議引導客戶回答「原本卡在哪裡、我怎麼處理、結果如何」。⟩", who: "⟨ 待填：陳先生 · 換屋自住 ⟩", placeholder: true },
  { tag: "買方 · 高鐵特區", quote: "⟨ 待填：例如「原本要買 A 案，她算完持有成本和未來三年推案量後叫我等，半年後同社區低了 80 萬入手」。⟩", who: "⟨ 待填：林小姐 · 首購 ⟩", placeholder: true },
  { tag: "資產配置 · 稅務", quote: "⟨ 待填：例如「她先幫我算房地合一稅，建議延後兩個月簽約，實際少繳的稅遠超過服務費」。⟩", who: "⟨ 待填：黃先生 · 置產 ⟩", placeholder: true }
];

/* 只渲染已填入真實內容的項目。全部仍是 placeholder 時整個區塊不會出現——
   寧可網站少一段，也不要對訪客秀出寫給自己看的「待填」備忘。 */
const REAL_PROOFS = PROOFS.filter((p) => !p.placeholder);
const REAL_VOICES = VOICES.filter((v) => !v.placeholder);

export default function HomePage() {
  return (
    <div className="site">
      <link rel="stylesheet" href="/site.css" />
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(JSON_LD) }}
      />

      <a className="skip-link" href="#main">跳至主要內容</a>

      <header className="nav" id="nav">
        <div className="wrap nav__inner">
          <a className="nav__brand" href="#top">
            <span className="nav__mark">永慶不動產</span>
            <span className="nav__name">王靚瑜</span>
          </a>
          <nav className="nav__links" aria-label="主選單">
            <a href="#advisor">專業定位</a>
            <a href="#areas">服務區域</a>
            <a href="#record">戰績</a>
            <a href="#services">服務項目</a>
            {REAL_VOICES.length > 0 ? <a href="#voices">客戶見證</a> : null}
            <a href="#posts">高鐵專欄</a>
            <a href="#faq">常見問題</a>
            <Link href="/card/booking" className="nav__cta">線上預約</Link>
          </nav>
        </div>
      </header>

      <main id="main">
        {/* ===== HERO ===== */}
        <section className="hero" id="top">
          <div className="wrap hero__inner">
            <div className="hero__media">
              <figure className="hero__photo">
                <img
                  src="/profile.jpg"
                  alt="高雄房仲王靚瑜（靚瑜學姊）形象照，永慶不動產 高雄高鐵美家加盟店店長"
                  width={1000}
                  height={1250}
                  fetchPriority="high"
                />
              </figure>
              <div className="hero__badge">
                <span className="hero__badge-ico" aria-hidden="true">🏆</span>
                <span className="hero__badge-txt"><b>第 21 屆</b>金仲獎楷模</span>
              </div>
            </div>

            <div className="hero__copy">
              <p className="hero__eyebrow">永慶不動產 高雄高鐵美家加盟店 店長｜房地產財務顧問</p>
              <h1 className="hero__title">王靚瑜<span className="hero__alias">靚瑜學姊</span></h1>
              <p className="hero__lede">
                買房是多數人一生最大的一筆槓桿操作，不該用「喜不喜歡」來決定。<br />
                我用<strong>重劃區供需分析</strong>、<strong>持有成本試算</strong>與<strong>稅務規劃</strong>，
                算出這筆資產未來十年的真實報酬——<strong>先算清楚，再談成交</strong>。
              </p>

              <ul className="hero__badges">
                <li>第 21 屆 <b>金仲獎楷模</b></li>
                <li>110 · 111 年 <b>連兩年 700 萬</b></li>
                <li>五大重劃區 <b>市場分析</b></li>
                <li>資產配置 · <b>稅務策略</b></li>
              </ul>

              <div className="hero__actions">
                <Link className="btn btn--yellow" href="/card/booking">線上預約諮詢</Link>
                <a className="btn btn--line" href={PROFILE.social.line} target="_blank" rel="noopener noreferrer">
                  加 LINE 免費諮詢
                </a>
                <a className="btn btn--ghost" href={`tel:+886${PROFILE.phoneRaw.slice(1)}`}>{PROFILE.phone}</a>
              </div>
              <p className="hero__note">
                LINE ID：<code>{PROFILE.social.lineId}</code>　·　服務時間 {PROFILE.serviceHours}<br />
                證照字號：<b>{PROFILE.licence}</b>
              </p>
            </div>
          </div>
        </section>

        {/* ===== 專業定位 ===== */}
        <section className="sec sec--advisor" id="advisor">
          <div className="wrap">
            <p className="sec__eyebrow">Advisory</p>
            <h2 className="sec__title">我不只幫你成交，我幫你算清楚</h2>
            <p className="sec__lede">
              一般仲介的工作在「簽約那天」結束；<b>財務顧問的工作，從你開始考慮這筆錢該不該投下去就開始了</b>。
              我把房子當成一項需要長期管理的資產來處理，而不是一件待售商品。
            </p>

            <div className="advisor">
              {ADVISORS.map((a) => (
                <article className="adv" key={a.no}>
                  <span className="adv__no">{a.no}</span>
                  <h3>{a.title}</h3>
                  <p className="adv__sub">{a.sub}</p>
                  <ul className="adv__list">
                    {a.list.map(([k, v]) => (
                      <li key={k}><b>{k}</b>{"　"}{v}</li>
                    ))}
                  </ul>
                  <p className="adv__out">{a.out}</p>
                </article>
              ))}
            </div>

            <p className="advisor__note">
              ※ 稅務與報酬試算係依現行法令所做之初步評估，供決策參考；實際申報與核定仍應以國稅局及地政士／會計師意見為準。
            </p>
          </div>
        </section>

        {/* ===== 服務區域 ===== */}
        <section className="sec sec--areas" id="areas">
          <div className="wrap">
            <p className="sec__eyebrow">Service Area</p>
            <h2 className="sec__title">我服務的區塊</h2>
            <p className="sec__lede">
              不做「全高雄都熟」的空話。我把時間壓在五個區塊，因此我能說出<b>哪一棟哪一層</b>在什麼價位成交、社區管理費多少、住戶結構如何。
              每個區塊我固定追蹤的指標不同——<b>因為決定它們漲跌的變數本來就不一樣</b>。
            </p>

            <ul className="areas">
              {AREAS.map((a) => (
                <li className="area" key={a.no}>
                  <span className="area__no">{a.no}</span>
                  <h3 className="area__name">{a.name}</h3>
                  <p className="area__tag">{a.tag}</p>
                  <p className="area__desc">{a.desc}</p>
                  <ul className="area__kpi">
                    {a.kpi.map((k) => <li key={k}>{k}</li>)}
                  </ul>
                </li>
              ))}
            </ul>

            <p className="areas__note">
              ※ 以上為我在各區長期追蹤的觀察指標；實際數值會隨市場變動，諮詢時我會提供當期資料與依據來源。
            </p>
          </div>
        </section>

        {/* ===== 戰績 ===== */}
        <section className="sec sec--record" id="record">
          <div className="wrap">
            <p className="sec__eyebrow">Track Record</p>
            <h2 className="sec__title">我的戰績</h2>
            <p className="sec__lede">獎項不會幫你成交，但它證明我在同一個市場裡，被持續驗證過。</p>

            <div className="stats">
              <div className="stat stat--gold">
                <p className="stat__num">第 21 屆</p>
                <p className="stat__label">金仲獎<b>楷模</b></p>
                <p className="stat__desc">不動產仲介業最具指標性的全國性獎項，依服務品質、專業與業界評鑑綜合評選。</p>
              </div>
              <div className="stat stat--green">
                <p className="stat__num">700<span className="stat__unit">萬</span></p>
                <p className="stat__label">110 年度個人業績</p>
                <p className="stat__desc">在單一深耕商圈內達成，非跨區衝量。</p>
              </div>
              <div className="stat stat--green">
                <p className="stat__num">700<span className="stat__unit">萬</span></p>
                <p className="stat__label">111 年度個人業績</p>
                <p className="stat__desc">連續第二年達標，代表可複製的成交流程，而非單筆運氣。</p>
              </div>
              <div className="stat stat--gray">
                <p className="stat__num">5<span className="stat__unit">大商圈</span></p>
                <p className="stat__label">專營深耕範圍</p>
                <p className="stat__desc">高鐵特區、巨蛋、農十六、美術館、亞灣，長期追蹤成交與待售動態。</p>
              </div>
            </div>

            {REAL_PROOFS.length > 0 ? (
              <>
                <h3 className="record__sub">成交數據</h3>
                <div className="proof">
                  {REAL_PROOFS.map((p) => (
                    <div className="proof__item" key={p.label}>
                      <p className="proof__num">{p.value}</p>
                      <p className="proof__label">{p.label}</p>
                      <p className="proof__desc">{p.desc}</p>
                    </div>
                  ))}
                </div>
              </>
            ) : null}

            <blockquote className="quote">
              <p>「我不會為了成交，把不適合你的物件說成好物件。<br />但只要是好物件，我會逼你在別人反應過來之前決定。」</p>
              <cite>— 王靚瑜．靚瑜學姊</cite>
            </blockquote>
          </div>
        </section>

        {/* ===== 服務項目 ===== */}
        <section className="sec sec--services" id="services">
          <div className="wrap">
            <p className="sec__eyebrow">Services</p>
            <h2 className="sec__title">我提供的服務項目</h2>
            <p className="sec__lede">從看屋前的行情判讀，到成交後的稅務與再配置，一條龍。</p>

            <ul className="svcs">
              {SERVICES.map((s) => (
                <li className="svc" key={s.h}>
                  <div className="svc__ico" aria-hidden="true">{s.ico}</div>
                  <h3>{s.h}</h3>
                  <p>{s.p}</p>
                </li>
              ))}
            </ul>

            <div className="svcs__cta">
              <a className="btn btn--yellow" href={PROFILE.social.p591} target="_blank" rel="noopener noreferrer">
                看我在 591 的物件
              </a>
              <a className="btn btn--ghost" href={PROFILE.social.listings} target="_blank" rel="noopener noreferrer">
                本店物件搜尋
              </a>
            </div>
          </div>
        </section>

        {/* ===== 客戶見證 ===== */}
        {REAL_VOICES.length > 0 ? (
          <section className="sec sec--voices" id="voices">
            <div className="wrap">
              <p className="sec__eyebrow">Testimonials</p>
              <h2 className="sec__title">客戶怎麼說</h2>
              <p className="sec__lede">
                我不放「服務超讚、大推」這種留言。<b>能被寫下來的見證，必須說得出我具體幫他解決了什麼問題、省下多少錢或多少時間。</b>
              </p>
              <ul className="voices">
                {REAL_VOICES.map((v) => (
                  <li className="voice" key={v.tag}>
                    <p className="voice__tag">{v.tag}</p>
                    <blockquote className="voice__quote">{v.quote}</blockquote>
                    <p className="voice__who">{v.who}</p>
                  </li>
                ))}
              </ul>
              <p className="voices__note">
                ※ 見證內容均經當事人同意刊登，並依其意願隱去完整姓名與物件地址。
              </p>
            </div>
          </section>
        ) : null}

        {/* ===== 高鐵特區專欄（只放最新三篇） ===== */}
        <section className="sec sec--posts" id="posts">
          <div className="wrap">
            <h2 className="sec__title">高鐵特區專欄</h2>
            <p className="sec__lede">左營高鐵附近在蓋什麼、買房要注意什麼，一篇回答一個問題。</p>
            <ArticleList items={ARTICLES.slice(0, 3)} />
            <Link className="posts__all" href="/articles">看全部文章 →</Link>
          </div>
        </section>

        {/* ===== 常見問題（內容須與 JSON_LD 的 FAQPage 一致） ===== */}
        <section className="sec sec--faq" id="faq">
          <div className="wrap">
            <p className="sec__eyebrow">FAQ</p>
            <h2 className="sec__title">常見問題</h2>
            <p className="sec__lede">諮詢前最常被問到的六件事，先在這裡回答清楚。</p>
            <div className="faq">
              {FAQS.map((f, i) => (
                <details className="faq__item" key={f.q} open={i === 0}>
                  <summary>{f.q}</summary>
                  <div className="faq__a"><p>{f.a}</p></div>
                </details>
              ))}
            </div>
          </div>
        </section>

        {/* ===== 預約 ===== */}
        <section className="sec sec--booking" id="booking">
          <div className="wrap booking">
            <div className="booking__intro">
              <p className="sec__eyebrow">Booking</p>
              <h2 className="sec__title">預約諮詢</h2>
              <p className="sec__lede">
                第一次諮詢<b>不收費、不綁約</b>。<br />
                帶著你的問題來，我給你數字，你自己做決定。
              </p>

              <Link className="linecard" href="/card/booking">
                <span className="linecard__ico" aria-hidden="true">📅</span>
                <span className="linecard__txt">
                  <b>線上預約系統</b>
                  <small>選時段、填需求，60 秒完成</small>
                </span>
                <span className="linecard__go">→</span>
              </Link>

              <a className="linecard" href={PROFILE.social.line} target="_blank" rel="noopener noreferrer">
                <span className="linecard__ico">
                  <svg viewBox="0 0 24 24" aria-hidden="true">
                    <path fill="currentColor" d="M12 2C6.5 2 2 5.7 2 10.2c0 4 3.6 7.4 8.4 8.1.3.07.8.22.9.5.1.26.07.66.03.92l-.14.87c-.04.26-.2 1 .9.55 1.1-.46 5.9-3.5 8-6h-.01c1.5-1.6 2.2-3.3 2.2-5.1C22 5.7 17.5 2 12 2z" />
                  </svg>
                </span>
                <span className="linecard__txt">
                  <b>加 LINE 直接問我</b>
                  <small>LINE ID：{PROFILE.social.lineId}</small>
                </span>
                <span className="linecard__go">→</span>
              </a>

              <ul className="booking__contact">
                <li><span>電話</span><a href={`tel:+886${PROFILE.phoneRaw.slice(1)}`}>{PROFILE.phone}</a></li>
                <li><span>LINE</span><a href={PROFILE.social.line} target="_blank" rel="noopener noreferrer">{PROFILE.social.lineId}</a></li>
                <li><span>Email</span><a href={`mailto:${PROFILE.email}`}>{PROFILE.email}</a></li>
                <li><span>門市</span>永慶不動產 高雄高鐵美家加盟店｜{PROFILE.address}</li>
                <li><span>591</span><a href={PROFILE.social.p591} target="_blank" rel="noopener noreferrer">王靚瑜的店舖</a></li>
                <li><span>服務區</span>高雄・高鐵特區／巨蛋／農十六／美術館／亞灣</li>
                <li><span>經紀業</span>{PROFILE.company}</li>
                <li><span>證照</span>{PROFILE.licence}</li>
              </ul>
            </div>

            <div className="form">
              <h3 className="form__title">線上預約，60 秒完成</h3>
              <p className="form__hint" style={{ marginTop: 0, marginBottom: 18 }}>
                選擇你方便的時段與需求類型，送出後我會在服務時間內主動與你聯繫。
                系統會即時檢查時段是否已被預約，不會撞號。
              </p>
              <ul className="adv__list" style={{ borderTop: "none", paddingTop: 0 }}>
                <li><b>步驟一</b>{"　"}選日期與時段（09:00–21:00，例假日可預約）</li>
                <li><b>步驟二</b>{"　"}選見面方式：門市面談／電話／視訊</li>
                <li><b>步驟三</b>{"　"}填聯絡資料與需求說明</li>
              </ul>
              <Link className="btn btn--submit" href="/card/booking" style={{ marginTop: 18 }}>
                開始預約
              </Link>
            </div>
          </div>
        </section>
      </main>

      <footer className="foot">
        <div className="wrap foot__inner">
          <div>
            <p className="foot__name">
              王靚瑜｜靚瑜學姊 <span>永慶不動產 高雄高鐵美家加盟店 店長・房地產財務顧問</span>
            </p>
            <p className="foot__meta">{PROFILE.address}｜高鐵特區・巨蛋商圈・農十六・美術館特區・亞灣</p>
            <p className="foot__lic">經紀業：{PROFILE.company}｜證照字號：<b>{PROFILE.licence}</b></p>
          </div>
          <div className="foot__links">
            <a href={`tel:+886${PROFILE.phoneRaw.slice(1)}`}>{PROFILE.phone}</a>
            <a href={PROFILE.social.line} target="_blank" rel="noopener noreferrer">LINE 諮詢</a>
            <a href={PROFILE.social.p591} target="_blank" rel="noopener noreferrer">591 店舖</a>
            <Link href="/card">電子名片</Link>
          </div>
        </div>
        <p className="foot__copy">
          © {new Date().getFullYear()} 王靚瑜．保留所有權利。本網站資訊僅供參考，實際交易條件以簽約文件為準。
        </p>
      </footer>

      <div className="dock" aria-label="快速聯絡">
        <Link href="/card/booking" className="dock__btn dock__btn--call">線上預約</Link>
        <a href={PROFILE.social.line} target="_blank" rel="noopener noreferrer" className="dock__btn dock__btn--line">LINE 諮詢</a>
      </div>

      <Script src="/site.js" strategy="afterInteractive" />
    </div>
  );
}
