import Image from "next/image";
import Link from "next/link";
import Topbar from "@/app/_components/Topbar";
import { PROFILE } from "@/lib/profile";

function ContactRow({ symbol, value, href }: { symbol: string; value: string; href?: string }) {
  const content = (
    <>
      <span className="contact-symbol" aria-hidden="true">{symbol}</span>
      <span>{value}</span>
    </>
  );
  return href ? (
    <a className="contact-row" href={href}>{content}</a>
  ) : (
    <div className="contact-row">{content}</div>
  );
}

export default function CardPage() {
  // 留空的欄位不渲染，避免出現空白列或壞掉的連結
  const email = PROFILE.email as string;
  const address = PROFILE.address as string;

  const socials = [
    { label: "LINE 諮詢", href: PROFILE.social.line as string },
    { label: "591 店舖", href: PROFILE.social.p591 as string },
    { label: "門市物件", href: PROFILE.social.listings as string },
    { label: "Facebook", href: PROFILE.social.facebook as string },
    { label: "Instagram", href: PROFILE.social.instagram as string },
    { label: "YouTube", href: PROFILE.social.youtube as string }
  ].filter((item) => item.href.length > 0);

  // 4 個連結排成 2×2 比 3+1 好看
  const socialCols = socials.length === 4 ? 2 : Math.min(socials.length, 3);

  return (
    <div className="site-shell">
      <Topbar />
      <main className="card-page">
        <article className="business-card">
          <div className="card-cover">永慶不動產</div>
          <div className="portrait-wrap">
            <Image
              className="portrait"
              src={PROFILE.photoUrl}
              width={150}
              height={150}
              priority
              alt={`${PROFILE.name}個人照`}
            />
          </div>
          <div className="card-copy">
            <h1>{PROFILE.name}<span className="alias">{PROFILE.alias}</span></h1>
            <div className="card-title">{PROFILE.title}</div>
            <p className="card-slogan">{PROFILE.slogan}</p>
          </div>
          <div className="card-actions">
            <Link className="button" href="/card/booking">預約一對一諮詢</Link>
            <a className="button line-button" href={PROFILE.social.line} target="_blank" rel="noreferrer">加入 LINE</a>
          </div>
          <div className="contact-list">
            <ContactRow symbol="T" value={PROFILE.phone} href={`tel:${PROFILE.phoneRaw}`} />
            <ContactRow symbol="L" value={`LINE ID：${PROFILE.social.lineId}`} href={PROFILE.social.line} />
            <ContactRow symbol="A" value={PROFILE.areas} />
            <ContactRow symbol="H" value={PROFILE.serviceHours} />
            {email ? <ContactRow symbol="@" value={email} href={`mailto:${email}`} /> : null}
            {address ? <ContactRow symbol="P" value={address} /> : null}
            <ContactRow symbol="B" value={`經紀業：${PROFILE.company}`} />
            <ContactRow symbol="#" value={`證照字號：${PROFILE.licence}`} />
          </div>
          {socials.length > 0 ? (
            <div className="social-row" style={{ gridTemplateColumns: `repeat(${socialCols}, 1fr)` }}>
              {socials.map((item) => (
                <a key={item.label} href={item.href} target="_blank" rel="noreferrer">{item.label}</a>
              ))}
            </div>
          ) : null}
        </article>
      </main>
    </div>
  );
}
