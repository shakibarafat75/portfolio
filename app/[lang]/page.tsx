import Link from 'next/link'
import { getDict, getCareer, getVentures, getMilestones, getPosts, getMedia, getPhotos, site } from '@/lib/content'
import { href, type Lang } from '@/lib/i18n'
import MediaGrid from '@/components/MediaGrid'
import Gallery from '@/components/Gallery'
import { CareerList, VentureGrid, Timeline, PostRows, toMediaCards } from '@/components/Blocks'

export default async function Home({ params }: { params: Promise<{ lang: Lang }> }) {
  const { lang } = await params
  const { profile: s, ui, pages } = getDict(lang)
  const text = pages.home
  const career = getCareer(lang)
  const ventures = getVentures(lang)
  const milestones = getMilestones(lang)
  const posts = getPosts(lang, 4)
  const media = getMedia(lang, 3)
  const photos = getPhotos(lang, 9)
  const { hero, portrait } = site.images

  return (
    <>
      {/* HERO */}
      <section className="hero">
        <div className={`photo${hero ? '' : ' placeholder'}`} style={hero ? { backgroundImage: `url(${hero})` } : undefined} />
        <div className="wrap inner">
          <div className="label" style={{ marginBottom: 18 }}>{s.kicker}</div>
          <h1 className="display">{s.name}</h1>
          <p className="tag">{s.tagline}</p>
          <div className="cta">
            <Link href={href(lang, '/ventures')} className="btn">{ui.nav.ventures}</Link>
            <Link href={href(lang, '/writing')} className="btn">{ui.nav.writing}</Link>
          </div>
        </div>
      </section>

      {/* CAREER SUMMARY */}
      {career.length ? (
        <section className="section">
          <div className="wrap">
            <h2 className="sec-title">{ui.career}</h2>
            <p className="sec-lead">{text.careerLead}</p>
            <CareerList items={career} lang={lang} />
          </div>
        </section>
      ) : null}

      {/* ABOUT */}
      <section className="section">
        <div className="wrap split">
          <div className="frame">
            {portrait ? <img className="portrait" src={portrait} alt={s.name} /> : <div className="portrait placeholder">S</div>}
          </div>
          <div>
            <div className="label">{ui.nav.about}</div>
            <h2 style={{ marginTop: 12 }}>{s.name}</h2>
            <p className="copy">{s.aboutShort}</p>
            {s.quote ? <blockquote className="quote">“{s.quote}”</blockquote> : null}
            <Link href={href(lang, '/about')} className="btn">{ui.readMore}</Link>
          </div>
        </div>
      </section>

      {/* VENTURES */}
      {ventures.length ? (
        <section className="section">
          <div className="wrap">
            <h2 className="sec-title">{ui.nav.ventures}</h2>
            <p className="sec-lead">{text.venturesLead}</p>
            <VentureGrid items={ventures} lang={lang} />
          </div>
        </section>
      ) : null}

      {/* JOURNEY */}
      {milestones.length ? (
        <section className="section">
          <div className="wrap">
            <h2 className="sec-title">{ui.journey}</h2>
            <p className="sec-lead">{text.journeyLead}</p>
            <Timeline items={milestones} lang={lang} />
          </div>
        </section>
      ) : null}

      {/* WRITING */}
      <section className="section">
        <div className="wrap">
          <h2 className="sec-title">{ui.latestWriting}</h2>
          <p className="sec-lead">{text.writingLead}</p>
          {posts.length ? <PostRows items={posts} lang={lang} /> : <div className="empty">{ui.empty}</div>}
          <div className="sec-foot"><Link href={href(lang, '/writing')} className="btn">{ui.allWriting}</Link></div>
        </div>
      </section>

      {/* MEDIA */}
      {media.length ? (
        <section className="section">
          <div className="wrap">
            <h2 className="sec-title">{ui.inMedia}</h2>
            <p className="sec-lead">{text.mediaLead}</p>
            <MediaGrid items={toMediaCards(media, lang)} />
            <div className="sec-foot"><Link href={href(lang, '/media')} className="btn">{ui.viewAll}</Link></div>
          </div>
        </section>
      ) : null}

      {/* GALLERY */}
      {photos.length ? (
        <section className="section">
          <div className="wrap">
            <h2 className="sec-title">{ui.nav.gallery}</h2>
            <Gallery items={photos.map((p) => ({ thumb: p.src, full: p.src, caption: p.caption }))} />
            <div className="sec-foot"><Link href={href(lang, '/gallery')} className="btn">{ui.viewAll}</Link></div>
          </div>
        </section>
      ) : null}

      {/* CONTACT CTA */}
      <section className="section center">
        <div className="wrap narrow">
          <h2 className="sec-title">{ui.getInTouch}</h2>
          <p className="sec-lead" style={{ marginBottom: 34 }}>{text.contactLead}</p>
          <Link href={href(lang, '/contact')} className="btn">{ui.nav.contact}</Link>
        </div>
      </section>
    </>
  )
}
