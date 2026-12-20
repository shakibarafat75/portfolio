import type { Metadata } from 'next'
import Link from 'next/link'
import { notFound } from 'next/navigation'
import { getVenture, getVentures, img } from '@/lib/content'
import { href, pick, num, t, langs, type Lang } from '@/lib/i18n'
import Prose from '@/components/Prose'

export const dynamicParams = true

export async function generateStaticParams() {
  const v = await getVentures()
  return langs.flatMap((lang) => v.map((x: any) => ({ lang, slug: x.slug })))
}

export async function generateMetadata({ params }: { params: Promise<{ lang: Lang; slug: string }> }): Promise<Metadata> {
  const { lang, slug } = await params
  const v = await getVenture(slug)
  return v ? { title: v.name, description: pick(v, 'summary', lang) } : {}
}

export default async function Venture({ params }: { params: Promise<{ lang: Lang; slug: string }> }) {
  const { lang, slug } = await params
  const v = await getVenture(slug)
  if (!v) notFound()
  const cover = img(v.cover, 2000, 860)
  return (
    <>
      <header className="page-head"><div className="wrap">
        <Link href={href(lang, '/ventures')} className="back label">← {t.allVentures[lang]}</Link>
        <h1>{v.name}</h1>
        <p>{pick(v, 'tagline', lang)}</p>
        <div className="facts">
          {v.role ? <div><small>{t.role[lang]}</small>{v.role}</div> : null}
          {v.since ? <div><small>{t.since[lang]}</small>{num(v.since, lang)}</div> : null}
          {v.url ? <div><small>{t.visit[lang]}</small><a href={v.url} target="_blank" rel="noopener noreferrer">{v.url.replace(/^https?:\/\/(www\.)?/, '').replace(/\/$/, '')} ↗</a></div> : null}
        </div>
      </div></header>
      <section className="section" style={{ paddingTop: 10 }}><div className="wrap">
        {cover ? <div className="article-cover" style={{ backgroundImage: `url(${cover})` }} /> : null}
        <div className="narrow"><Prose value={pick<any[]>(v, 'body', lang)} /></div>
      </div></section>
    </>
  )
}
