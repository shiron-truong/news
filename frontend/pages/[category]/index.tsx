import Head from 'next/head'
import { useRouter } from 'next/router'
import useSWR from 'swr'
import Header from '../../components/Header'
import Footer from '../../components/Footer'
import ArticleList from '../../components/ArticleList'
import SidebarLatest from '../../components/SidebarLatest'
import { fetchArticles } from '../../utils/api'

const mapCategory: Record<string,string> = {
  'tin-moi': 'Tin mới',
  'chung-khoan': 'Chứng khoán',
  'doanh-nghiep': 'Doanh nghiệp',
  'kinh-te-vi-mo': 'Kinh tế vĩ mô',
  'tai-chinh-ca-nhan': 'Tài chính cá nhân'
}

export default function CategoryPage() {
  const router = useRouter()
  const { category } = router.query
  const name = mapCategory[String(category || '')] || 'Danh mục'
  const { data, error, isLoading } = useSWR(`cat-${category}`, () => fetchArticles({ category }), { revalidateOnFocus: false })
  const items = data || []
  return (<>
    <Head><title>{name} — Balance</title></Head>
    <Header />
    <main className="container-balance mt-6">
      <h1 className="text-2xl font-bold">{name}</h1>
      {isLoading && <p>Đang tải...</p>}
      {error && <p className="text-red-600">Không tải được dữ liệu.</p>}
      {!isLoading && !error && (
        <div className="grid lg:grid-cols-3 gap-8 mt-4">
          <div className="lg:col-span-2"><ArticleList items={items} /></div>
          <SidebarLatest items={items} />
        </div>
      )}
    </main>
    <Footer />
  </>)
}
