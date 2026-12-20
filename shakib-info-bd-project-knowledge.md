# shakib.info.bd — Project Knowledge Base

> Everything an assistant or developer needs to keep working on Shakib Arafat's personal website.
> Last updated: 20 December 2026.

> **Update 20 Dec 2026:** Sanity was removed. There is no CMS: all content is in `content/*.json` and Claude edits it. Code is on GitHub (`shakibarafat75/portfolio`). Sections below that mention Sanity, `/studio` or the push failure are history. `CLAUDE.md` is the current source of truth.

---

## 1. Working with Shakib (read first)

- **Always explain in Bangla**, clearly and nicely. Code, commands and file names stay in English.
- Name spelling in Bangla: **সাকিব আরাফাত** (দন্ত্য স), never শাকিব. English: **Shakib Arafat**.
- Shakib is not a developer. Give step-by-step instructions, one action per line, and say what he will see on screen.
- A partner developer will handle deployment. Shakib wants all accounts (GitHub, Vercel, Sanity, Resend) owned by **him**, with the developer invited as a member. Never ask him for passwords.
- Timezone: Asia/Dhaka (UTC+6). Computer: Windows laptop.

---

## 2. What the site is

A personal + professional website for Shakib Arafat at **https://shakib.info.bd**.

- **Purpose:** equal weight on his personal story (writing, family, failures and wins) and his work as an entrepreneur.
- **Style chosen:** "Corporate / CEO profile" layout, looking like **joerogan.com**: near-black background, centered name in the header, condensed uppercase type, big full-bleed photo, thin outlined buttons, black-and-white photos.
- **Languages:** Bangla (default, at `/`) and English (at `/en`).
- **Content management:** Sanity admin panel at `/studio`.

### Design history (decisions already made, don't undo)
1. First a single-page HTML. Rejected ("not like this").
2. Then a custom WordPress theme, dark with an orange accent, later black/charcoal and white. Rejected: disliked the whole look, the dark style and **fonts that were too big**.
3. Final: **Next.js**, black like joerogan.com, with smaller, restrained type. Shakib explicitly picked "exactly like Joe Rogan, black". **WordPress is abandoned.**

---

## 3. Status (20 Dec 2026)

| Item | Status |
|---|---|
| Next.js code | ✅ Done, builds cleanly (`next build`), all routes return 200 |
| Local run on Shakib's laptop | ✅ Running at http://localhost:3000 |
| Domain `shakib.info.bd` | ✅ Bought (registrar not yet named) |
| GitHub repo `shakibarafat75/portfolio` | ⚠️ Created and **empty**. Code not pushed yet |
| Sanity project | ❌ Not created |
| Vercel deployment | ❌ Not done |
| Domain DNS → Vercel | ❌ Not done |
| Resend (contact form email) | ❌ Not done |
| Real content (photos, stories, posts) | ❌ Not added; site shows sample content |

### Why the GitHub push failed
Claude tried to push and got **HTTP 403**: the **Claude GitHub App is not installed** on the account.
Fix: install it at https://github.com/apps/claude/installations/select_target → choose `shakibarafat75` → **Only select repositories** → `portfolio` → Install.
Or re-link GitHub: https://claude.ai/customize/connectors?auth_start=github&auth_start_force=1
Fallback: upload the extracted files by hand at https://github.com/shakibarafat75/portfolio/upload

---

## 4. Locations

| What | Where |
|---|---|
| GitHub account | `shakibarafat75` |
| Repository | https://github.com/shakibarafat75/portfolio (empty, private/public as he set it) |
| Local project folder | `E:\TECHTIME LIMITED\2027\shakib-info-bd` |
| Local start script | `E:\TECHTIME LIMITED\2027\shakib-info-bd\start-website.bat` (double-click: checks Node, runs `npm install` if needed, copies `.env.example` → `.env.local`, runs `npm run dev`, opens the browser) |
| Local Node.js | v26.13.0 |
| Delivered files | `shakib-info-bd.zip` (code), `shakib-nextjs-setup-guide.md` (Bangla deploy guide, same as `README-বাংলা.md` in the repo) |

Push commands for the developer, once access exists:
```bash
cd shakib-info-bd
git init -b main
git add -A
git commit -m "Personal website: Next.js + Sanity"
git remote add origin https://github.com/shakibarafat75/portfolio.git
git push -u origin main
```

---

## 5. Tech stack

| Package | Version |
|---|---|
| next | 16.5.x (App Router, Turbopack) |
| react / react-dom | 19.3.x |
| sanity | 7.x (embedded Studio) |
| next-sanity | 13.5.x |
| @sanity/image-url | 2.x (`createImageUrlBuilder`) |
| @sanity/vision | 7.x |
| @portabletext/react | 8.x |
| styled-components | 6.x (Sanity peer dependency) |
| typescript | 7.x |

### Next.js 16 notes (things that differ from older versions)
- Middleware is now **`proxy.ts`** exporting `function proxy()`.
- Route `params` and `searchParams` are **Promises**: `const { lang } = await params`.
- Next ships its own docs in `node_modules/next/dist/docs/`. Check them before using an API you are unsure about.
- `cacheComponents` is **not** enabled, so `export const revalidate = 60` (ISR) works as before.
- Fonts load through a plain Google Fonts `<link>` in the layout, **not** `next/font/google`, so the build works without fetching fonts.
- Images use plain `<img>` with Sanity's image URL builder, not `next/image`.

---

## 6. Folder structure

```
shakib-info-bd/
├── app/
│   ├── [lang]/                  # bn | en (static params, dynamicParams=false at this level)
│   │   ├── layout.tsx           # root <html lang>, fonts, Header, Footer, metadata, revalidate=60
│   │   ├── page.tsx             # Home
│   │   ├── about/page.tsx
│   │   ├── ventures/page.tsx
│   │   ├── ventures/[slug]/page.tsx   # dynamicParams=true
│   │   ├── writing/page.tsx           # ?cat= filter (dynamic)
│   │   ├── writing/[slug]/page.tsx    # dynamicParams=true
│   │   ├── media/page.tsx
│   │   ├── gallery/page.tsx
│   │   ├── contact/page.tsx
│   │   └── not-found.tsx
│   ├── studio/
│   │   ├── layout.tsx           # separate root layout for Sanity Studio
│   │   └── [[...tool]]/page.tsx # NextStudio; shows a notice if no project ID
│   ├── api/contact/route.ts     # POST → Resend API (honeypot + 30s per-IP limit)
│   ├── globals.css              # all styles
│   ├── robots.ts, sitemap.ts, icon.svg
├── components/
│   ├── Header.tsx               # client; split nav, centered name, mobile menu, বাং/EN switch
│   ├── Footer.tsx
│   ├── Blocks.tsx               # VentureGrid, Timeline, PostRows, toMediaCards
│   ├── MediaGrid.tsx            # client; YouTube opens in a lightbox
│   ├── Gallery.tsx              # client; masonry + lightbox
│   ├── ContactForm.tsx          # client; posts JSON to /api/contact
│   ├── Prose.tsx                # Portable Text renderer
│   └── Icons.tsx                # SVG icons + Socials
├── lib/
│   ├── i18n.ts                  # Lang type, href(), pick(), num() (Bangla digits), fmtDate(), UI strings `t`
│   ├── content.ts               # Sanity client, GROQ queries, img(), youtubeId(), fallback logic
│   └── sample.ts                # sample/fallback content
├── sanity/
│   ├── env.ts                   # projectId, dataset, apiVersion, isSanityConfigured
│   └── schemaTypes/             # helpers.ts (bi()), settings.ts, content.ts, index.ts
├── sanity.config.ts             # Studio config, basePath /studio, custom desk structure
├── proxy.ts                     # language routing
├── next.config.ts               # images.remotePatterns: cdn.sanity.io
├── .env.example
├── start-website.bat            # local Windows helper (only on Shakib's laptop)
└── README-বাংলা.md              # Bangla deploy guide
```

---

## 7. Routing and languages

- `proxy.ts`: any path not starting with `/en`, `/api`, `/studio`, `/_next` or a file is **rewritten** to `/bn/...`. `/bn/...` **redirects** to the clean URL.
  - `shakib.info.bd/about` → Bangla · `shakib.info.bd/en/about` → English
- `href(lang, path)` in `lib/i18n.ts` builds the right link for each language.
- Bilingual fields are stored as `field_bn` / `field_en`. `pick(obj, 'field', lang)` returns the requested language, and **falls back to the other one if empty**.
- `num()` turns digits into Bangla digits on Bangla pages. `fmtDate()` gives Bangla month names.

---

## 8. Sanity content model

| Type | Fields |
|---|---|
| `settings` (singleton, id `settings`) | name, kicker, tagline (bn/en) · `heroImage` · `stats[]` {value, label_bn, label_en} · `portrait` · aboutShort, aboutBody (Portable Text), quote (bn/en) · email · phone · location (bn/en) · socials {facebook, youtube, instagram, linkedin, x} |
| `post` (লেখা) | title (bn/en, bn required) · slug · date · category (`life`, `thoughts`, `work`, `tarpor`) · cover · excerpt (bn/en) · body (bn/en) |
| `venture` (উদ্যোগ) | name · slug · tagline, summary, body (bn/en) · role · since · url · logo · cover · order |
| `milestone` (পথচলা) | year · title, text (bn/en) · kind (`win`, `lesson`, `life`) |
| `mediaItem` (মিডিয়া) | title (bn/en) · type (`video`, `press`, `interview`, `talk`) · url (YouTube auto-thumbnail and embed) · source · date · thumbnail |
| `photo` (গ্যালারি) | image · caption (bn/en) · date |

`bi(name, title, kind)` in `helpers.ts` creates a `_bn` and an `_en` field in one call.

### Fallback rules (`lib/content.ts`)
- **No Sanity project ID:** the whole site shows `lib/sample.ts`.
- **Sanity connected:**
  - `settings`: Sanity values merged over the sample (empty fields keep the sample text).
  - `venture`: if Sanity has none, the 4 sample ventures still show.
  - posts, milestones, media, photos: **empty** until real ones are added (sample posts and milestones never appear on the live site).
- Fetches use `next: { revalidate: 60 }`, so a published change appears within about 1 minute. A failed fetch logs an error and falls back.

---

## 9. Design system

| Token | Value |
|---|---|
| Background | `#0f0a0a` (warm near-black), `--bg-2` `#140e0e`, `--panel` `#1a1313` |
| Text | `#ede6df`, muted `#a39a93`, dim `#6f6661` |
| Lines | `rgba(237,230,223,.14)` |
| English headings / nav | **Oswald** (uppercase, wide letter-spacing) |
| English body | **Barlow** |
| Bangla headings | **Anek Bangla**, `font-stretch: 80%` (condensed) |
| Bangla body | **Hind Siliguri** |
| Buttons | 1px outline, uppercase, inverts on hover |
| Photos | grayscale, turn colour on hover |
| Max width | 1180px |

Home page order: hero (full-screen photo, name, tagline, two buttons) → stats strip → about split (portrait + text + quote) → ventures grid (4 columns) → journey timeline → latest writing (editorial rows) → media (if any) → gallery (if any) → contact call to action → footer ("Back to top").

Keep text sizes modest: Shakib said earlier designs had fonts that were too big.

---

## 10. Environment variables

```
NEXT_PUBLIC_SANITY_PROJECT_ID=      # from sanity.io/manage
NEXT_PUBLIC_SANITY_DATASET=production
RESEND_API_KEY=                     # resend.com (contact form)
CONTACT_TO_EMAIL=hello@shakib.info.bd
CONTACT_FROM_EMAIL=website@shakib.info.bd
```
Without `RESEND_API_KEY` the form returns an error and the page still shows the email address.

---

## 11. Deployment plan (for the partner developer)

1. Push the code to `shakibarafat75/portfolio` (section 4).
2. **Sanity:** create project `shakib`, dataset `production`. Add CORS origins `https://shakib.info.bd` and `https://www.shakib.info.bd` with **Allow credentials**. Add `http://localhost:3000` too for local Studio. Invite Shakib as Administrator.
3. **Vercel:** import the repo, set the env vars, deploy.
4. **Domain:** Vercel → Settings → Domains → add `shakib.info.bd` + `www`. Set the DNS records Vercel shows (usually A `@` → `76.76.21.21`, CNAME `www` → `cname.vercel-dns.com`). `.bd` registrars often need the registrar to set the records; Cloudflare nameservers are an alternative.
5. **Resend:** verify the domain (DNS records), create the API key, set it in Vercel, redeploy, send a test message.
6. In `/studio`: fill **সাইট সেটিংস** first, add the 4 ventures (so they come from Sanity), then journey, posts, media and photos.
7. Handover check: the site loads on https, Shakib can log in to `/studio`, the contact form delivers, and all accounts are in Shakib's name.

Developer brief to send:
```
Stack: Next.js 16 (App Router) + Sanity CMS (embedded studio at /studio). Bangla default at /, English at /en.
1. Push code to github.com/shakibarafat75/portfolio.
2. Create Sanity project, CORS https://shakib.info.bd (allow credentials), invite Shakib as Administrator.
3. Deploy on Vercel with env vars from .env.example.
4. Connect shakib.info.bd (+ www), confirm SSL.
5. Set up Resend so the contact form works; send a test.
6. Enter content in /studio.
All accounts must be owned by Shakib at handover.
```

---

## 12. Content already known (used in the sample data)

**Hero**
- Kicker: উদ্যোক্তা · লেখক · বাবা / Entrepreneur · Writer · Father
- Tagline: প্রযুক্তিকে মানুষের হাতের নাগালে আনার চেষ্টা করি। আর অবসরে লিখি জীবনের ছোট ছোট মুহূর্তের গল্প।
- Stats: **64** জেলায় ডিস্ট্রিবিউশন · **5+** টেক ব্র্যান্ড · **4** নিজের উদ্যোগ (all editable)

**Ventures**

| Name | Link | Notes |
|---|---|---|
| Techtime | techtime.com.bd | Founded Dec 2024; nationwide distribution through a partner network in two years; brands MOVR, Recci, Motorola, Black Shark, Xiaomi. Shakib is Founder & Managing Director of Techtime Business Solutions Limited |
| MOVR | movr.store | Own lifestyle tech brand |
| TechShaheb | techshaheb.com | Tech reviews in Bangla and English |
| buyo.bd | buyo.bd | Online gadget store |

Role fields were left empty on purpose. Possible additions Shakib has mentioned elsewhere: **Farmvaly Bangladesh** (agriculture/exports venture he founded).

**Background for the About page and journey** (as Shakib has stated it)
- About 20 years in sales, retail and distribution, with leadership roles at Samsung Electronics, LG Mobile, Smart Technologies and Excel Telecom (Nokia distribution).
- Earlier founder/co-founder and MD of Salextra Limited (salextra.com). Lost the company on 15 May 2024, then started Techtime in December 2024. This is the "started over from zero" story; the sample milestone for it still has the year as "—".
- Met his wife **Nusrat Jahan** about 22 years ago (he was 21, she was 18). Three daughters.
- His late mother (আম্মা) died about 12 years ago and is the centre of his inspiration. He and his younger brother **Rony** try to keep the promises they made to her.
- He writes life-moment pieces: **"আমার মা"** and the serialized **"তারপর"** (also the name of his Facebook writing page).

**Sample milestones** (replace in Studio): 2004 meeting his life partner · "—" starting over from zero · 2024 Techtime begins · 2026 nationwide distribution.

**Sample posts** (replace in Studio): `amar-ma` "আমার মা" · `tarpor-1` "তারপর — পর্ব ১" · `starting-over` "শূন্য থেকে আবার শুরু".

**Contact:** email `hello@shakib.info.bd` (assumed; the mailbox must exist), location বাংলাদেশ / Bangladesh, phone not set.

---

## 13. Still needed from Shakib

- A large landscape **cover photo** (dark background works best) and a **portrait**
- Logos for Techtime, MOVR, TechShaheb, buyo.bd
- Full About story and the **year of starting over**
- First real posts ("আমার মা", "তারপর" episodes)
- Gallery photos, YouTube or press links
- Social links; which email receives form messages; whether to show a phone number
- Domain registrar name

---

## 14. Known limits and ideas for later

- The contact form's rate limit is in memory, so it resets on each serverless cold start. Fine for a personal site.
- No full-text search; the writing page has category filters only.
- Possible next steps: newsletter signup, an RSS feed for writing, OG images generated per post, a Farmvaly venture entry, real photos replacing the placeholder "S" hero.
- To check the build locally: `npm run build`. To run: `npm run dev` or double-click `start-website.bat`.
