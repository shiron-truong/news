import Link from 'next/link'
export default function HeroArticle({ item }: { item: any }) {
  if (!item) return null
  return (
    <div className="grid md:grid-cols-2 gap-6">
      <div className="aspect-video bg-gray-100 rounded-lg" />
      <div>
        <Link href={`/bai-viet/${item.slug || item.id}`} className="text-3xl font-bold leading-tight hover:underline">
          {item.title}
        </Link>
        {item.summary && <p className="mt-3 text-gray-700 line-clamp-3">{item.summary}</p>}
        <div className="mt-3 text-sm text-gray-500">
          {item.category} · {item.publishedAt ? new Date(item.publishedAt).toLocaleString('vi-VN') : ''}
        </div>
      </div>
    </div>
  )
}
