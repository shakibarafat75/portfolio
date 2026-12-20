@AGENTS.md

# shakib.info.bd — how to work on this project

Personal website of **Shakib Arafat (সাকিব আরাফাত)**. Next.js 16 (App Router), frontend only.
Bangla is the default language at `/`, English is at `/en`.
More background (design history, people, domain): `shakib-info-bd-project-knowledge.md`.

## Shakib's rules (always follow)

1. **No CMS.** Shakib updates the website only by asking Claude. Claude edits the files.
2. **No backend.** Only the Next.js frontend. The one exception is the contact form route (`app/api/contact`).
3. **All text lives in JSON, never in components.**
   - `content/bn.json` → every Bangla text
   - `content/en.json` → every English text (same keys as `bn.json`)
   - `content/site.json` → things that are the same in both languages: links, email, image paths, dates, order
   - When adding text, add the key to **both** `bn.json` and `en.json`. An empty English value falls back to Bangla.
   - Never hardcode Bangla or English words inside `.tsx` files.
4. **Keep it simple and maintainable.** No new libraries unless truly needed. No over-engineering. Small, readable components.
5. **Never break what exists.** Keep the current look and feel (black, Joe Rogan–style layout, small restrained type). New features must not change existing pages unless asked.
6. **Never push without permission.** Work locally, run `npm run build` to check, then end with one short question:
   "লাইভ করে দেব?" (Should I deploy it?). Push only after Shakib says yes.
   Pushing to `main` on GitHub (`shakibarafat75/portfolio`) makes Vercel deploy automatically.
7. **Git is Claude's job.** Commit with clear messages. Never commit `.env*` files except `.env.example`.
8. **Third-party integrations** (Resend email, etc.) are not set up yet. They will be made working later, one by one, when Shakib asks.
9. **Talk like to a non-developer.** Short and simple. Less is more. When Shakib must do something, give one step per line and say what he will see.
10. **Language when talking to Shakib:** write Bangla in Bangla script (বাংলা), never Banglish (Bangla in English letters), even when Shakib writes in Banglish. English words and English sentences stay in English.
11. **Mobile-friendly is a must.** Most visitors use phones. Every change must look right on mobile (about 375px wide) as well as desktop. Shakib checks on his phone.
12. **Never leave the UI broken or half done.** Finish every change fully. If any CSS or layout is broken anywhere, fix it before asking to deploy.
13. **Photos:** Shakib sends new photos when he wants a change; Claude does the rest (resize with sharp from node_modules, save in public/images, update site.json). Photos stay in full color and are never cropped (keep the aspect ratio). Hover effect: slow zoom inside a thin light frame (.frame / .gallery in globals.css).
   Name spelling: সাকিব আরাফাত (দন্ত্য স), Shakib Arafat.

## Where things are

| What | Where |
|---|---|
| Name, tagline, about story, stats, quote | `content/bn.json` / `content/en.json` → `profile` |
| Page intro lines | `…json` → `pages` |
| Menu words, buttons, form labels, months | `…json` → `ui` |
| Career summary (home, after the cover) | `site.json` → `career`: id, from, to (empty = Present), url, brands, stories [{ id, image }] (newest first). Text in `…json` → `career.<id>`: company, stories.<storyId> { title, text }, achievements [ ]. Add as many stories as needed; a story without an image shows text only |
| Ventures | `site.json` → `ventures` (slug, name, url, logo, cover) + `…json` → `ventures.<slug>` (tagline, summary, role, body) |
| Journey / timeline | `site.json` → `milestones` (id, year, kind: `win` / `life` / `lesson`) + `…json` → `milestones.<id>` |
| Writing (blog posts) | `site.json` → `posts` (slug, date, category, cover) + `…json` → `posts.<slug>` (title, excerpt, body) |
| Media (YouTube / press) | `site.json` → `media` (id, type: `video`/`press`/`interview`/`talk`, url, source, date, thumbnail) + `…json` → `media.<id>` (title) |
| Gallery | `site.json` → `photos` (id, src) + `…json` → `photos.<id>` (caption) |
| Photos and logos | put files in `public/images/`, refer to them as `/images/file.jpg` |
| Email, phone, social links | `site.json` |
| Styles | `app/globals.css` |

### Long text (about story, post body, venture body)
An array of paragraphs. Special lines:
- `"## Heading"` → heading, `"### Small heading"` → small heading
- `"![caption](/images/photo.jpg)"` → photo with caption

### Adding a new blog post
1. Add `{ "slug", "date": "YYYY-MM-DD", "category", "cover": "" }` to `site.json` → `posts`.
2. Add `posts.<slug>` with `title`, `excerpt`, `body` to `bn.json` and `en.json`.
Categories: `life`, `thoughts`, `work`, `tarpor` (labels in `ui.categories`).

## Code map

- `lib/content.ts` — reads the JSON files and joins them per language (`getDict`, `getVentures`, `getPosts`, …)
- `lib/i18n.ts` — languages, links (`href`), Bangla digits (`num`), dates (`fmtDate`)
- `proxy.ts` — makes `/` show Bangla and `/en` show English
- `components/` — Header, Footer, Blocks (venture grid, timeline, post list), Prose, Gallery, MediaGrid, ContactForm
- `app/[lang]/…` — pages

## Checks before asking to deploy
- `npm run build` must pass.
- Look at the changed page in Bangla and English, on desktop and on mobile (375px). Nothing may overflow, overlap or be cut off.

## Installed skills (`.claude/skills/`)
- `frontend-design` (Anthropic) — design quality for new UI
- `vercel-react-best-practices` (Vercel) — React / Next.js code quality and speed
- `web-design-guidelines` (Vercel) — UI, accessibility and UX review
- `next-performance` (Next.js team) — finding why something is slow

Use them only in a way that keeps the current look (rule 5).
