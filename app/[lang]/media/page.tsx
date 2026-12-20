import type { Metadata } from 'next'
import { getMedia } from '@/lib/content'
import { t, type Lang } from '@/lib/i18n'
import MediaGrid from '@/components/MediaGrid'
import { toMediaCards } from '@/components/Blocks'

export async function generateMetadata({ params }: { params: Promise<{ lang: Lang }> }): Promise<Metadata> {
  const { lang } = await params
  return { title: t.nav.media[lang] }
}

export default async function Media({ params }: { params: Promise<{ lang: Lang }> }) {
  const { lang } = await params
  const items = await getMedia()
  return (
    <>
      <header className="page-head"><div className="wrap">
        <h1>{t.nav.media[lang]}</h1>
        <p>{lang === 'bn' ? 'ভিডিও, খবর, সাক্ষাৎকার আর বক্তৃতা।' : 'Videos, press, interviews and talks.'}</p>
      </div></header>
      <section className="section" style={{ paddingTop: 0 }}><div className="wrap">
        {items.length ? <MediaGrid items={toMediaCards(items, lang)} /> : <div className="empty">{t.empty[lang]}</div>}
      </div></section>
    </>
  )
}
