import type { Metadata } from 'next'
import Link from 'next/link'
import { notFound } from 'next/navigation'
import { getDict, getVenture, site } from '@/lib/content'
import { href, num, langs, type Lang } from '@/lib/i18n'
import Prose from '@/components/Prose'

export const dynamicParams = false

export function generateStaticParams() {
  return langs.flatMap((lang) => site.ventures.map((v) => ({ lang, slug: v.slug })))
}

export async function generateMetadata({ params }: { params: Promise<{ lang: Lang; slug: string }> }): Promise<Metadata> {
  const { lang, slug } = await params
  const v = getVenture(lang, slug)
  return v ? { title: v.name, description: v.summary } : {}
}

export default async function Venture({ params }: { params: Promise<{ lang: Lang; slug: string }> }) {
  const { lang, slug } = await params
  const v = getVenture(lang, slug)
  if (!v) notFound()
  const { ui } = getDict(lang)
  return (
    <>
      <header className="page-head"><div className="wrap">
        <Link href={href(lang, '/ventures')} className="back label">← {ui.allVentures}</Link>
        <h1>{v.name}</h1>
        <p>{v.tagline}</p>
        <div className="facts">
          {v.role ? <div><small>{ui.role}</small>{v.role}</div> : null}
          {v.since ? <div><small>{ui.since}</small>{num(v.since, lang)}</div> : null}
          {v.url ? <div><small>{ui.visit}</small><a href={v.url} target="_blank" rel="noopener noreferrer">{v.url.replace(/^https?:\/\/(www\.)?/, '').replace(/\/$/, '')} ↗</a></div> : null}
        </div>
      </div></header>
      <section className="section" style={{ paddingTop: 10 }}><div className="wrap">
        {v.cover ? <div className="article-cover" style={{ backgroundImage: `url(${v.cover})` }} /> : null}
        <div className="narrow"><Prose value={v.body} /></div>
      </div></section>
    </>
  )
}
