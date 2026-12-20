'use client'
import Link from 'next/link'
import { usePathname } from 'next/navigation'
import { useState, useEffect } from 'react'
import { href, t, type Lang } from '@/lib/i18n'
import { Icon, Socials } from './Icons'

export default function Header({ lang, name, socials }: { lang: Lang; name: string; socials?: Record<string, string> }) {
  const path = usePathname() || '/'
  const [open, setOpen] = useState(false)
  useEffect(() => setOpen(false), [path])

  const left = [['/', t.nav.home], ['/about', t.nav.about], ['/ventures', t.nav.ventures]] as const
  const right = [['/writing', t.nav.writing], ['/media', t.nav.media], ['/gallery', t.nav.gallery], ['/contact', t.nav.contact]] as const
  const clean = path.replace(/^\/en(?=\/|$)/, '') || '/'
  const isOn = (p: string) => (p === '/' ? clean === '/' : clean.startsWith(p))
  const link = ([p, label]: readonly [string, { bn: string; en: string }]) => (
    <Link key={p} href={href(lang, p)} aria-current={isOn(p) ? 'page' : undefined}>{label[lang]}</Link>
  )
  const langSwitch = (
    <div className="lang">
      <Link href={clean} className={lang === 'bn' ? 'on' : ''} hrefLang="bn">বাং</Link>
      <Link href={href('en', clean)} className={lang === 'en' ? 'on' : ''} hrefLang="en">EN</Link>
    </div>
  )

  return (
    <header className="header">
      <div className="wrap">
        <div className="bar">
          <nav aria-label="primary">{left.map(link)}</nav>
          <Link href={href(lang, '/')} className="logo">{name}</Link>
          <nav className="right" aria-label="secondary">{right.map(link)}</nav>
          <button className="menu-btn" aria-label="Menu" aria-expanded={open} onClick={() => setOpen(!open)}>
            <Icon name={open ? 'close' : 'menu'} />
          </button>
        </div>
        <div className="subbar">{langSwitch}<Socials socials={socials} /></div>
      </div>
      <div className={`mobile-nav${open ? ' open' : ''}`}>
        {[...left, ...right].map(link)}
        {langSwitch}
        <Socials socials={socials} />
      </div>
    </header>
  )
}
