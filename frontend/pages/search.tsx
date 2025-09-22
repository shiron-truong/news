import { useRouter } from 'next/router'
import useSWR from 'swr'
import Header from '../components/Header'
import Footer from '../components/Footer'
import ArticleCard from '../components/ArticleCard'

const SEARCH_URL = process.env.NEXT_PUBLIC_SEARCH_URL || 'http://localhost:7700/indexes/articles/search'
const fetcher = async (url: string) => { const r = await fetch(url); if (!r.ok) throw new Error('Search failed'); return await r.json() }
export default function SearchPage() {
  const router = useRouter()
  const q = String(router.query.q || '')
  const { data, error, isLoading } = useSWR(q ? `${SEARCH_URL}?q=${encodeURIComponent(q)}` : null, fetcher)
  return (<>
    <Header />
    <main className="container-balance mt-6">
      <h1 className="text-2xl font-bold mb-4">Kết quả tìm kiếm: {q}</h1>
      {isLoading && <p>Đang tìm...</p>}
      {error && <p className="text-red-600">Lỗi tìm kiếm</p>}
      {data && data.hits && data.hits.length === 0 && <p>Không tìm thấy kết quả.</p>}
      {data && data.hits && <div className="divide-y">{data.hits.map((a: any) => (<ArticleCard key={a.id} {...a} />))}</div>}
    </main>
    <Footer />
  </>)
}
