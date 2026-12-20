import Link from 'next/link'
import { href, pick, t, num, type Lang } from '@/lib/i18n'
import { Socials } from './Icons'

export default function Footer({ lang, s }: { lang: Lang; s: any }) {
  const items = ['/about', '/ventures', '/writing', '/media', '/gallery', '/contact'] as const
  const keys = ['about', 'ventures', 'writing', 'media', 'gallery', 'contact'] as const
  return (
    <footer className="footer">
      <div className="wrap">
        <div className="logo">{pick(s, 'name', lang)}</div>
        <div className="label">{pick(s, 'kicker', lang)}</div>
        <nav>{items.map((p, i) => <Link key={p} href={href(lang, p)}>{t.nav[keys[i]][lang]}</Link>)}</nav>
        <Socials socials={s.socials} />
        <a href="#top" className="top label">↑ {t.backToTop[lang]}</a>
        <div className="copy">© {num(new Date().getFullYear(), lang)} {pick(s, 'name', lang)} · shakib.info.bd</div>
      </div>
    </footer>
  )
}
