import Head from 'next/head'
import Link from 'next/link'
import Header from '../../components/Header'
import Footer from '../../components/Footer'
import RelatedArticles from '../../components/RelatedArticles'
import { API_URL } from '../../utils/api'

export default function Article({ article }: any) {
  if (!article) return <div className="container-balance">Không tìm thấy bài viết</div>
  const title = article.headline || article.title
  const desc = article.abstract || article.summary || ''
  return (<>
    <Head>
      <title>{title} — Balance</title>
      <meta name="description" content={desc} />
      <meta property="og:title" content={title} />
      <meta property="og:description" content={desc} />
    </Head>
    <Header />
    <main className="container-balance mt-6">
      <nav className="mb-4 text-sm text-gray-500"><Link href="/" className="hover:underline">← Trang chủ</Link></nav>
      <h1 className="text-3xl font-bold">{title}</h1>
      <p className="text-gray-600 mt-2">{desc}</p>
      <article className="prose-balance mt-6" dangerouslySetInnerHTML={{ __html: article.body_html || article.body || '' }} />
      <RelatedArticles category={article.section || 'tin-moi'} currentId={article._id || article.guid} />
    </main>
    <Footer />
  </>)
}
export async function getServerSideProps(ctx: any) {
  const slug = ctx.params?.slug as string
  const res = await fetch(`${API_URL}/content/${slug}`)
  let article = null
  if (res.ok) article = await res.json()
  return { props: { article } }
}
