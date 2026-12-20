import type { Metadata } from 'next'
import { getDict, getMedia } from '@/lib/content'
import type { Lang } from '@/lib/i18n'
import MediaGrid from '@/components/MediaGrid'
import { toMediaCards } from '@/components/Blocks'

export async function generateMetadata({ params }: { params: Promise<{ lang: Lang }> }): Promise<Metadata> {
  const { lang } = await params
  return { title: getDict(lang).ui.nav.media }
}

export default async function Media({ params }: { params: Promise<{ lang: Lang }> }) {
  const { lang } = await params
  const { ui, pages } = getDict(lang)
  const items = getMedia(lang)
  return (
    <>
      <header className="page-head"><div className="wrap">
        <h1>{ui.nav.media}</h1>
        <p>{pages.media.lead}</p>
      </div></header>
      <section className="section" style={{ paddingTop: 0 }}><div className="wrap">
        {items.length ? <MediaGrid items={toMediaCards(items, lang)} /> : <div className="empty">{ui.empty}</div>}
      </div></section>
    </>
  )
}
