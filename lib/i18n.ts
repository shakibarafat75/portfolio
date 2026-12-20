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

/** obj.title_bn / obj.title_en — না থাকলে অন্য ভাষাটা */
export function pick<T = string>(obj: any, key: string, lang: Lang): T {
  if (!obj) return '' as T
  const other = lang === 'bn' ? 'en' : 'bn'
  const v = obj[`${key}_${lang}`]
  const empty = v == null || v === '' || (Array.isArray(v) && v.length === 0)
  return (empty ? obj[`${key}_${other}`] ?? '' : v) as T
}

const bnDigits = '০১২৩৪৫৬৭৮৯'
export function num(v: string | number, lang: Lang) {
  const s = String(v)
  return lang === 'bn' ? s.replace(/\d/g, (d) => bnDigits[+d]) : s
}

const bnMonths = ['জানুয়ারি', 'ফেব্রুয়ারি', 'মার্চ', 'এপ্রিল', 'মে', 'জুন', 'জুলাই', 'আগস্ট', 'সেপ্টেম্বর', 'অক্টোবর', 'নভেম্বর', 'ডিসেম্বর']
const enMonths = ['January', 'February', 'March', 'April', 'May', 'June', 'July', 'August', 'September', 'October', 'November', 'December']
export function fmtDate(iso: string | undefined, lang: Lang) {
  if (!iso) return ''
  const [y, m, d] = iso.slice(0, 10).split('-').map(Number)
  if (!y || !m) return ''
  return lang === 'bn' ? `${num(d, lang)} ${bnMonths[m - 1]} ${num(y, lang)}` : `${enMonths[m - 1]} ${d}, ${y}`
}

export const t = {
  nav: {
    home: { bn: 'হোম', en: 'Home' },
    about: { bn: 'আমার কথা', en: 'About' },
    ventures: { bn: 'উদ্যোগ', en: 'Ventures' },
    writing: { bn: 'লেখা', en: 'Writing' },
    media: { bn: 'মিডিয়া', en: 'Media' },
    gallery: { bn: 'গ্যালারি', en: 'Gallery' },
    contact: { bn: 'যোগাযোগ', en: 'Contact' },
  },
  readMore: { bn: 'পুরোটা পড়ুন', en: 'Read more' },
  viewAll: { bn: 'সব দেখুন', en: 'View all' },
  watch: { bn: 'দেখুন', en: 'Watch now' },
  visit: { bn: 'ওয়েবসাইট', en: 'Visit site' },
  since: { bn: 'শুরু', en: 'Since' },
  role: { bn: 'ভূমিকা', en: 'Role' },
  journey: { bn: 'পথচলা', en: 'The journey' },
  latestWriting: { bn: 'সাম্প্রতিক লেখা', en: 'Latest writing' },
  inMedia: { bn: 'মিডিয়ায়', en: 'In the media' },
  backToTop: { bn: 'উপরে ফিরে যান', en: 'Back to top' },
  getInTouch: { bn: 'যোগাযোগ করুন', en: 'Get in touch' },
  allVentures: { bn: 'সব উদ্যোগ', en: 'All ventures' },
  allWriting: { bn: 'সব লেখা', en: 'All writing' },
  empty: { bn: 'শীঘ্রই আসছে।', en: 'Coming soon.' },
  notFound: { bn: 'পাতাটি পাওয়া যায়নি', en: 'Page not found' },
  goHome: { bn: 'হোমে ফিরে যান', en: 'Back to home' },
  share: { bn: 'শেয়ার করুন', en: 'Share' },
  minRead: { bn: 'মিনিটের পড়া', en: 'min read' },
  categories: {
    all: { bn: 'সব', en: 'All' },
    life: { bn: 'জীবনের গল্প', en: 'Life' },
    thoughts: { bn: 'ভাবনা', en: 'Thoughts' },
    work: { bn: 'কাজ ও ব্যবসা', en: 'Work' },
    tarpor: { bn: 'তারপর', en: 'Tarpor' },
  } as Record<string, { bn: string; en: string }>,
  mediaTypes: {
    video: { bn: 'ভিডিও', en: 'Video' },
    press: { bn: 'খবর', en: 'Press' },
    interview: { bn: 'সাক্ষাৎকার', en: 'Interview' },
    talk: { bn: 'বক্তৃতা', en: 'Talk' },
  } as Record<string, { bn: string; en: string }>,
  form: {
    name: { bn: 'আপনার নাম', en: 'Your name' },
    email: { bn: 'ইমেইল', en: 'Email' },
    topic: { bn: 'বিষয়', en: 'Subject' },
    message: { bn: 'মেসেজ', en: 'Message' },
    send: { bn: 'পাঠিয়ে দিন', en: 'Send message' },
    sending: { bn: 'পাঠানো হচ্ছে…', en: 'Sending…' },
    ok: { bn: 'ধন্যবাদ! আপনার মেসেজ পৌঁছে গেছে।', en: 'Thank you! Your message has arrived.' },
    err: { bn: 'দুঃখিত, পাঠানো যায়নি। সরাসরি ইমেইল করুন।', en: 'Sorry, it could not be sent. Please email directly.' },
    topics: {
      bn: ['ব্যবসা / পার্টনারশিপ', 'মিডিয়া / সাক্ষাৎকার', 'কোনো লেখা নিয়ে', 'অন্যান্য'],
      en: ['Business / Partnership', 'Media / Interview', 'About a piece of writing', 'Other'],
    },
  },
}

export function tr(entry: { bn: string; en: string }, lang: Lang) {
  return entry[lang]
}
