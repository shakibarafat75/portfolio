import type { Metadata } from 'next'
import { getDict, getVentures } from '@/lib/content'
import type { Lang } from '@/lib/i18n'
import { VentureGrid } from '@/components/Blocks'

export async function generateMetadata({ params }: { params: Promise<{ lang: Lang }> }): Promise<Metadata> {
  const { lang } = await params
  return { title: getDict(lang).ui.nav.ventures }
}

export default async function Ventures({ params }: { params: Promise<{ lang: Lang }> }) {
  const { lang } = await params
  const { ui, pages } = getDict(lang)
  const items = getVentures(lang)
  return (
    <>
      <header className="page-head"><div className="wrap">
        <h1>{ui.nav.ventures}</h1>
        <p>{pages.ventures.lead}</p>
      </div></header>
      <section className="section" style={{ paddingTop: 0 }}><div className="wrap">
        {items.length ? <VentureGrid items={items} lang={lang} /> : <div className="empty">{ui.empty}</div>}
      </div></section>
    </>
  )
}
