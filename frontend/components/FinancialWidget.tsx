import useSWR from 'swr'
const fetcher = (url: string) => fetch(url).then(r => r.json())
export default function FinancialWidget() {
  const { data, error, isLoading } = useSWR('/api/finance', fetcher, { refreshInterval: 300000 })
  if (isLoading) return <div className="text-sm">Đang tải dữ liệu...</div>
  if (error) return <div className="text-sm text-red-600">Lỗi tải dữ liệu</div>
  const items = data?.items || []
  return (
    <div className="mt-6 rounded-lg border bg-white shadow-sm p-4">
      <h3 className="font-semibold mb-3">Chỉ số tài chính</h3>
      <table className="w-full text-sm"><tbody>
        {items.map((row: any) => (
          <tr key={row.symbol} className="border-t">
            <td className="py-1 font-medium">{row.name}</td>
            <td className="py-1 text-right">{row.value}</td>
            <td className="py-1 text-right">
              {row.change ? (
                <span className={row.change.startsWith('+') ? 'text-green-600' : (row.change.startsWith('-') ? 'text-red-600' : 'text-gray-500')}>{row.change}</span>
              ) : '-'}
            </td>
          </tr>
        ))}
      </tbody></table>
    </div>
  )
}
