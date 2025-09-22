import useSWR from 'swr'
import ArticleCard from './ArticleCard'
import { fetchArticles } from '../utils/api'
export default function RelatedArticles({ category, currentId }: { category: string, currentId: string }) {
  const { data, error, isLoading } = useSWR(category ? `related-${category}` : null, () => fetchArticles({ category, page_size: 5 }))
  if (isLoading) return <p>Đang tải tin liên quan...</p>
  if (error) return <p className="text-red-600">Lỗi tải tin liên quan</p>
  const items = (data || []).filter((a: any) => a.id !== currentId)
  if (!items.length) return null
  return (
    <div className="mt-12">
      <h3 className="font-semibold text-lg mb-4">Tin liên quan</h3>
      <div className="divide-y">{items.map((a: any) => <ArticleCard key={a.id} {...a} />)}</div>
    </div>
  )
}
