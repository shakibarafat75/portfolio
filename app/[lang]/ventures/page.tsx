import type { Metadata } from 'next'
import { getVentures } from '@/lib/content'
import { t, type Lang } from '@/lib/i18n'
import { VentureGrid } from '@/components/Blocks'

export async function generateMetadata({ params }: { params: Promise<{ lang: Lang }> }): Promise<Metadata> {
  const { lang } = await params
  return { title: t.nav.ventures[lang] }
}

export default async function Ventures({ params }: { params: Promise<{ lang: Lang }> }) {
  const { lang } = await params
  const items = await getVentures()
  return (
    <>
      <header className="page-head"><div className="wrap">
        <h1>{t.nav.ventures[lang]}</h1>
        <p>{lang === 'bn' ? 'প্রতিটা উদ্যোগের পেছনে একটা গল্প আছে, একটা দল আছে, আর অনেক না-ঘুমানো রাত।' : 'Behind every venture is a story, a team, and a lot of sleepless nights.'}</p>
      </div></header>
      <section className="section" style={{ paddingTop: 0 }}><div className="wrap">
        {items.length ? <VentureGrid items={items} lang={lang} /> : <div className="empty">{t.empty[lang]}</div>}
      </div></section>
    </>
  )
}
