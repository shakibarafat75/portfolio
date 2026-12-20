import Link from 'next/link'
import { href, pick, num, fmtDate, t, type Lang } from '@/lib/i18n'
import { img, youtubeId } from '@/lib/content'
import type { MediaCard } from './MediaGrid'

export function VentureGrid({ items, lang }: { items: any[]; lang: Lang }) {
  return (
    <div className="ventures">
      {items.map((v, i) => (
        <Link key={v._id || v.slug} href={href(lang, `/ventures/${v.slug}`)} className="venture">
          <div className="n">{num(String(i + 1).padStart(2, '0'), lang)}{v.since ? ` · ${t.since[lang]} ${num(v.since, lang)}` : ''}</div>
          {v.logo ? <img className="logo-img" src={img(v.logo, 300)} alt="" /> : null}
          <h3>{v.name}</h3>
          <div className="tl">{pick(v, 'tagline', lang)}</div>
          <p>{pick(v, 'summary', lang)}</p>
          <div className="go">{t.readMore[lang]} →</div>
        </Link>
      ))}
    </div>
  )
}

export function Timeline({ items, lang }: { items: any[]; lang: Lang }) {
  return (
    <>
      <div className="legend">
        <span><i className="f" />{lang === 'bn' ? 'সাফল্য' : 'Win'}</span>
        <span><i />{lang === 'bn' ? 'শিক্ষা ও জীবন' : 'Lesson & life'}</span>
      </div>
      <div className="timeline">
        {items.map((m) => (
          <div key={m._id} className={`step ${m.kind || ''}`}>
            <div className="year">{num(m.year, lang)}</div>
            <h3>{pick(m, 'title', lang)}</h3>
            <p>{pick(m, 'text', lang)}</p>
          </div>
        ))}
      </div>
    </>
  )
}

export function PostRows({ items, lang }: { items: any[]; lang: Lang }) {
  return (
    <div className="rows">
      {items.map((p) => (
        <Link key={p._id} href={href(lang, `/writing/${p.slug}`)} className="row">
          <div className="d">{fmtDate(p.date, lang)}</div>
          <div><h3>{pick(p, 'title', lang)}</h3><p>{pick(p, 'excerpt', lang)}</p></div>
          <div className="c label">{p.category ? t.categories[p.category]?.[lang] : ''}</div>
        </Link>
      ))}
    </div>
  )
}

export function toMediaCards(items: any[], lang: Lang): MediaCard[] {
  return items.map((m) => {
    const yt = youtubeId(m.url)
    return {
      key: m._id,
      title: pick(m, 'title', lang),
      type: t.mediaTypes[m.type || 'video']?.[lang] || '',
      source: m.source,
      date: fmtDate(m.date, lang),
      url: m.url,
      yt,
      thumb: m.thumbnail ? img(m.thumbnail, 900) : yt ? `https://i.ytimg.com/vi/${yt}/hqdefault.jpg` : '',
    }
  })
}
