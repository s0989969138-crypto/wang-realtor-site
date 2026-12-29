import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { ARTICLES, formatDate, getArticle, type QA } from "@/lib/articles";
import { PROFILE } from "@/lib/profile";
import { SITE_URL } from "@/lib/site";
import ArticleShell from "../ArticleShell";

type Props = { params: Promise<{ slug: string }> };

export const dynamicParams = false;

export function generateStaticParams() {
  return ARTICLES.map(({ slug }) => ({ slug }));
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const article = getArticle((await params).slug);
  if (!article) return {};
  const url = `/articles/${article.slug}`;
  return {
    title: article.title,
    description: article.summary,
    alternates: { canonical: url },
    openGraph: {
      type: "article",
      locale: "zh_TW",
      title: article.title,
      description: article.summary,
      url,
      images: ["/profile.jpg"],
      publishedTime: article.published,
      modifiedTime: article.updated
    }
  };
}

/** 把一題的答案接成純文字，供 FAQPage 使用，確保與畫面內容一致 */
function answerText({ a, list, after }: QA): string {
  return [...a, ...(list?.items ?? []), ...(after ? [after] : [])].join("\n");
}

export default async function ArticlePage({ params }: Props) {
  const article = getArticle((await params).slug);
  if (!article) notFound();

  const url = `${SITE_URL}/articles/${article.slug}`;
  const jsonLd = {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "Article",
        "@id": `${url}#article`,
        headline: article.title,
        description: article.summary,
        datePublished: article.published,
        dateModified: article.updated,
        inLanguage: "zh-Hant-TW",
        mainEntityOfPage: url,
        image: `${SITE_URL}/profile.jpg`,
        author: {
          "@type": "Person",
          "@id": `${SITE_URL}/#person`,
          name: PROFILE.name,
          jobTitle: "永慶不動產 高雄高鐵美家加盟店 店長",
          url: `${SITE_URL}/`
        },
        publisher: { "@type": "RealEstateAgent", "@id": `${SITE_URL}/#agent`, name: "永慶不動產 高雄高鐵美家加盟店" },
        citation: article.sources.map((s) => s.url)
      },
      {
        "@type": "FAQPage",
        "@id": `${url}#faq`,
        mainEntity: article.qas.map((qa) => ({
          "@type": "Question",
          name: qa.q,
          acceptedAnswer: { "@type": "Answer", text: answerText(qa) }
        }))
      }
    ]
  };

  return (
    <ArticleShell>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd).replace(/</g, "\\u003c") }}
      />
      <article className="wrap article article--body">
        <Link className="article__back" href="/articles">← 高鐵特區專欄</Link>
        <h1>{article.title}</h1>
        <p className="article__meta">
          王靚瑜｜永慶不動產 高雄高鐵美家加盟店 店長
          <br />
          <time dateTime={article.updated}>{formatDate(article.updated)}更新</time>
        </p>

        {article.intro.map((p) => <p key={p}>{p}</p>)}

        {article.qas.map((qa) => {
          const List = qa.list?.ordered ? "ol" : "ul";
          return (
            <section key={qa.q}>
              <h2>{qa.q}</h2>
              {qa.a.map((p) => <p key={p}>{p}</p>)}
              {qa.list ? <List>{qa.list.items.map((i) => <li key={i}>{i}</li>)}</List> : null}
              {qa.after ? <p>{qa.after}</p> : null}
            </section>
          );
        })}

        {article.note ? <p className="article__note">{article.note}</p> : null}
        {article.closing.map((p) => <p key={p}>{p}</p>)}

        <div className="article__actions">
          <a className="btn btn--line" href={PROFILE.social.line} target="_blank" rel="noopener noreferrer">加 LINE 問靚瑜</a>
          <a className="btn btn--ghost" href="tel:+88673437888">門市 (07)343-7888</a>
        </div>

        <aside className="article__sources">
          <h2>資料來源</h2>
          <ul>
            {article.sources.map((s) => (
              <li key={s.url}><a href={s.url} target="_blank" rel="noopener noreferrer">{s.label}</a></li>
            ))}
          </ul>
          <p>{article.disclaimer}</p>
        </aside>
      </article>
    </ArticleShell>
  );
}
