import type { Metadata } from 'next'
import Link from 'next/link'
import { getDict, getPosts } from '@/lib/content'
import { href, type Lang } from '@/lib/i18n'
import { PostRows } from '@/components/Blocks'

export async function generateMetadata({ params }: { params: Promise<{ lang: Lang }> }): Promise<Metadata> {
  const { lang } = await params
  return { title: getDict(lang).ui.nav.writing }
}

export default async function Writing({ params, searchParams }: { params: Promise<{ lang: Lang }>; searchParams: Promise<{ cat?: string }> }) {
  const { lang } = await params
  const { cat } = await searchParams
  const { ui, pages } = getDict(lang)
  const cats = ui.categories as Record<string, string>
  const all = getPosts(lang)
  const used = Array.from(new Set(all.map((p) => p.category).filter(Boolean)))
  const items = cat ? all.filter((p) => p.category === cat) : all
  return (
    <>
      <header className="page-head"><div className="wrap">
        <h1>{ui.nav.writing}</h1>
        <p>{pages.writing.lead}</p>
      </div></header>
      <section className="section" style={{ paddingTop: 0 }}><div className="wrap">
        {used.length > 1 ? (
          <div className="chips">
            <Link href={href(lang, '/writing')} className={`chip${!cat ? ' on' : ''}`}>{cats.all}</Link>
            {used.map((c) => <Link key={c} href={`${href(lang, '/writing')}?cat=${c}`} className={`chip${cat === c ? ' on' : ''}`}>{cats[c] || c}</Link>)}
          </div>
        ) : null}
        {items.length ? <PostRows items={items} lang={lang} /> : <div className="empty">{ui.empty}</div>}
      </div></section>
    </>
  )
}
