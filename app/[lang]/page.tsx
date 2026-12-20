import Link from 'next/link'
import { getSettings, getVentures, getMilestones, getPosts, getMedia, getPhotos, img, youtubeId } from '@/lib/content'
import { href, pick, num, fmtDate, t, type Lang } from '@/lib/i18n'
import MediaGrid from '@/components/MediaGrid'
import Gallery from '@/components/Gallery'
import { VentureGrid, Timeline, PostRows, toMediaCards } from '@/components/Blocks'

export default async function Home({ params }: { params: Promise<{ lang: Lang }> }) {
  const { lang } = await params
  const [s, ventures, milestones, posts, media, photos] = await Promise.all([getSettings(), getVentures(), getMilestones(), getPosts(4), getMedia(3), getPhotos(9)])
  const hero = img(s.heroImage, 2400)
  const portrait = img(s.portrait, 1000)

  return (
    <>
      {/* HERO */}
      <section className="hero">
        <div className={`photo${hero ? '' : ' placeholder'}`} style={hero ? { backgroundImage: `url(${hero})` } : undefined} />
        <div className="wrap inner">
          <div className="label" style={{ marginBottom: 18 }}>{pick(s, 'kicker', lang)}</div>
          <h1 className="display">{pick(s, 'name', lang)}</h1>
          <p className="tag">{pick(s, 'tagline', lang)}</p>
          <div className="cta">
            <Link href={href(lang, '/ventures')} className="btn">{t.nav.ventures[lang]}</Link>
            <Link href={href(lang, '/writing')} className="btn">{t.nav.writing[lang]}</Link>
          </div>
        </div>
      </section>

      {/* STATS */}
      {s.stats?.length ? (
        <div className="stats">
          {s.stats.map((x: any, i: number) => (
            <div key={i}><strong>{num(x.value, lang)}</strong><span>{pick(x, 'label', lang)}</span></div>
          ))}
        </div>
      ) : null}

      {/* ABOUT */}
      <section className="section">
        <div className="wrap split">
          <div>
            {portrait ? <div className="portrait" style={{ backgroundImage: `url(${portrait})` }} /> : <div className="portrait placeholder">S</div>}
          </div>
          <div>
            <div className="label">{t.nav.about[lang]}</div>
            <h2 style={{ marginTop: 12 }}>{pick(s, 'name', lang)}</h2>
            <p className="copy">{pick(s, 'aboutShort', lang)}</p>
            {pick(s, 'quote', lang) ? <blockquote className="quote">“{pick(s, 'quote', lang)}”</blockquote> : null}
            <Link href={href(lang, '/about')} className="btn">{t.readMore[lang]}</Link>
          </div>
        </div>
      </section>

      {/* VENTURES */}
      {ventures.length ? (
        <section className="section">
          <div className="wrap">
            <h2 className="sec-title">{t.nav.ventures[lang]}</h2>
            <p className="sec-lead">{lang === 'bn' ? 'যা গড়ে তুলছি' : 'What I’m building'}</p>
            <VentureGrid items={ventures} lang={lang} />
          </div>
        </section>
      ) : null}

      {/* JOURNEY */}
      {milestones.length ? (
        <section className="section">
          <div className="wrap">
            <h2 className="sec-title">{t.journey[lang]}</h2>
            <p className="sec-lead">{lang === 'bn' ? 'সাফল্য আর ব্যর্থতা — দুটোই আমার' : 'The wins and the failures — both are mine'}</p>
            <Timeline items={milestones} lang={lang} />
          </div>
        </section>
      ) : null}

      {/* WRITING */}
      <section className="section">
        <div className="wrap">
          <h2 className="sec-title">{t.latestWriting[lang]}</h2>
          <p className="sec-lead">{lang === 'bn' ? 'জীবনের মুহূর্ত, ভাবনা আর শেখা' : 'Moments, thoughts and lessons'}</p>
          {posts.length ? <PostRows items={posts} lang={lang} /> : <div className="empty">{t.empty[lang]}</div>}
          <div className="sec-foot"><Link href={href(lang, '/writing')} className="btn">{t.allWriting[lang]}</Link></div>
        </div>
      </section>

      {/* MEDIA */}
      {media.length ? (
        <section className="section">
          <div className="wrap">
            <h2 className="sec-title">{t.inMedia[lang]}</h2>
            <p className="sec-lead">{lang === 'bn' ? 'ভিডিও, খবর ও সাক্ষাৎকার' : 'Videos, press and interviews'}</p>
            <MediaGrid items={toMediaCards(media, lang)} />
            <div className="sec-foot"><Link href={href(lang, '/media')} className="btn">{t.viewAll[lang]}</Link></div>
          </div>
        </section>
      ) : null}

      {/* GALLERY */}
      {photos.length ? (
        <section className="section">
          <div className="wrap">
            <h2 className="sec-title">{t.nav.gallery[lang]}</h2>
            <Gallery items={photos.map((p: any) => ({ thumb: img(p.image, 800), full: img(p.image, 2000), caption: pick(p, 'caption', lang) }))} />
            <div className="sec-foot"><Link href={href(lang, '/gallery')} className="btn">{t.viewAll[lang]}</Link></div>
          </div>
        </section>
      ) : null}

      {/* CONTACT CTA */}
      <section className="section center">
        <div className="wrap narrow">
          <h2 className="sec-title">{t.getInTouch[lang]}</h2>
          <p className="sec-lead" style={{ marginBottom: 34 }}>
            {lang === 'bn' ? 'ব্যবসা, পার্টনারশিপ, মিডিয়া, অথবা শুধু একটা লেখা ভালো লাগার কথা জানাতে চাইলে লিখুন।' : 'For business, partnerships, media, or just to say a piece of writing moved you.'}
          </p>
          <Link href={href(lang, '/contact')} className="btn">{t.nav.contact[lang]}</Link>
        </div>
      </section>
    </>
  )
}
