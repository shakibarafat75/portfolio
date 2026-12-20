import type { Metadata } from 'next'
import { getSettings, getMilestones, img } from '@/lib/content'
import { pick, t, type Lang } from '@/lib/i18n'
import Prose from '@/components/Prose'
import { Timeline } from '@/components/Blocks'

export async function generateMetadata({ params }: { params: Promise<{ lang: Lang }> }): Promise<Metadata> {
  const { lang } = await params
  return { title: t.nav.about[lang] }
}

export default async function About({ params }: { params: Promise<{ lang: Lang }> }) {
  const { lang } = await params
  const [s, milestones] = await Promise.all([getSettings(), getMilestones()])
  const portrait = img(s.portrait, 1200)
  return (
    <>
      <header className="page-head"><div className="wrap">
        <div className="label">{pick(s, 'kicker', lang)}</div>
        <h1 style={{ marginTop: 14 }}>{t.nav.about[lang]}</h1>
      </div></header>
      <section className="section" style={{ paddingTop: 20 }}>
        <div className="wrap split" style={{ alignItems: 'start' }}>
          <div>{portrait ? <div className="portrait" style={{ backgroundImage: `url(${portrait})` }} /> : <div className="portrait placeholder">S</div>}</div>
          <div>
            <h2>{pick(s, 'name', lang)}</h2>
            <p className="copy">{pick(s, 'aboutShort', lang)}</p>
            <Prose value={pick<any[]>(s, 'aboutBody', lang)} />
            {pick(s, 'quote', lang) ? <blockquote className="quote">“{pick(s, 'quote', lang)}”</blockquote> : null}
          </div>
        </div>
      </section>
      {milestones.length ? (
        <section className="section"><div className="wrap">
          <h2 className="sec-title">{t.journey[lang]}</h2>
          <p className="sec-lead">{lang === 'bn' ? 'সাফল্য আর ব্যর্থতা — দুটোই আমার' : 'The wins and the failures — both are mine'}</p>
          <Timeline items={milestones} lang={lang} />
        </div></section>
      ) : null}
    </>
  )
}
