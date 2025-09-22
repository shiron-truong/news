import Head from 'next/head'
import useSWR from 'swr'
import Header from '../components/Header'
import Footer from '../components/Footer'
import HeroArticle from '../components/HeroArticle'
import ArticleList from '../components/ArticleList'
import SidebarLatest from '../components/SidebarLatest'
import { fetchArticles } from '../utils/api'
const fetcher = () => fetchArticles({ page_size: 30 })
export default function Home() {
  const { data, error, isLoading } = useSWR('home-articles', fetcher, { revalidateOnFocus: false })
  const items = data || []
  const hero = items[0]
  const rest = items.slice(1)
  return (<>
    <Head>
      <title>Balance — Tin tức tài chính</title>
      <meta name="description" content="Cập nhật nhanh, chính xác, cá nhân hoá bằng AI" />
      <meta property="og:title" content="Balance — Tin tức tài chính" />
      <meta property="og:description" content="Cập nhật nhanh, chính xác, cá nhân hoá bằng AI" />
    </Head>
    <Header />
    <main className="container-balance mt-6">
      {isLoading && <p>Đang tải...</p>}
      {error && <p className="text-red-600">Không tải được dữ liệu.</p>}
      {!isLoading && !error && (
        <div className="grid lg:grid-cols-3 gap-8">
          <div className="lg:col-span-2 space-y-8">
            <HeroArticle item={hero} />
            <ArticleList items={rest} />
          </div>
          <SidebarLatest items={items} />
        </div>
      )}
    </main>
    <Footer />
  </>)
}
