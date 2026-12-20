import type { MetadataRoute } from 'next'
import { getPosts, getVentures } from '@/lib/content'

export const revalidate = 3600

export default async function sitemap(): Promise<MetadataRoute.Sitemap> {
  const base = 'https://shakib.info.bd'
  const pages = ['', '/about', '/ventures', '/writing', '/media', '/gallery', '/contact']
  const [posts, ventures] = await Promise.all([getPosts(), getVentures()])
  const paths = [...pages, ...ventures.map((v: any) => `/ventures/${v.slug}`), ...posts.map((p: any) => `/writing/${p.slug}`)]
  return paths.flatMap((p) => [{ url: `${base}${p || '/'}` }, { url: `${base}/en${p}` }])
}
