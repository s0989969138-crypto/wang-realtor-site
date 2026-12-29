import Link from "next/link";
import { PROFILE } from "@/lib/profile";

/** 專欄列表與內頁共用的頁首、頁尾與手機快速聯絡列 */
export default function ArticleShell({ children }: { children: React.ReactNode }) {
  return (
    <div className="site">
      <link rel="stylesheet" href="/site.css" />
      <a className="skip-link" href="#main">跳至主要內容</a>

      <header className="nav is-stuck">
        <div className="wrap nav__inner">
          <Link className="nav__brand" href="/">
            <span className="nav__mark">永慶不動產</span>
            <span className="nav__name">王靚瑜</span>
          </Link>
          <nav className="nav__links" aria-label="主選單">
            <Link href="/">官網首頁</Link>
            <Link href="/articles">高鐵特區專欄</Link>
            <Link href="/card/booking" className="nav__cta">線上預約</Link>
          </nav>
        </div>
      </header>

      <main id="main">{children}</main>

      <footer className="foot">
        <div className="wrap foot__inner">
          <div>
            <p className="foot__name">
              王靚瑜｜靚瑜學姊 <span>永慶不動產 高雄高鐵美家加盟店 店長</span>
            </p>
            <p className="foot__meta">{PROFILE.address}</p>
            <p className="foot__lic">經紀業：{PROFILE.company}｜證照字號：<b>{PROFILE.licence}</b></p>
          </div>
          <div className="foot__links">
            <a href={`tel:+886${PROFILE.phoneRaw.slice(1)}`}>{PROFILE.phone}</a>
            <a href={PROFILE.social.line} target="_blank" rel="noopener noreferrer">LINE 諮詢</a>
            <Link href="/">官網首頁</Link>
          </div>
        </div>
      </footer>

      <div className="dock" aria-label="快速聯絡">
        <Link href="/card/booking" className="dock__btn dock__btn--call">線上預約</Link>
        <a href={PROFILE.social.line} target="_blank" rel="noopener noreferrer" className="dock__btn dock__btn--line">LINE 諮詢</a>
      </div>
    </div>
  );
}
