/**
 * All website content comes from the JSON files in /content:
 *   site.json → things that are the same in both languages (links, images, dates, order)
 *   bn.json   → all Bangla text
 *   en.json   → all English text
 * If an English text is empty, the Bangla one is shown (and the other way round).
 */
import site from '@/content/site.json'
import bnJson from '@/content/bn.json'
import enJson from '@/content/en.json'
import type { Lang } from './i18n'

export type Dict = typeof bnJson
const dicts: Record<Lang, Dict> = { bn: bnJson, en: enJson as Dict }

export { site }

/** UI words, page text and profile for one language */
export function getDict(lang: Lang): Dict {
  const own = dicts[lang]
  const other = dicts[lang === 'bn' ? 'en' : 'bn']
  return { ...own, profile: merge(other.profile, own.profile) }
}

function isEmpty(v: unknown) {
  return v == null || v === '' || (Array.isArray(v) && v.length === 0)
}

/** own-language values, with empty ones filled from the other language */
function merge<T extends object>(other: T | undefined, own: T | undefined): T {
  const out: any = { ...(other || {}) }
  for (const [k, v] of Object.entries(own || {})) if (!isEmpty(v)) out[k] = v
  return out
}

function text(lang: Lang, group: 'career' | 'ventures' | 'milestones' | 'posts' | 'media' | 'photos', id: string): any {
  const own = (dicts[lang][group] as any)?.[id]
  const other = (dicts[lang === 'bn' ? 'en' : 'bn'][group] as any)?.[id]
  return merge(other, own)
}

export type CareerStory = { id: string; image: string; title: string; text: string }
export type CareerItem = { id: string; from: string; to: string; url: string; brands: string[]; company: string; stories: CareerStory[]; achievements: string[] }
export type Venture = (typeof site.ventures)[number] & { tagline: string; summary: string; role: string; body: string[] }
export type Milestone = (typeof site.milestones)[number] & { title: string; text: string }
export type Post = (typeof site.posts)[number] & { title: string; excerpt: string; body: string[] }
export type MediaItem = { id: string; type: string; url: string; source?: string; date?: string; thumbnail?: string; title: string }
export type Photo = { id: string; src: string; caption: string }

/** career history, in the order written in site.json (newest first) */
export const getCareer = (lang: Lang): CareerItem[] =>
  site.career.map((c) => {
    const tx = text(lang, 'career', c.id)
    const stories = (c.stories as { id: string; image: string }[]).map((st) => ({ ...st, title: '', text: '', ...tx.stories?.[st.id] }))
    return { ...c, company: tx.company || '', achievements: tx.achievements || [], stories }
  })

export const getVentures = (lang: Lang): Venture[] =>
  site.ventures.map((v) => {
    const tx = text(lang, 'ventures', v.slug)
    return { ...v, ...tx, body: tx.body?.length ? tx.body : [tx.summary].filter(Boolean) }
  })

export const getVenture = (lang: Lang, slug: string) => getVentures(lang).find((v) => v.slug === slug) ?? null

export const getMilestones = (lang: Lang): Milestone[] => site.milestones.map((m) => ({ ...m, ...text(lang, 'milestones', m.id) }))

/** newest first */
export const getPosts = (lang: Lang, limit = 100): Post[] =>
  site.posts
    .map((p) => ({ ...p, ...text(lang, 'posts', p.slug) }))
    .sort((a, b) => b.date.localeCompare(a.date))
    .slice(0, limit)

export const getPost = (lang: Lang, slug: string) => getPosts(lang).find((p) => p.slug === slug) ?? null

export const getMedia = (lang: Lang, limit = 100): MediaItem[] =>
  (site.media as any[])
    .map((m) => ({ ...m, ...text(lang, 'media', m.id) }))
    .sort((a, b) => (b.date || '').localeCompare(a.date || ''))
    .slice(0, limit)

export const getPhotos = (lang: Lang, limit = 200): Photo[] =>
  (site.photos as any[]).slice(0, limit).map((p) => ({ ...p, ...text(lang, 'photos', p.id) }))

export function youtubeId(url?: string) {
  const m = (url || '').match(/(?:youtu\.be\/|youtube\.com\/(?:watch\?v=|embed\/|shorts\/|live\/))([A-Za-z0-9_-]{11})/)
  return m ? m[1] : ''
}
