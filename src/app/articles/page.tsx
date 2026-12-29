import type { Metadata } from "next";
import { ARTICLES } from "@/lib/articles";
import ArticleShell from "./ArticleShell";
import ArticleList from "./ArticleList";

const DESCRIPTION =
  "高雄左營高鐵特區的建設進度、生活機能與買房問題，由永慶不動產 高雄高鐵美家加盟店店長王靚瑜整理，數字都附出處。";

export const metadata: Metadata = {
  title: "高鐵特區專欄",
  description: DESCRIPTION,
  alternates: { canonical: "/articles" },
  openGraph: { type: "website", locale: "zh_TW", title: "高鐵特區專欄", description: DESCRIPTION, url: "/articles", images: ["/profile.jpg"] }
};

export default function ArticlesPage() {
  return (
    <ArticleShell>
      <section className="sec">
        <div className="wrap article">
          <h1 className="sec__title">高鐵特區專欄</h1>
          <p className="sec__lede">左營高鐵附近在蓋什麼、住起來怎麼樣、買房要注意什麼。一篇只回答一個問題，數字都附出處。</p>
          <ArticleList items={ARTICLES} />
        </div>
      </section>
    </ArticleShell>
  );
}
