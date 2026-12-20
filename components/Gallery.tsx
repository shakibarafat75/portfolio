'use client'
import { useEffect, useState, useCallback } from 'react'

type Item = { thumb: string; full: string; caption?: string }

export default function Gallery({ items }: { items: Item[] }) {
  const [i, setI] = useState<number | null>(null)
  const close = useCallback(() => setI(null), [])
  const step = useCallback((d: number) => setI((v) => (v === null ? v : (v + d + items.length) % items.length)), [items.length])
  useEffect(() => {
    if (i === null) return
    const k = (e: KeyboardEvent) => { if (e.key === 'Escape') close(); if (e.key === 'ArrowRight') step(1); if (e.key === 'ArrowLeft') step(-1) }
    document.addEventListener('keydown', k); document.body.style.overflow = 'hidden'
    return () => { document.removeEventListener('keydown', k); document.body.style.overflow = '' }
  }, [i, close, step])
  return (
    <>
      <div className="gallery">
        {items.map((it, n) => (
          <button key={n} onClick={() => setI(n)} aria-label={it.caption || 'photo'}><img src={it.thumb} alt={it.caption || ''} loading="lazy" /></button>
        ))}
      </div>
      {i !== null && (
        <div className="lightbox" onClick={(e) => e.target === e.currentTarget && close()}>
          <button className="x" onClick={close} aria-label="Close">×</button>
          <button className="prev" onClick={() => step(-1)} aria-label="Previous">‹</button>
          <figure><img src={items[i].full} alt={items[i].caption || ''} />{items[i].caption ? <figcaption>{items[i].caption}</figcaption> : null}</figure>
          <button className="next" onClick={() => step(1)} aria-label="Next">›</button>
        </div>
      )}
    </>
  )
}
