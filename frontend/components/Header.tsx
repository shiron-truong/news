import Link from 'next/link'
import SearchBar from './SearchBar'

const categories = [
  { key: 'chung-khoan', name: 'Chứng khoán' },
  { key: 'doanh-nghiep', name: 'Doanh nghiệp' },
  { key: 'kinh-te-vi-mo', name: 'Kinh tế vĩ mô' },
  { key: 'tai-chinh-ca-nhan', name: 'Tài chính cá nhân' },
]

export default function Header() {
  return (
    <header className="border-b bg-white/70 backdrop-blur sticky top-0 z-40">
      <div className="container-balance">
        <div className="flex items-center justify-between py-3">
          <Link href="/" className="text-2xl font-bold text-brand">Balance</Link>
          <div className="flex items-center gap-4">
            <nav className="flex items-center gap-1">
              {categories.map(c => (
                <Link key={c.key} href={`/${c.key}`} className="nav-link">{c.name}</Link>
              ))}
            </nav>
            <SearchBar />
          </div>
        </div>
      </div>
    </header>
  )
}
