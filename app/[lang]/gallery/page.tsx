import type { Metadata } from 'next'
import { getDict, getPhotos } from '@/lib/content'
import type { Lang } from '@/lib/i18n'
import Gallery from '@/components/Gallery'

export async function generateMetadata({ params }: { params: Promise<{ lang: Lang }> }): Promise<Metadata> {
  const { lang } = await params
  return { title: getDict(lang).ui.nav.gallery }
}

export default async function GalleryPage({ params }: { params: Promise<{ lang: Lang }> }) {
  const { lang } = await params
  const { ui, pages } = getDict(lang)
  const photos = getPhotos(lang)
  return (
    <>
      <header className="page-head"><div className="wrap">
        <h1>{ui.nav.gallery}</h1>
        <p>{pages.gallery.lead}</p>
      </div></header>
      <section className="section" style={{ paddingTop: 0 }}><div className="wrap">
        {photos.length ? <Gallery items={photos.map((p) => ({ thumb: p.src, full: p.src, caption: p.caption }))} /> : <div className="empty">{ui.empty}</div>}
      </div></section>
    </>
  )
}
