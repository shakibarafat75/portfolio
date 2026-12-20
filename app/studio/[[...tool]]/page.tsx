import { NextStudio } from 'next-sanity/studio'
import config from '@/sanity.config'
import { isSanityConfigured } from '@/sanity/env'

export const dynamic = 'force-static'
export { metadata, viewport } from 'next-sanity/studio'

export default function StudioPage() {
  if (!isSanityConfigured) {
    return (
      <div style={{ fontFamily: 'system-ui, sans-serif', padding: 40, maxWidth: 640, margin: '0 auto', lineHeight: 1.7 }}>
        <h1>অ্যাডমিন প্যানেল এখনো চালু হয়নি</h1>
        <p>Vercel-এ <code>NEXT_PUBLIC_SANITY_PROJECT_ID</code> বসিয়ে আবার Deploy করুন। ধাপগুলো গাইডে লেখা আছে।</p>
      </div>
    )
  }
  return <NextStudio config={config} />
}
