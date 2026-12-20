import Link from 'next/link'
import { getDict } from '@/lib/content'

export default function NotFound() {
  const bn = getDict('bn')
  const en = getDict('en')
  return (
    <header className="page-head" style={{ padding: '140px 0' }}><div className="wrap">
      <div className="label">404</div>
      <h1 style={{ marginTop: 14 }}>{bn.ui.notFound} · {en.ui.notFound}</h1>
      <p style={{ marginBottom: 30 }}>{bn.pages.notFound.text}</p>
      <Link href="/" className="btn">{bn.ui.goHome}</Link>
    </div></header>
  )
}
