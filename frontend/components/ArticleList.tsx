import ArticleCard from './ArticleCard'
export default function ArticleList({ items = [] }: { items: any[] }) {
  return <section className="divide-y">{items.map(a => <ArticleCard key={a.id} {...a} />)}</section>
}
