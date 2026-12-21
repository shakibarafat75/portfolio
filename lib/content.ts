/**
 * All website content comes from the JSON files in /content (edited by hand or through the CMS at /admin):
 *   site.json       → email, phone, social links, main photos
 *   bn.json/en.json → profile, page intro lines and all UI words, one file per language
 *   career.json, ventures.json, milestones.json, posts.json, media.json, photos.json
 *                   → lists; each item has shared fields plus a `bn` and an `en` block of text
 * If an English text is empty, the Bangla one is shown (and the other way round).
 */
import site from '@/content/site.json'
import bnJson from '@/content/bn.json'
import enJson from '@/content/en.json'
import careerJson from '@/content/career.json'
import venturesJson from '@/content/ventures.json'
import milestonesJson from '@/content/milestones.json'
import postsJson from '@/content/posts.json'
import mediaJson from '@/content/media.json'
import photosJson from '@/content/photos.json'
import type { Lang } from './i18n'

export type Dict = typeof bnJson
const dicts: Record<Lang, Dict> = { bn: bnJson, en: enJson as Dict }
const otherLang = (lang: Lang): Lang => (lang === 'bn' ? 'en' : 'bn')

export { site }

/** UI words, page text and profile for one language */
export function getDict(lang: Lang): Dict {
  return { ...dicts[lang], profile: merge(dicts[otherLang(lang)].profile, dicts[lang].profile) }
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

/** item with its shared fields plus the text of one language */
function localize(item: any, lang: Lang) {
  const { bn, en, ...shared } = item
  return { ...shared, ...merge<any>(item[otherLang(lang)], item[lang]) }
}

export type CareerStory = { image: string; title: string; text: string }
export type Brand = { name: string; logo: string; url: string }
export type CareerItem = { id: string; from: string; to: string; url: string; logo: string; brands: Brand[]; company: string; achievements: string[]; stories: CareerStory[] }
export type Venture = { slug: string; name: string; since: string; url: string; logo: string; cover: string; tagline: string; summary: string; role: string; body: string }
export type Milestone = { year: string; kind: string; title: string; text: string }
export type Post = { slug: string; date: string; category: string; cover: string; title: string; excerpt: string; body: string }
export type MediaItem = { type: string; url: string; source?: string; date?: string; thumbnail?: string; title: string }
export type Photo = { src: string; caption: string }

/** career history, in the order written in career.json (newest first) */
/** career history, in the order written in career.json (newest first).
 *  The CMS leaves out fields that were never filled in, so every field gets a safe default here. */
export const getCareer = (lang: Lang): CareerItem[] =>
  (careerJson.items as any[]).map((c) => {
    const x = localize(c, lang)
    return {
      ...x,
      id: c.id || '',
      from: c.from || '',
      to: /^present$/i.test(c.to || '') ? '' : c.to || '',
      url: c.url || '',
      logo: c.logo || '',
      company: x.company || c.id || '',
      brands: (c.brands || []).filter((b: any) => b && (b.name || b.logo)),
      achievements: x.achievements || [],
      stories: (c.stories || []).map((st: any) => localize(st, lang)),
    } as CareerItem
  })

export const getVentures = (lang: Lang): Venture[] =>
  venturesJson.items.map((v) => {
    const x = localize(v, lang) as Venture
    return { ...x, body: x.body || x.summary }
  })

export const getVenture = (lang: Lang, slug: string) => getVentures(lang).find((v) => v.slug === slug) ?? null

export const getMilestones = (lang: Lang): Milestone[] => milestonesJson.items.map((m) => localize(m, lang) as Milestone)

/** newest first */
export const getPosts = (lang: Lang, limit = 100): Post[] =>
  postsJson.items
    .map((p) => localize(p, lang) as Post)
    .sort((a, b) => b.date.localeCompare(a.date))
    .slice(0, limit)

export const getPost = (lang: Lang, slug: string) => getPosts(lang).find((p) => p.slug === slug) ?? null

export const getMedia = (lang: Lang, limit = 100): MediaItem[] =>
  (mediaJson.items as any[])
    .map((m) => localize(m, lang) as MediaItem)
    .sort((a, b) => (b.date || '').localeCompare(a.date || ''))
    .slice(0, limit)

export const getPhotos = (lang: Lang, limit = 200): Photo[] => photosJson.items.slice(0, limit).map((p) => localize(p, lang) as Photo)

/** slugs for building pages */
export const ventureSlugs = () => venturesJson.items.map((v) => v.slug)
export const postSlugs = () => postsJson.items.map((p) => p.slug)

export function youtubeId(url?: string) {
  const m = (url || '').match(/(?:youtu\.be\/|youtube\.com\/(?:watch\?v=|embed\/|shorts\/|live\/))([A-Za-z0-9_-]{11})/)
  return m ? m[1] : ''
}
