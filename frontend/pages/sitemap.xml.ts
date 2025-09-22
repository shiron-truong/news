import { NextApiRequest, NextApiResponse } from 'next'
const API_URL = process.env.NEXT_PUBLIC_API_URL || 'http://localhost:5000/api'
export default async function handler(req: NextApiRequest, res: NextApiResponse) {
  try {
    const r = await fetch(`${API_URL}/content?source=published&page_size=100`)
    const data = await r.json()
    const items = data?.items || []
    const urls = items.map((it: any) => {
      const slug = it.slug || it._id || it.guid
      const lastmod = it.firstpublished || it.updated || new Date().toISOString()
      return `<url><loc>https://balance.vn/bai-viet/${slug}</loc><lastmod>${lastmod}</lastmod></url>`
    }).join('\n')
    const xml = `<?xml version="1.0" encoding="UTF-8"?>
<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">
  <url><loc>https://balance.vn/</loc></url>
  ${urls}
</urlset>`
    res.setHeader('Content-Type', 'application/xml')
    res.setHeader('Cache-Control', 's-maxage=3600, stale-while-revalidate')
    res.status(200).send(xml)
  } catch (e) {
    res.status(500).send('Error generating sitemap')
  }
}
