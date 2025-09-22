import { NextApiRequest, NextApiResponse } from 'next'
export default function handler(req: NextApiRequest, res: NextApiResponse) {
  res.setHeader('Cache-Control', 's-maxage=300, stale-while-revalidate')
  res.status(200).json({
    items: [
      { symbol: 'VNINDEX', name: 'VN-Index', value: '1,234.56', change: '+12.34 (+1.01%)' },
      { symbol: 'HNX', name: 'HNX-Index', value: '234.56', change: '-1.23 (-0.52%)' },
      { symbol: 'USDVND', name: 'USD/VND', value: '24,800', change: '' },
      { symbol: 'GOLD', name: 'Vàng SJC', value: '75.6 tr', change: '' }
    ]
  })
}
