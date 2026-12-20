import { PortableText, type PortableTextComponents } from '@portabletext/react'
import { img } from '@/lib/content'

const components: PortableTextComponents = {
  types: {
    image: ({ value }) => {
      const src = img(value, 1400)
      if (!src) return null
      return (<figure><img src={src} alt={value.caption || ''} loading="lazy" />{value.caption ? <figcaption>{value.caption}</figcaption> : null}</figure>)
    },
  },
  marks: {
    link: ({ value, children }) => <a href={value?.href} target="_blank" rel="noopener noreferrer">{children}</a>,
  },
}

export default function Prose({ value }: { value: any[] }) {
  if (!value?.length) return null
  return <div className="prose"><PortableText value={value} components={components} /></div>
}
