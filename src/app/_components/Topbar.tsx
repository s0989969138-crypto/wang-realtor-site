import Link from "next/link";

export default function Topbar({ admin = false }: { admin?: boolean }) {
  return (
    <header className="topbar">
      <Link className="brand" href="/">
        <span className="brand-mark">永</span>
        <span>{admin ? "預約管理" : "靚瑜學姊"}</span>
      </Link>
      <nav className="topnav" aria-label="主要導覽">
        <Link href="/">官網</Link>
        <Link href="/card">名片</Link>
        <Link href="/card/booking">預約</Link>
        {/* 後台入口只在後台頁面內顯示。
            /card 與 /card/booking 是給客戶看的，不對外露出管理入口。 */}
        {admin ? <Link href="/admin/appointments">後台</Link> : null}
      </nav>
    </header>
  );
}
