'use client'
import { useEffect, useState } from 'react'
import { Icon } from './Icons'

export type MediaCard = { key: string; title: string; type: string; source?: string; date?: string; url?: string; yt?: string; thumb?: string }

export default function MediaGrid({ items }: { items: MediaCard[] }) {
  const [video, setVideo] = useState<string | null>(null)
  useEffect(() => {
    if (!video) return
    const k = (e: KeyboardEvent) => e.key === 'Escape' && setVideo(null)
    document.addEventListener('keydown', k); document.body.style.overflow = 'hidden'
    return () => { document.removeEventListener('keydown', k); document.body.style.overflow = '' }
  }, [video])
  return (
    <>
      <div className="media-grid">
        {items.map((m) => {
          const inner = (
            <>
              <div className="thumb" style={m.thumb ? { backgroundImage: `url(${m.thumb})` } : undefined}>
                {m.yt ? <div className="play"><span><Icon name="play" /></span></div> : null}
              </div>
              <div className="meta label">{[m.type, m.source, m.date].filter(Boolean).join(' · ')}</div>
              <h3>{m.title}</h3>
            </>
          )
          return m.yt ? (
            <a key={m.key} className="mcard" href={m.url} onClick={(e) => { e.preventDefault(); setVideo(m.yt!) }}>{inner}</a>
          ) : (
            <a key={m.key} className="mcard" href={m.url || '#'} target="_blank" rel="noopener noreferrer">{inner}</a>
          )
        })}
      </div>
      {video && (
        <div className="lightbox" onClick={(e) => e.target === e.currentTarget && setVideo(null)}>
          <button className="x" onClick={() => setVideo(null)} aria-label="Close">×</button>
          <iframe src={`https://www.youtube-nocookie.com/embed/${video}?autoplay=1`} allow="autoplay; encrypted-media; picture-in-picture" allowFullScreen title="video" />
        </div>
      )}
    </>
  )
}
