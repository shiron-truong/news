export default function Footer() {
  return (
    <footer className="border-t mt-10">
      <div className="container-balance py-6 text-sm text-gray-600 flex justify-between">
        <span>© {new Date().getFullYear()} Balance</span>
        <span>UTC+7 · Tiếng Việt</span>
      </div>
    </footer>
  )
}
