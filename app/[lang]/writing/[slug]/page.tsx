import type { Metadata } from 'next'
import Link from 'next/link'
import { notFound } from 'next/navigation'
import { getPost, getPosts, img } from '@/lib/content'
import { href, pick, fmtDate, num, t, langs, type Lang } from '@/lib/i18n'
import Prose from '@/components/Prose'

export const dynamicParams = true

export async function generateStaticParams() {
  const p = await getPosts()
  return langs.flatMap((lang) => p.map((x: any) => ({ lang, slug: x.slug })))
}

export async function generateMetadata({ params }: { params: Promise<{ lang: Lang; slug: string }> }): Promise<Metadata> {
  const { lang, slug } = await params
  const p = await getPost(slug)
  if (!p) return {}
  const og = img(p.cover, 1200, 630)
  return { title: pick(p, 'title', lang), description: pick(p, 'excerpt', lang), openGraph: { type: 'article', ...(og ? { images: [og] } : {}) } }
}

function words(blocks: any[]) {
  return (blocks || []).map((b) => (b.children || []).map((c: any) => c.text).join(' ')).join(' ').split(/\s+/).filter(Boolean).length
}

export default async function Post({ params }: { params: Promise<{ lang: Lang; slug: string }> }) {
  const { lang, slug } = await params
  const p = await getPost(slug)
  if (!p) notFound()
  const body = pick<any[]>(p, 'body', lang)
  const mins = Math.max(1, Math.ceil(words(body) / 200))
  const cover = img(p.cover, 2200, 940)
  const url = `https://shakib.info.bd${href(lang, `/writing/${slug}`)}`
  return (
    <article>
      <header className="page-head"><div className="wrap narrow">
        <Link href={href(lang, '/writing')} className="back label">← {t.allWriting[lang]}</Link>
        <div className="label">{[p.category ? t.categories[p.category]?.[lang] : '', fmtDate(p.date, lang), `${num(mins, lang)} ${t.minRead[lang]}`].filter(Boolean).join(' · ')}</div>
        <h1 style={{ marginTop: 16 }}>{pick(p, 'title', lang)}</h1>
        {pick(p, 'excerpt', lang) ? <p>{pick(p, 'excerpt', lang)}</p> : null}
      </div></header>
      <div className="wrap" style={{ paddingBottom: 110 }}>
        {cover ? <div className="article-cover" style={{ backgroundImage: `url(${cover})` }} /> : null}
        <div className="narrow">
          <Prose value={body} />
          <div className="share">
            <span className="label">{t.share[lang]}</span>
            <a href={`https://www.facebook.com/sharer/sharer.php?u=${encodeURIComponent(url)}`} target="_blank" rel="noopener noreferrer">Facebook</a>
            <a href={`https://www.linkedin.com/sharing/share-offsite/?url=${encodeURIComponent(url)}`} target="_blank" rel="noopener noreferrer">LinkedIn</a>
            <a href={`https://twitter.com/intent/tweet?url=${encodeURIComponent(url)}`} target="_blank" rel="noopener noreferrer">X</a>
          </div>
        </div>
      </div>
    </article>
  )
}
