export const metadata = { title: 'অ্যাডমিন — সাকিব আরাফাত', robots: { index: false } }

export default function StudioRootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="bn">
      <body style={{ margin: 0 }}>{children}</body>
    </html>
  )
}
