import Link from 'next/link'
import { href, num, type Lang } from '@/lib/i18n'
import { getDict, site } from '@/lib/content'
import { Socials } from './Icons'

export default function Footer({ lang }: { lang: Lang }) {
  const { ui, profile } = getDict(lang)
  const keys = ['about', 'ventures', 'writing', 'media', 'gallery', 'contact'] as const
  return (
    <footer className="footer">
      <div className="wrap">
        <div className="logo">{profile.name}</div>
        <div className="label">{profile.kicker}</div>
        <nav>{keys.map((k) => <Link key={k} href={href(lang, `/${k}`)}>{ui.nav[k]}</Link>)}</nav>
        <Socials socials={site.socials} />
        <a href="#top" className="top label">↑ {ui.backToTop}</a>
        <div className="copy">© {num(new Date().getFullYear(), lang)} {profile.name} · shakib.info.bd</div>
      </div>
    </footer>
  )
}
