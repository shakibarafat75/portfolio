import type { Metadata } from 'next'
import { notFound } from 'next/navigation'
import '../globals.css'
import Header from '@/components/Header'
import Footer from '@/components/Footer'
import { getDict, site } from '@/lib/content'
import { isLang, langs, type Lang } from '@/lib/i18n'

export const dynamicParams = false
export function generateStaticParams() {
  return langs.map((lang) => ({ lang }))
}

export async function generateMetadata({ params }: { params: Promise<{ lang: string }> }): Promise<Metadata> {
  const { lang } = await params
  const l = (isLang(lang) ? lang : 'bn') as Lang
  const { profile } = getDict(l)
  const og = site.images.hero
  return {
    metadataBase: new URL(site.url),
    title: { default: `${profile.name} — ${profile.kicker}`, template: `%s — ${profile.name}` },
    description: profile.tagline,
    alternates: { canonical: l === 'en' ? '/en' : '/', languages: { bn: '/', en: '/en' } },
    openGraph: { title: profile.name, description: profile.tagline, url: l === 'en' ? '/en' : '/', siteName: profile.name, locale: l === 'en' ? 'en_US' : 'bn_BD', type: 'website', ...(og ? { images: [og] } : {}) },
  }
}

export default async function LangLayout({ children, params }: { children: React.ReactNode; params: Promise<{ lang: string }> }) {
  const { lang } = await params
  if (!isLang(lang)) notFound()
  const { profile, ui } = getDict(lang)
  return (
    <html lang={lang}>
      <head>
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link rel="preconnect" href="https://fonts.gstatic.com" crossOrigin="" />
        <link rel="stylesheet" href="https://fonts.googleapis.com/css2?family=Oswald:wght@300;400;500;600;700&family=Barlow:wght@400;500&family=Anek+Bangla:wdth,wght@75..100,300..800&family=Hind+Siliguri:wght@400;500;600&display=swap" />
        <meta name="theme-color" content="#0f0a0a" />
      </head>
      <body id="top">
        <Header lang={lang} name={profile.name} nav={ui.nav} socials={site.socials} />
        <main>{children}</main>
        <Footer lang={lang} />
      </body>
    </html>
  )
}
