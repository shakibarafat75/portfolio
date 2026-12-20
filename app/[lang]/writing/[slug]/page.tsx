import type { Metadata } from 'next'
import Link from 'next/link'
import { notFound } from 'next/navigation'
import { getDict, getPost, site } from '@/lib/content'
import { href, fmtDate, num, langs, type Lang } from '@/lib/i18n'
import Prose from '@/components/Prose'

export const dynamicParams = false

export function generateStaticParams() {
  return langs.flatMap((lang) => site.posts.map((p) => ({ lang, slug: p.slug })))
}

export async function generateMetadata({ params }: { params: Promise<{ lang: Lang; slug: string }> }): Promise<Metadata> {
  const { lang, slug } = await params
  const p = getPost(lang, slug)
  if (!p) return {}
  return { title: p.title, description: p.excerpt, openGraph: { type: 'article', ...(p.cover ? { images: [p.cover] } : {}) } }
}

export default async function Post({ params }: { params: Promise<{ lang: Lang; slug: string }> }) {
  const { lang, slug } = await params
  const p = getPost(lang, slug)
  if (!p) notFound()
  const { ui } = getDict(lang)
  const cats = ui.categories as Record<string, string>
  const words = p.body.join(' ').split(/\s+/).filter(Boolean).length
  const mins = Math.max(1, Math.ceil(words / 200))
  const url = `${site.url}${href(lang, `/writing/${slug}`)}`
  return (
    <article>
      <header className="page-head"><div className="wrap narrow">
        <Link href={href(lang, '/writing')} className="back label">← {ui.allWriting}</Link>
        <div className="label">{[p.category ? cats[p.category] : '', fmtDate(p.date, lang), `${num(mins, lang)} ${ui.minRead}`].filter(Boolean).join(' · ')}</div>
        <h1 style={{ marginTop: 16 }}>{p.title}</h1>
        {p.excerpt ? <p>{p.excerpt}</p> : null}
      </div></header>
      <div className="wrap" style={{ paddingBottom: 110 }}>
        {p.cover ? <div className="article-cover" style={{ backgroundImage: `url(${p.cover})` }} /> : null}
        <div className="narrow">
          <Prose value={p.body} />
          <div className="share">
            <span className="label">{ui.share}</span>
            <a href={`https://www.facebook.com/sharer/sharer.php?u=${encodeURIComponent(url)}`} target="_blank" rel="noopener noreferrer">Facebook</a>
            <a href={`https://www.linkedin.com/sharing/share-offsite/?url=${encodeURIComponent(url)}`} target="_blank" rel="noopener noreferrer">LinkedIn</a>
            <a href={`https://twitter.com/intent/tweet?url=${encodeURIComponent(url)}`} target="_blank" rel="noopener noreferrer">X</a>
          </div>
        </div>
      </div>
    </article>
  )
}
