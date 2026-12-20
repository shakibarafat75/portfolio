import type { Metadata } from 'next'
import { getSettings } from '@/lib/content'
import { pick, t, type Lang } from '@/lib/i18n'
import ContactForm from '@/components/ContactForm'
import { Socials } from '@/components/Icons'

export async function generateMetadata({ params }: { params: Promise<{ lang: Lang }> }): Promise<Metadata> {
  const { lang } = await params
  return { title: t.nav.contact[lang] }
}

export default async function Contact({ params }: { params: Promise<{ lang: Lang }> }) {
  const { lang } = await params
  const s = await getSettings()
  return (
    <>
      <header className="page-head"><div className="wrap">
        <h1>{t.getInTouch[lang]}</h1>
        <p>{lang === 'bn' ? 'ব্যবসা, পার্টনারশিপ, মিডিয়া, অথবা শুধু একটা লেখা ভালো লাগার কথা জানাতে চাইলে লিখুন।' : 'For business, partnerships, media, or just to say a piece of writing moved you.'}</p>
      </div></header>
      <section className="section" style={{ paddingTop: 0 }}>
        <div className="wrap contact">
          <div className="info">
            {s.email ? <div><small className="label">{t.form.email[lang]}</small><strong><a href={`mailto:${s.email}`}>{s.email}</a></strong></div> : null}
            {s.phone ? <div><small className="label">{lang === 'bn' ? 'ফোন' : 'Phone'}</small><strong><a href={`tel:${s.phone.replace(/[^0-9+]/g, '')}`}>{s.phone}</a></strong></div> : null}
            <div><small className="label">{lang === 'bn' ? 'লোকেশন' : 'Location'}</small><strong>{pick(s, 'location', lang)}</strong></div>
            <div style={{ border: 0 }}><Socials socials={s.socials} /></div>
          </div>
          <ContactForm lang={lang} email={s.email} />
        </div>
      </section>
    </>
  )
}
