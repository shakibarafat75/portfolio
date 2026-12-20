import type { Metadata } from 'next'
import Link from 'next/link'
import { getPosts } from '@/lib/content'
import { href, t, type Lang } from '@/lib/i18n'
import { PostRows } from '@/components/Blocks'

export async function generateMetadata({ params }: { params: Promise<{ lang: Lang }> }): Promise<Metadata> {
  const { lang } = await params
  return { title: t.nav.writing[lang] }
}

export default async function Writing({ params, searchParams }: { params: Promise<{ lang: Lang }>; searchParams: Promise<{ cat?: string }> }) {
  const { lang } = await params
  const { cat } = await searchParams
  const all = await getPosts()
  const used = Array.from(new Set(all.map((p: any) => p.category).filter(Boolean))) as string[]
  const items = cat ? all.filter((p: any) => p.category === cat) : all
  return (
    <>
      <header className="page-head"><div className="wrap">
        <h1>{t.nav.writing[lang]}</h1>
        <p>{lang === 'bn' ? 'জীবনের মুহূর্ত, ভাবনা, শেখা আর ভুলের গল্প।' : 'Moments, thoughts, lessons and mistakes, written down.'}</p>
      </div></header>
      <section className="section" style={{ paddingTop: 0 }}><div className="wrap">
        {used.length > 1 ? (
          <div className="chips">
            <Link href={href(lang, '/writing')} className={`chip${!cat ? ' on' : ''}`}>{t.categories.all[lang]}</Link>
            {used.map((c) => <Link key={c} href={`${href(lang, '/writing')}?cat=${c}`} className={`chip${cat === c ? ' on' : ''}`}>{t.categories[c]?.[lang] || c}</Link>)}
          </div>
        ) : null}
        {items.length ? <PostRows items={items} lang={lang} /> : <div className="empty">{t.empty[lang]}</div>}
      </div></section>
    </>
  )
}
