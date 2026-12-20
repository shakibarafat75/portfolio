import type { MetadataRoute } from 'next'
import { site } from '@/lib/content'

export default function sitemap(): MetadataRoute.Sitemap {
  const pages = ['', '/about', '/ventures', '/writing', '/media', '/gallery', '/contact']
  const paths = [...pages, ...site.ventures.map((v) => `/ventures/${v.slug}`), ...site.posts.map((p) => `/writing/${p.slug}`)]
  return paths.flatMap((p) => [{ url: `${site.url}${p || '/'}` }, { url: `${site.url}/en${p}` }])
}
