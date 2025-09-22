import Link from 'next/link'
type Props = { id: string; title: string; summary?: string; category?: string; publishedAt?: string; slug?: string; };
export default function ArticleCard({ id, title, summary, category, publishedAt, slug }: Props) {
  return (
    <article className="py-4">
      <Link href={`/bai-viet/${slug || id}`} className="article-title">{title}</Link>
      {summary && <p className="article-summary">{summary}</p>}
      <div className="mt-2 text-xs text-gray-500 flex gap-3">
        <span>{category}</span>
        {publishedAt && <time dateTime={publishedAt}>{new Date(publishedAt).toLocaleString('vi-VN')}</time>}
      </div>
    </article>
  );
}
