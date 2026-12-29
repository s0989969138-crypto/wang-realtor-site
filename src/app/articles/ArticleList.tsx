import Link from "next/link";
import { formatDate, type Article } from "@/lib/articles";

export default function ArticleList({ items }: { items: Article[] }) {
  return (
    <ul className="posts">
      {items.map((a) => (
        <li key={a.slug}>
          <Link className="post" href={`/articles/${a.slug}`}>
            <time dateTime={a.published}>{formatDate(a.published)}</time>
            <h3>{a.title}</h3>
            <p>{a.summary}</p>
            <span className="post__go">看全文 →</span>
          </Link>
        </li>
      ))}
    </ul>
  );
}
