import { createClient } from 'next-sanity'
import { createImageUrlBuilder } from '@sanity/image-url'
import { projectId, dataset, apiVersion, isSanityConfigured } from '@/sanity/env'
import { sampleSettings, sampleVentures, sampleMilestones, samplePosts, sampleMedia, samplePhotos } from './sample'

const client = isSanityConfigured ? createClient({ projectId, dataset, apiVersion, useCdn: true }) : null
const builder = isSanityConfigured ? createImageUrlBuilder({ projectId, dataset }) : null

/** Sanity ছবির URL, নির্দিষ্ট প্রস্থে */
export function img(source: any, width = 1600, height?: number) {
  if (!source || !builder) return ''
  if (source.url) return source.url as string
  let b = builder.image(source).width(width).auto('format').quality(82)
  if (height) b = b.height(height).fit('crop')
  return b.url()
}

async function q<T>(query: string, fallback: T, params: Record<string, any> = {}): Promise<T> {
  if (!client) return fallback
  try {
    const res = await client.fetch<T>(query, params, { next: { revalidate: 60 } })
    return (res ?? fallback) as T
  } catch (e) {
    console.error('Sanity fetch failed', e)
    return fallback
  }
}

export const getSettings = async (): Promise<any> => {
  const s = await q<any>(`*[_type=="settings"][0]`, null)
  return s ? { ...sampleSettings, ...Object.fromEntries(Object.entries(s).filter(([, v]) => v != null && v !== '')) } : sampleSettings
}

export const getVentures = () =>
  q<any[]>(`*[_type=="venture"]|order(order asc){..., "slug": slug.current}`, sampleVentures).then((r) => (r.length ? r : sampleVentures))

export const getVenture = async (slug: string) => (await getVentures()).find((v: any) => v.slug === slug) ?? null
export const getMilestones = () => q<any[]>(`*[_type=="milestone"]|order(year asc)`, sampleMilestones)

export const getPosts = (limit = 100) =>
  q<any[]>(`*[_type=="post" && defined(slug.current)]|order(date desc)[0...$limit]{_id, title_bn, title_en, excerpt_bn, excerpt_en, date, category, cover, "slug": slug.current, "words": length(pt::text(coalesce(body_bn, body_en)))}`, samplePosts.slice(0, limit), { limit })

export const getPost = (slug: string) =>
  q<any>(`*[_type=="post" && slug.current==$slug][0]{..., "slug": slug.current}`, samplePosts.find((p) => p.slug === slug) ?? null, { slug })

export const getMedia = (limit = 100) => q<any[]>(`*[_type=="mediaItem"]|order(date desc)[0...$limit]`, sampleMedia, { limit })

export const getPhotos = (limit = 200) => q<any[]>(`*[_type=="photo"]|order(date desc)[0...$limit]`, samplePhotos, { limit })

export function youtubeId(url?: string) {
  const m = (url || '').match(/(?:youtu\.be\/|youtube\.com\/(?:watch\?v=|embed\/|shorts\/|live\/))([A-Za-z0-9_-]{11})/)
  return m ? m[1] : ''
}
