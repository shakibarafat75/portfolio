import Link from 'next/link'
import { href, num, fmtDate, type Lang } from '@/lib/i18n'
import { getDict, youtubeId, type CareerItem, type Venture, type Milestone, type Post, type MediaItem } from '@/lib/content'
import type { MediaCard } from './MediaGrid'

export function VentureGrid({ items, lang }: { items: Venture[]; lang: Lang }) {
  const ui = getDict(lang).ui
  return (
    <div className="ventures">
      {items.map((v, i) => (
        <Link key={v.slug} href={href(lang, `/ventures/${v.slug}`)} className="venture">
          <div className="n">{num(String(i + 1).padStart(2, '0'), lang)}{v.since ? ` · ${ui.since} ${num(v.since, lang)}` : ''}</div>
          {v.logo ? <img className="logo-img" src={v.logo} alt="" /> : null}
          <h3>{v.name}</h3>
          <div className="tl">{v.tagline}</div>
          <p>{v.summary}</p>
          <div className="go">{ui.readMore} →</div>
        </Link>
      ))}
    </div>
  )
}

/** a link that opens in a new tab, or plain text when there is no link */
function LinkIf({ url, className, children }: { url?: string; className?: string; children: React.ReactNode }) {
  return url
    ? <a className={className} href={url} target="_blank" rel="noopener noreferrer">{children}</a>
    : <span className={className}>{children}</span>
}

const domain = (url: string) => url.replace(/^https?:\/\/(www\.)?/, '').replace(/\/.*$/, '')

export function CareerList({ items, lang }: { items: CareerItem[]; lang: Lang }) {
  const ui = getDict(lang).ui
  const period = (c: CareerItem) => (c.from ? `${num(c.from, lang)} — ${c.to ? num(c.to, lang) : ui.present}` : '')
  return (
    <div className="rows career">
      {items.map((c) => (
        <div key={c.id} className="row">
          <div className="d">{period(c)}</div>
          <div>
            <div className="co">
              {c.logo ? <LinkIf url={c.url} className="co-logo"><img src={c.logo} alt={c.company} loading="lazy" /></LinkIf> : null}
              <div>
                <h3><LinkIf url={c.url}>{c.company}</LinkIf></h3>
                {c.url ? <a className="site" href={c.url} target="_blank" rel="noopener noreferrer">{domain(c.url)} ↗</a> : null}
              </div>
            </div>
            {c.brands.length ? (
              <div className="brands">
                {c.brands.map((br, i) => (
                  <LinkIf key={i} url={br.url} className="brand">
                    {br.logo ? <img src={br.logo} alt={br.name} loading="lazy" /> : null}
                    {br.name ? <span>{br.name}</span> : null}
                  </LinkIf>
                ))}
              </div>
            ) : null}
            {c.stories.length ? (
              <div className="stories">
                {c.stories.map((st, i) => (
                  <div key={i} className="story">
                    {st.image ? <div className="frame"><img src={st.image} alt={st.title} loading="lazy" /></div> : null}
                    {st.title ? <h4>{st.title}</h4> : null}
                    {st.text ? <p>{st.text}</p> : null}
                  </div>
                ))}
              </div>
            ) : null}
            {c.achievements.length ? (
              <div className="achievements">
                <div className="label">{ui.achievements}</div>
                <ul>{c.achievements.map((a) => <li key={a}>{a}</li>)}</ul>
              </div>
            ) : null}
          </div>
        </div>
      ))}
    </div>
  )
}

export function Timeline({ items, lang }: { items: Milestone[]; lang: Lang }) {
  const ui = getDict(lang).ui
  return (
    <>
      <div className="legend">
        <span><i className="f" />{ui.win}</span>
        <span><i />{ui.lesson}</span>
      </div>
      <div className="timeline">
        {items.map((m, i) => (
          <div key={i} className={`step ${m.kind || ''}`}>
            <div className="year">{num(m.year, lang)}</div>
            <h3>{m.title}</h3>
            <p>{m.text}</p>
          </div>
        ))}
      </div>
    </>
  )
}

export function PostRows({ items, lang }: { items: Post[]; lang: Lang }) {
  const ui = getDict(lang).ui
  const cats = ui.categories as Record<string, string>
  return (
    <div className="rows">
      {items.map((p) => (
        <Link key={p.slug} href={href(lang, `/writing/${p.slug}`)} className="row">
          <div className="d">{fmtDate(p.date, lang)}</div>
          <div><h3>{p.title}</h3><p>{p.excerpt}</p></div>
          <div className="c label">{p.category ? cats[p.category] : ''}</div>
        </Link>
      ))}
    </div>
  )
}

export function toMediaCards(items: MediaItem[], lang: Lang): MediaCard[] {
  const types = getDict(lang).ui.mediaTypes as Record<string, string>
  return items.map((m, i) => {
    const yt = youtubeId(m.url)
    return {
      key: String(i),
      title: m.title,
      type: types[m.type || 'video'] || '',
      source: m.source,
      date: fmtDate(m.date, lang),
      url: m.url,
      yt,
      thumb: m.thumbnail || (yt ? `https://i.ytimg.com/vi/${yt}/hqdefault.jpg` : ''),
    }
  })
}
