import { useState } from 'react'
import { useRouter } from 'next/router'
export default function SearchBar() {
  const [q, setQ] = useState('')
  const router = useRouter()
  const handleSubmit = (e: any) => { e.preventDefault(); if (q.trim()) router.push(`/search?q=${encodeURIComponent(q)}`) }
  return (
    <form onSubmit={handleSubmit} className="flex items-center gap-2">
      <input type="text" placeholder="Tìm kiếm..." value={q} onChange={e => setQ(e.target.value)} className="border rounded-md px-2 py-1 text-sm w-48" />
      <button type="submit" className="bg-brand text-white px-3 py-1 rounded-md text-sm">Tìm</button>
    </form>
  )
}
