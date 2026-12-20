import type { Metadata } from 'next'
import { getDict, site } from '@/lib/content'
import type { Lang } from '@/lib/i18n'
import ContactForm from '@/components/ContactForm'
import { Socials } from '@/components/Icons'

export async function generateMetadata({ params }: { params: Promise<{ lang: Lang }> }): Promise<Metadata> {
  const { lang } = await params
  return { title: getDict(lang).ui.nav.contact }
}

export default async function Contact({ params }: { params: Promise<{ lang: Lang }> }) {
  const { lang } = await params
  const { profile, ui, pages } = getDict(lang)
  return (
    <>
      <header className="page-head"><div className="wrap">
        <h1>{ui.getInTouch}</h1>
        <p>{pages.contact.lead}</p>
      </div></header>
      <section className="section" style={{ paddingTop: 0 }}>
        <div className="wrap contact">
          <div className="info">
            {site.email ? <div><small className="label">{ui.form.email}</small><strong><a href={`mailto:${site.email}`}>{site.email}</a></strong></div> : null}
            {site.phone ? <div><small className="label">{ui.phone}</small><strong><a href={`tel:${site.phone.replace(/[^0-9+]/g, '')}`}>{site.phone}</a></strong></div> : null}
            <div><small className="label">{ui.location}</small><strong>{profile.location}</strong></div>
            <div style={{ border: 0 }}><Socials socials={site.socials} /></div>
          </div>
          <ContactForm f={ui.form} email={site.email} />
        </div>
      </section>
    </>
  )
}
