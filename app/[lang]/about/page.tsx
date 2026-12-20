import type { Metadata } from 'next'
import { getDict, getMilestones, site } from '@/lib/content'
import type { Lang } from '@/lib/i18n'
import Prose from '@/components/Prose'
import { Timeline } from '@/components/Blocks'

export async function generateMetadata({ params }: { params: Promise<{ lang: Lang }> }): Promise<Metadata> {
  const { lang } = await params
  return { title: getDict(lang).ui.nav.about }
}

export default async function About({ params }: { params: Promise<{ lang: Lang }> }) {
  const { lang } = await params
  const { profile: s, ui, pages } = getDict(lang)
  const milestones = getMilestones(lang)
  const portrait = site.images.portrait
  return (
    <>
      <header className="page-head"><div className="wrap">
        <div className="label">{s.kicker}</div>
        <h1 style={{ marginTop: 14 }}>{ui.nav.about}</h1>
      </div></header>
      <section className="section" style={{ paddingTop: 20 }}>
        <div className="wrap split" style={{ alignItems: 'start' }}>
          <div>{portrait ? <div className="portrait" style={{ backgroundImage: `url(${portrait})` }} /> : <div className="portrait placeholder">S</div>}</div>
          <div>
            <h2>{s.name}</h2>
            <p className="copy">{s.aboutShort}</p>
            <Prose value={s.aboutBody} />
            {s.quote ? <blockquote className="quote">“{s.quote}”</blockquote> : null}
          </div>
        </div>
      </section>
      {milestones.length ? (
        <section className="section"><div className="wrap">
          <h2 className="sec-title">{ui.journey}</h2>
          <p className="sec-lead">{pages.home.journeyLead}</p>
          <Timeline items={milestones} lang={lang} />
        </div></section>
      ) : null}
    </>
  )
}
