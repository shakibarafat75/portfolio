import Link from 'next/link'

export default function NotFound() {
  return (
    <header className="page-head" style={{ padding: '140px 0' }}><div className="wrap">
      <div className="label">404</div>
      <h1 style={{ marginTop: 14 }}>পাতাটি পাওয়া যায়নি · Page not found</h1>
      <p style={{ marginBottom: 30 }}>হয়তো ঠিকানাটা বদলে গেছে।</p>
      <Link href="/" className="btn">হোমে ফিরে যান</Link>
    </div></header>
  )
}
