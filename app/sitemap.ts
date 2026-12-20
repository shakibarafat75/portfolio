import type { MetadataRoute } from 'next'
import { site, ventureSlugs, postSlugs } from "@/lib/content"

export default function sitemap(): MetadataRoute.Sitemap {
  const pages = ['', '/about', '/ventures', '/writing', '/media', '/gallery', '/contact']
  const paths = [...pages, ...ventureSlugs().map((s) => `/ventures/${s}`), ...postSlugs().map((s) => `/writing/${s}`)]
  return paths.flatMap((p) => [{ url: `${site.url}${p || '/'}` }, { url: `${site.url}/en${p}` }])
}
