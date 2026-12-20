import { NextResponse } from 'next/server'

const hits = new Map<string, number>()

function clean(v: unknown, max: number) {
  return String(v ?? '').replace(/[\u0000-\u0008\u000B\u000C\u000E-\u001F]/g, '').trim().slice(0, max)
}
function esc(s: string) {
  return s.replace(/[&<>"']/g, (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' })[c]!)
}

export async function POST(req: Request) {
  let body: any
  try { body = await req.json() } catch { return NextResponse.json({ ok: false }, { status: 400 }) }

  if (body.website) return NextResponse.json({ ok: true }) // spam bot

  const ip = req.headers.get('x-forwarded-for')?.split(',')[0]?.trim() || 'x'
  const now = Date.now()
  if (now - (hits.get(ip) || 0) < 30_000) return NextResponse.json({ ok: false, error: 'slow down' }, { status: 429 })
  hits.set(ip, now)

  const name = clean(body.name, 120)
  const email = clean(body.email, 160)
  const topic = clean(body.topic, 120)
  const message = clean(body.message, 5000)
  if (!name || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email) || !message) return NextResponse.json({ ok: false }, { status: 400 })

  const key = process.env.RESEND_API_KEY
  if (!key) {
    console.error('RESEND_API_KEY is not set — contact form cannot send email')
    return NextResponse.json({ ok: false, error: 'email not configured' }, { status: 500 })
  }

  const r = await fetch('https://api.resend.com/emails', {
    method: 'POST',
    headers: { Authorization: `Bearer ${key}`, 'Content-Type': 'application/json' },
    body: JSON.stringify({
      from: `shakib.info.bd <${process.env.CONTACT_FROM_EMAIL || 'onboarding@resend.dev'}>`,
      to: [process.env.CONTACT_TO_EMAIL || 'hello@shakib.info.bd'],
      reply_to: email,
      subject: `[shakib.info.bd] ${topic} — ${name}`,
      html: `<p><b>নাম:</b> ${esc(name)}<br><b>ইমেইল:</b> ${esc(email)}<br><b>বিষয়:</b> ${esc(topic)}</p><p>${esc(message).replace(/\n/g, '<br>')}</p>`,
    }),
  })
  if (!r.ok) {
    console.error('Resend error', r.status, await r.text())
    return NextResponse.json({ ok: false }, { status: 502 })
  }
  return NextResponse.json({ ok: true })
}
