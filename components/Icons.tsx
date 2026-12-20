const paths: Record<string, string> = {
  youtube: 'M22 8.2a3 3 0 0 0-2.1-2.1C18 5.6 12 5.6 12 5.6s-6 0-7.9.5A3 3 0 0 0 2 8.2 31 31 0 0 0 1.6 12a31 31 0 0 0 .4 3.8 3 3 0 0 0 2.1 2.1c1.9.5 7.9.5 7.9.5s6 0 7.9-.5a3 3 0 0 0 2.1-2.1c.4-1.2.4-3.8.4-3.8s0-2.6-.4-3.8zM10 15V9l5.2 3z',
  facebook: 'M14 8h3V4h-3a4 4 0 0 0-4 4v3H7v4h3v6h4v-6h3l1-4h-4V8z',
  linkedin: 'M4 9h4v12H4zM6 3a2 2 0 1 1 0 4 2 2 0 0 1 0-4zM10 9h4v2c.6-1.1 2-2.2 4-2.2 3.5 0 4 2.3 4 5.2v7h-4v-6c0-1.5 0-3.3-2-3.3s-2.3 1.6-2.3 3.2V21h-3.7z',
  x: 'M17.7 3h3.1l-6.8 7.8L22 21h-6.3l-4.9-6.4L5.2 21H2.1l7.3-8.3L2 3h6.4l4.4 5.9zm-1.1 16.2h1.7L7.5 4.7H5.6z',
}
export function Icon({ name }: { name: string }) {
  if (name === 'instagram')
    return (<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" aria-hidden><rect x="3" y="3" width="18" height="18" rx="5" /><circle cx="12" cy="12" r="4" /><circle cx="17.5" cy="6.5" r="1" fill="currentColor" /></svg>)
  if (name === 'play') return (<svg viewBox="0 0 24 24" width="20" height="20" fill="currentColor" aria-hidden><path d="M8 5v14l11-7z" /></svg>)
  if (name === 'menu') return (<svg viewBox="0 0 24 24" width="26" height="26" fill="none" stroke="currentColor" strokeWidth="1.6" aria-hidden><path d="M3 7h18M3 12h18M3 17h18" /></svg>)
  if (name === 'close') return (<svg viewBox="0 0 24 24" width="26" height="26" fill="none" stroke="currentColor" strokeWidth="1.6" aria-hidden><path d="M5 5l14 14M19 5L5 19" /></svg>)
  return (<svg viewBox="0 0 24 24" fill="currentColor" aria-hidden><path d={paths[name] || ''} /></svg>)
}

export function Socials({ socials }: { socials?: Record<string, string> }) {
  const list = ['youtube', 'instagram', 'facebook', 'linkedin', 'x'].filter((k) => socials?.[k])
  if (!list.length) return null
  return (
    <div className="socials">
      {list.map((k) => (
        <a key={k} href={socials![k]} target="_blank" rel="noopener noreferrer" aria-label={k}><Icon name={k} /></a>
      ))}
    </div>
  )
}
