/**
 * নমুনা কন্টেন্ট — Sanity চালু না হওয়া পর্যন্ত সাইট এগুলো দেখাবে।
 * Sanity Studio-তে (/studio) আসল লেখা দিলে এগুলোর জায়গা নেবে।
 */
let k = 0
const p = (text: string, style = 'normal') => ({
  _type: 'block',
  _key: `k${k++}`,
  style,
  markDefs: [],
  children: [{ _type: 'span', _key: `s${k++}`, text, marks: [] }],
})

export const sampleSettings = {
  name_bn: 'সাকিব আরাফাত',
  name_en: 'Shakib Arafat',
  kicker_bn: 'উদ্যোক্তা · লেখক · বাবা',
  kicker_en: 'Entrepreneur · Writer · Father',
  tagline_bn: 'প্রযুক্তিকে মানুষের হাতের নাগালে আনার চেষ্টা করি। আর অবসরে লিখি জীবনের ছোট ছোট মুহূর্তের গল্প।',
  tagline_en: 'I work to put technology within everyone’s reach, and in quieter hours I write about the small moments that make a life.',
  stats: [
    { value: '64', label_bn: 'জেলায় ডিস্ট্রিবিউশন', label_en: 'districts covered' },
    { value: '5+', label_bn: 'টেক ব্র্যান্ড', label_en: 'tech brands' },
    { value: '4', label_bn: 'নিজের উদ্যোগ', label_en: 'ventures' },
  ],
  aboutShort_bn: 'একবার সব ছেড়ে শূন্য থেকে শুরু করেছিলাম। ভয় ছিল, কিন্তু পাশে ছিল পরিবার আর একটা বিশ্বাস, যে সৎ কাজ কখনো বৃথা যায় না। আজ Techtime, MOVR, TechShaheb আর buyo.bd নিয়ে কাজ করি। এই সাইটে কাজের পাশাপাশি থাকবে আমার ব্যর্থতা, সাফল্য, ভাবনা আর আপনজনদের কথা।',
  aboutShort_en: 'Once, I walked away from everything and started again from zero. It was frightening, but I had my family beside me and a belief that honest work is never wasted. Today I build Techtime, MOVR, TechShaheb and buyo.bd. Alongside the work, this site holds my failures, my wins, my thoughts and the people I love.',
  aboutBody_bn: [
    p('শুরুটা', 'h2'),
    p('কোথায় বড় হয়েছি, শৈশবের কোন স্মৃতি এখনো মনে পড়ে, পড়াশোনা — এই অংশটা অ্যাডমিন প্যানেল থেকে লিখবেন।'),
    p('আম্মা', 'h2'),
    p('আম্মা চলে গেছেন প্রায় এক যুগ হলো। কিন্তু তিনিই আমার সব অনুপ্রেরণার কেন্দ্র। আমি আর আমার ছোট ভাই রনি আজও চেষ্টা করি, তাঁকে দেওয়া কথাগুলো যেন রাখতে পারি।'),
    p('পড়ে যাওয়া, আবার উঠে দাঁড়ানো', 'h2'),
    p('একবার বড় একটা প্রতিষ্ঠান ছেড়ে শূন্য থেকে শুরু করেছিলাম। ভয় ছিল, কিন্তু পাশে ছিল নুসরাত।'),
    p('আজকের আমি', 'h2'),
    p('আজ Techtime, MOVR, TechShaheb আর buyo.bd নিয়ে কাজ করি। ঘরে আছে নুসরাত আর আমাদের তিন মেয়ে। আর অবসরে লিখি, "তারপর" নামে।'),
  ],
  aboutBody_en: [],
  quote_bn: 'আম্মাকে দেওয়া কথাগুলো রাখার চেষ্টাই আমার সবচেয়ে বড় অনুপ্রেরণা।',
  quote_en: 'Keeping the promises I made to my mother is the greatest motivation I have.',
  email: 'hello@shakib.info.bd',
  phone: '',
  location_bn: 'বাংলাদেশ',
  location_en: 'Bangladesh',
  socials: {},
}

export const sampleVentures = [
  {
    name: 'Techtime', slug: 'techtime', since: '2024', url: 'https://techtime.com.bd', role: '',
    tagline_bn: 'সারা বাংলাদেশে মোবাইল ও গ্যাজেট ডিস্ট্রিবিউশন', tagline_en: 'Nationwide mobile & gadget distribution',
    summary_bn: 'ডিসেম্বর ২০২৪-এ যাত্রা শুরু। মাত্র দুই বছরে পার্টনার নেটওয়ার্কের মাধ্যমে সারা দেশে ডিস্ট্রিবিউশন। MOVR, Recci, Motorola, Black Shark ও Xiaomi-র মতো ব্র্যান্ড নিয়ে কাজ করে।',
    summary_en: 'Founded in December 2024. In two years it built nationwide distribution through a partner network, carrying brands like MOVR, Recci, Motorola, Black Shark and Xiaomi.',
  },
  {
    name: 'MOVR', slug: 'movr', since: '', url: 'https://movr.store', role: '',
    tagline_bn: 'নিজস্ব লাইফস্টাইল টেক ব্র্যান্ড', tagline_en: 'Our own lifestyle tech brand',
    summary_bn: 'প্রতিদিনের জীবনের জন্য স্টাইলিশ আর কাজের গ্যাজেট। MOVR আমাদের নিজের ব্র্যান্ড, নিজেদের ভাবনা থেকে তৈরি।',
    summary_en: 'Stylish, useful gadgets for everyday life. MOVR is our own brand, built from our own ideas.',
  },
  {
    name: 'TechShaheb', slug: 'techshaheb', since: '', url: 'https://techshaheb.com', role: '',
    tagline_bn: 'বাংলা ও ইংরেজিতে টেক রিভিউ', tagline_en: 'Tech reviews in Bangla and English',
    summary_bn: 'ফোন, গ্যাজেট আর নতুন প্রযুক্তির সৎ রিভিউ, যেন মানুষ কেনার আগে সঠিক সিদ্ধান্ত নিতে পারে।',
    summary_en: 'Honest reviews of phones, gadgets and new tech, so people can choose well before they buy.',
  },
  {
    name: 'buyo.bd', slug: 'buyo', since: '', url: 'https://buyo.bd', role: '',
    tagline_bn: 'অনলাইন গ্যাজেট স্টোর', tagline_en: 'Online gadget store',
    summary_bn: 'অরিজিনাল প্রোডাক্ট, সহজ অর্ডার আর ঘরে বসে ডেলিভারি।',
    summary_en: 'Genuine products, simple ordering and delivery to your door.',
  },
].map((v, i) => ({ ...v, _id: `v${i}`, order: i + 1, body_bn: [p(v.summary_bn)], body_en: [p(v.summary_en)] }))

export const sampleMilestones = [
  { _id: 'm1', year: '2004', kind: 'life', title_bn: 'জীবনসঙ্গীর সাথে দেখা', title_en: 'Meeting my life partner', text_bn: 'একুশ বছরের একটা ছেলে আর আঠারো বছরের একটা মেয়ে। সেই দেখাটাই সারাজীবনের হয়ে গেল।', text_en: 'A boy of twenty-one and a girl of eighteen. That meeting became a lifetime.' },
  { _id: 'm2', year: '—', kind: 'lesson', title_bn: 'সব ছেড়ে নতুন করে শুরু', title_en: 'Starting over from zero', text_bn: 'বড় একটা প্রতিষ্ঠান ছেড়ে শূন্য থেকে শুরু। সাল আর গল্পটা অ্যাডমিন থেকে লিখবেন।', text_en: 'Leaving a large company to begin again. Add the year and story from the admin panel.' },
  { _id: 'm3', year: '2024', kind: 'win', title_bn: 'Techtime-এর যাত্রা শুরু', title_en: 'Techtime begins', text_bn: 'ডিসেম্বর ২০২৪-এ Techtime শুরু।', text_en: 'Techtime launched in December 2024.' },
  { _id: 'm4', year: '2026', kind: 'win', title_bn: 'সারা দেশে ডিস্ট্রিবিউশন', title_en: 'Nationwide distribution', text_bn: 'দুই বছরে পার্টনার নেটওয়ার্কের মাধ্যমে সারা বাংলাদেশে পৌঁছানো।', text_en: 'Reaching all of Bangladesh through a partner network in two years.' },
]

export const samplePosts = [
  { _id: 'p1', slug: 'amar-ma', date: '2026-12-08', category: 'life', title_bn: 'আমার মা', title_en: 'My Mother', excerpt_bn: 'যাঁকে ঘিরে আমাদের পুরো পরিবার ঘুরত, তাঁর কথা।', excerpt_en: 'About the woman our whole family revolved around.' },
  { _id: 'p2', slug: 'tarpor-1', date: '2026-12-01', category: 'tarpor', title_bn: 'তারপর — পর্ব ১', title_en: 'Tarpor — Part 1', excerpt_bn: 'একুশ বছরের একটা ছেলে আর আঠারো বছরের একটা মেয়ে।', excerpt_en: 'A boy of twenty-one and a girl of eighteen.' },
  { _id: 'p3', slug: 'starting-over', date: '2026-11-20', category: 'thoughts', title_bn: 'শূন্য থেকে আবার শুরু', title_en: 'Starting again from zero', excerpt_bn: 'বড় প্রতিষ্ঠান ছেড়ে আসার দিনটা।', excerpt_en: 'The day I walked away.' },
].map((x) => ({
  ...x,
  body_bn: [p(`${x.excerpt_bn} এটা একটা নমুনা লেখা। আসল লেখা অ্যাডমিন প্যানেল (/studio) থেকে দেবেন।`)],
  body_en: [p(`${x.excerpt_en} This is a sample post. Add the real story from the admin panel (/studio).`)],
}))

export const sampleMedia: any[] = []
export const samplePhotos: any[] = []
