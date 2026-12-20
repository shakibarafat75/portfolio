@AGENTS.md

# shakib.info.bd — how to work on this project

Personal website of **Shakib Arafat (সাকিব আরাফাত)**. Next.js 16 (App Router), frontend only.
Bangla is the default language at `/`, English is at `/en`.
More background (design history, people, domain): `shakib-info-bd-project-knowledge.md`.

## Shakib's rules (always follow)

1. **Two ways to edit content:** Shakib edits it himself in the CMS at `/admin` (Decap CMS, GitHub login), or asks Claude to edit the files. The CMS saves straight to GitHub `main`, so **always run `git pull` before starting any work**, or local files will be out of date.
2. **No backend.** Only the Next.js frontend. The exceptions are the contact form route (`app/api/contact`) and the CMS login routes (`app/api/auth`).
3. **All text lives in JSON, never in components.** Bangla and English are kept separate.
   - `content/bn.json` / `content/en.json` → profile, page intro lines and all UI words (same keys in both)
   - `content/site.json` → email, phone, social links, main photos
   - `content/career.json`, `ventures.json`, `milestones.json`, `posts.json`, `media.json`, `photos.json` → lists; each item has shared fields plus a `bn` block and an `en` block of text
   - An empty English value falls back to Bangla.
   - Never hardcode Bangla or English words inside `.tsx` files.
   - **When the content shape changes, also update `public/admin/config.yml`**, or the CMS will drop or not show the new fields.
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
13. **Photos:** Shakib sends new photos when he wants a change; Claude does the rest (resize with sharp from node_modules, save in public/images, update the JSON). Photos Shakib uploads through the CMS go to `public/images/uploads` unresized; resize big ones when you see them. Photos stay in full color and are never cropped (keep the aspect ratio). Hover effect: slow zoom inside a thin light frame (.frame / .gallery in globals.css).
   Name spelling: সাকিব আরাফাত (দন্ত্য স), Shakib Arafat.

## Where things are

| What | Where |
|---|---|
| Name, tagline, about story, quote | `content/bn.json` / `content/en.json` → `profile` |
| Page intro lines | `bn.json` / `en.json` → `pages` |
| Menu words, buttons, form labels, months | `bn.json` / `en.json` → `ui` |
| Career summary (home, after the cover) | `career.json` → items: id, from, to (empty = Present), url (company website), logo, brands [{ name, logo, url }], stories [{ image, bn: {title, text}, en: {…} }], bn/en: { company, achievements [] }. Newest first |
| Ventures | `ventures.json` → items: slug, name, since, url, logo, cover, bn/en: { tagline, summary, role, body } |
| Journey / timeline | `milestones.json` → items: year, kind (`win`/`life`/`lesson`), bn/en: { title, text } |
| Writing (blog posts) | `posts.json` → items: slug, date, category, cover, bn/en: { title, excerpt, body } |
| Media (YouTube / press) | `media.json` → items: type (`video`/`press`/`interview`/`talk`), url, source, date, thumbnail, bn/en: { title } |
| Gallery | `photos.json` → items: src, bn/en: { caption } |
| Email, phone, social links, cover and portrait | `site.json` |
| Photos and logos | `public/images/` (CMS uploads: `public/images/uploads/`), referred to as `/images/…` |
| CMS settings | `public/admin/config.yml` (fields), `public/admin/index.html`, login: `app/api/auth` |
| Styles | `app/globals.css` |

### Long text (about story, post body, venture body)
One text. Paragraphs are separated by an empty line. Special paragraphs:
- `## Heading` → heading, `### Small heading` → small heading
- `![caption](/images/photo.jpg)` → photo with caption

### Adding a new blog post
Add an item to `posts.json` with slug, date (`YYYY-MM-DD`), category, cover, and `bn` / `en` blocks (title, excerpt, body).
Categories: `life`, `thoughts`, `work`, `tarpor` (labels in `ui.categories`).

### CMS (Decap) setup
- Opens at `/admin`. Login with GitHub through our own routes `/api/auth` and `/api/auth/callback`.
- Needs a GitHub OAuth App (callback URL `https://www.shakib.info.bd/api/auth/callback` — www is the main domain; the bare domain redirects to it) and these Vercel Environment Variables: `OAUTH_GITHUB_CLIENT_ID`, `OAUTH_GITHUB_CLIENT_SECRET`.
- On this computer: run `npx decap-server` and open http://localhost:3000/admin to edit local files without GitHub.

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
