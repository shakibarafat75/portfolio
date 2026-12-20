import bn from '@/content/bn.json'
import en from '@/content/en.json'

export type Lang = 'bn' | 'en'
export const langs: Lang[] = ['bn', 'en']

export function isLang(v: string): v is Lang {
  return v === 'bn' || v === 'en'
}

/** বাংলা হলে /about, English হলে /en/about */
export function href(lang: Lang, path = '/') {
  const p = path.startsWith('/') ? path : `/${path}`
  if (lang === 'en') return p === '/' ? '/en' : `/en${p}`
  return p
}

const bnDigits = '০১২৩৪৫৬৭৮৯'
export function num(v: string | number, lang: Lang) {
  const s = String(v)
  return lang === 'bn' ? s.replace(/\d/g, (d) => bnDigits[+d]) : s
}

const months = { bn: bn.ui.months, en: en.ui.months }
export function fmtDate(iso: string | undefined, lang: Lang) {
  if (!iso) return ''
  const [y, m, d] = iso.slice(0, 10).split('-').map(Number)
  if (!y || !m) return ''
  return lang === 'bn' ? `${num(d, lang)} ${months.bn[m - 1]} ${num(y, lang)}` : `${months.en[m - 1]} ${d}, ${y}`
}
