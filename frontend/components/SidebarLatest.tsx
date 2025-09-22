import Link from 'next/link'
import FinancialWidget from './FinancialWidget'
export default function SidebarLatest({ items = [] as any[] }) {
  return (
    <aside className="space-y-3">
      <h3 className="font-semibold text-gray-900">Tin mới nhất</h3>
      <ul className="space-y-2">
        {items.slice(0,8).map((a: any) => (
          <li key={a.id} className="text-sm">
            <Link href={`/bai-viet/${a.slug || a.id}`} className="hover:underline">{a.title}</Link>
          </li>
        ))}
      </ul>
      <div className="mt-6 rounded-lg bg-gray-50 border p-4 text-xs text-gray-500">Vùng quảng cáo (300x250)</div>
      <FinancialWidget />
    </aside>
  )
}
