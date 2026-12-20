/**
 * Shows a long text. Paragraphs are separated by an empty line.
 *   "## Heading"                 → heading
 *   "### Small heading"          → smaller heading
 *   "![caption](/images/x.jpg)"  → photo with caption
 *   anything else                → normal paragraph
 */
export default function Prose({ value }: { value?: string }) {
  const blocks = (value || '').split(/\n\s*\n/).map((b) => b.trim()).filter(Boolean)
  if (!blocks.length) return null
  return (
    <div className="prose">
      {blocks.map((line, i) => {
        if (line.startsWith('### ')) return <h3 key={i}>{line.slice(4)}</h3>
        if (line.startsWith('## ')) return <h2 key={i}>{line.slice(3)}</h2>
        const imgMatch = line.match(/^!\[(.*)\]\((.+)\)$/)
        if (imgMatch)
          return (
            <figure key={i}>
              <img src={imgMatch[2]} alt={imgMatch[1]} loading="lazy" />
              {imgMatch[1] ? <figcaption>{imgMatch[1]}</figcaption> : null}
            </figure>
          )
        return <p key={i}>{line}</p>
      })}
    </div>
  )
}
