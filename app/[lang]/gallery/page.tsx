import type { Metadata } from 'next'
import { getPhotos, img } from '@/lib/content'
import { pick, t, type Lang } from '@/lib/i18n'
import Gallery from '@/components/Gallery'

export async function generateMetadata({ params }: { params: Promise<{ lang: Lang }> }): Promise<Metadata> {
  const { lang } = await params
  return { title: t.nav.gallery[lang] }
}

export default async function GalleryPage({ params }: { params: Promise<{ lang: Lang }> }) {
  const { lang } = await params
  const photos = await getPhotos()
  return (
    <>
      <header className="page-head"><div className="wrap">
        <h1>{t.nav.gallery[lang]}</h1>
        <p>{lang === 'bn' ? 'কাজ, পরিবার, ভ্রমণ আর জীবনের কিছু মুহূর্ত।' : 'Work, family, travel and moments worth keeping.'}</p>
      </div></header>
      <section className="section" style={{ paddingTop: 0 }}><div className="wrap">
        {photos.length ? <Gallery items={photos.map((p: any) => ({ thumb: img(p.image, 900), full: img(p.image, 2200), caption: pick(p, 'caption', lang) }))} /> : <div className="empty">{t.empty[lang]}</div>}
      </div></section>
    </>
  )
}
