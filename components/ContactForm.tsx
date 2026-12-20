'use client'
import { useState } from 'react'
import { t, type Lang } from '@/lib/i18n'

export default function ContactForm({ lang, email }: { lang: Lang; email?: string }) {
  const [state, setState] = useState<'idle' | 'sending' | 'ok' | 'err'>('idle')
  async function submit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault()
    setState('sending')
    const data = Object.fromEntries(new FormData(e.currentTarget).entries())
    try {
      const r = await fetch('/api/contact', { method: 'POST', headers: { 'Content-Type': 'application/json' }, body: JSON.stringify(data) })
      setState(r.ok ? 'ok' : 'err')
      if (r.ok) (e.target as HTMLFormElement).reset()
    } catch { setState('err') }
  }
  const f = t.form
  return (
    <form className="form" onSubmit={submit}>
      {state === 'ok' && <div className="msg">{f.ok[lang]}</div>}
      {state === 'err' && <div className="msg">{f.err[lang]}{email ? ` ${email}` : ''}</div>}
      <input className="hp" name="website" tabIndex={-1} autoComplete="off" aria-hidden />
      <div className="two">
        <label><span className="label">{f.name[lang]}</span><input name="name" required maxLength={120} /></label>
        <label><span className="label">{f.email[lang]}</span><input name="email" type="email" required maxLength={160} /></label>
      </div>
      <label><span className="label">{f.topic[lang]}</span>
        <select name="topic">{f.topics[lang].map((x) => <option key={x}>{x}</option>)}</select>
      </label>
      <label><span className="label">{f.message[lang]}</span><textarea name="message" rows={6} required maxLength={5000} /></label>
      <button className="btn" disabled={state === 'sending'}>{state === 'sending' ? f.sending[lang] : f.send[lang]}</button>
    </form>
  )
}
