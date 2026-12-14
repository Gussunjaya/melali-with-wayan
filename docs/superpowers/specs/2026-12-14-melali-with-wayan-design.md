# Melali With Wayan — Design Doc (pre-build)

Status: awaiting owner approval · Date: 2026-12-14
Source brief: "MASTER EXECUTION PROMPT — MELALI WITH WAYAN" (sections A–J). This doc does not restate the brief; it records intent, the calls made on top of it, and what is left to the builder. Where this doc and the brief disagree, ask before building.

## 1. Intent & why
Wayan is a Ubud-based private driver/guide with one Suzuki APV. Today tourists reach drivers through agencies and marketplaces that take a cut and hide the person. The site exists to turn international tourists (mostly on mobile, often arriving from Meta Ads) into **direct WhatsApp conversations with Wayan** — each one arriving as a clean, structured quote request so Wayan can reply with a price fast.

Success = a tourist lands on any of `/tours`, `/custom-tour`, `/airport-transfer`, understands the offer above the fold, trusts it, and taps WhatsApp with a complete message in under a minute.

## 2. Goals, non-goals, anti-goals
- **Goals:** brief §B "Must-Have MVP Features" 1–8, in English, static, free to host on Cloudflare Pages.
- **Non-goals:** brief §B "Strict Non-Goals" (no auth, payments, DB/CMS, price calculator, availability calendar, language switcher).
- **Anti-goals (fails even if it "works"):**
  - Looks like a generic AI/SaaS template or a cluttered stock travel site.
  - Feels like an agency rather than one trustworthy person.
  - Any fixed price, or wording that implies an instant booking/confirmation.
  - A placeholder portrait shipped to production as if it were Wayan (see §5).
  - Sticky WhatsApp button covering a form's submit button on mobile.

## 3. Constraints
- Next.js App Router, `output: 'export'`, `images.unoptimized`, TS strict, npm, Tailwind, Framer Motion, lucide-react, zod, vitest (brief §C).
- Editable content only in `src/data/`, pure logic in `src/lib/`, UI in `src/components/` (brief §C/§D).
- Sandbox has no network by default: dependency install, image download, and `git push` run with explicit permission.
- Playwright **MCP is not installed**; QA uses Playwright via npm (`@playwright/test` / script) against the built `out/` served locally — owner approved this.

## 4. Approaches considered
**A. How images are sourced** (owner delegated the call)
1. *Unsplash photos downloaded into `public/images/` and resized to WebP* — real Bali places, free commercial license, fast, no hotlinking. Downside: stock, not Wayan's own. **← chosen**
2. AI-generated scenes — fully tailored, but risks looking fake on a trust-driven site. Rejected.
3. Wait for owner photos — most authentic, blocks the build. Deferred: slots are ready for replacement.

**B. Form handling** (builder call)
1. *Plain React state + zod schemas in `src/lib/validation.ts`* — zero extra deps, enough for 3 small forms. **← chosen**
2. react-hook-form + zod resolver — nicer at scale, overkill here and adds bundle weight to ad landing pages.

**C. Project location** (builder call)
- Scaffold **at the workspace root** (`Projek web/`) which becomes the git repo for `melali-with-wayan`, rather than a nested subfolder. `Logo.jpeg` moves to `public/images/brand/`.

## 5. Decisions made (owner = "follow your pick")
**Photography**
- Destination/hero/tour images: curated Unsplash photos per destination (Tegallalang, Campuhan Ridge, Tirta Empul, Lempuyang, Tegenungan, Uluwatu, Ulun Danu Beratan, Tanah Lot, etc.), stored locally, fixed aspect ratios (CLS-safe), credits listed in `public/images/CREDITS.md`.
- **Wayan portrait & guest gallery:** a neutral stock portrait / guest photos, each marked `// PLACEHOLDER — replace with real photo before launch` in `src/data/`, and listed in AGENTS.md owner checklist. Testimonials are clearly-marked sample content.
- Suzuki APV: stock photo of a similar MPV until a real photo of Wayan's car is provided.

**Visual identity (owner delegated; full spec goes in DESIGN.md)**
Derived from the existing logo so brand and site match:
| Token | Role | Direction |
|---|---|---|
| `paper` | page background | warm rice-paper cream (~#F5EEE2), never pure white |
| `paper-deep` | alternate sections/cards | slightly deeper sand (~#EBE1D0) |
| `ink` | text, header, footer | deep Balinese night navy (~#16263A), from logo lettering |
| `senja` | primary accent / highlights | sunset terracotta-orange (~#C9652A), from logo sky; AA-checked on paper for text use, darker shade for small text |
| `segara` | secondary accent / route indicator "good" | deep sea teal (~#2C6E69), from logo waves |
| `kamboja` | sparse decorative accent | frangipani gold (~#E2B65A), never for text |
| `whatsapp` | WA buttons only | WhatsApp green, darkened for AA contrast |
- Typography: **Fraunces** (editorial serif, display/headlines) + **Plus Jakarta Sans** (body/UI; Indonesian-designed — a quiet local nod). Loaded via `next/font`.
- Look: boutique-hospitality editorial — full-bleed photo heroes with gradient overlays tuned for AA, asymmetric layouts, generous whitespace, subtle paper grain; no neon/purple gradients, no row-of-three icon boxes.
- Logo: circular badge used in header (small) and footer/About (larger); wordmark in Fraunces beside it.

**Business-logic calls (filling gaps in the brief)**
- *Route Zone Indicator* (`route-zones.ts`): zones are `ubud-central`, `south-uluwatu`, `east-karangasem`, `north-bedugul`, `west-tanah-lot`. Ubud is the hub, adjacent to all others; `west`↔`south` and `west`↔`north` are also adjacent. Result levels:
  - 0 selected → neutral prompt.
  - 1 zone → **"Great single-day flow"** (segara).
  - 2 adjacent zones → **"Doable in one Full Day"** (kamboja); if Half-Day chosen, suggest Full-Day.
  - non-adjacent pair (e.g. east + south-uluwatu, east + west) or 3+ zones → **"Covers multiple regions — consider a Full-Day or Multi-Day itinerary with Wayan"** (senja).
  - Multi-day selection softens the warning ("Wayan will help split these across your days").
- *Multi-Day:* 2–14 consecutive days; destinations are one shared pool (not per-day planning) — Wayan splits them in chat. Keeps the builder simple.
- *Capacity rules:* exactly as brief §E (airport: `pax > 4 || (pax >= 4 && luggage >= 4)`; day tour: `pax > 5`). Advisories never block submission. Pax input range 1–8, luggage 0–12.
- *WhatsApp:* placeholder number `6281234567890` in `site-config.ts`, loudly commented. Messages use plain text + simple bullets (no markdown that WA renders oddly), encoded with `encodeURIComponent`.
- *Sticky WA CTA:* hidden on mobile while any form's submit area is in the viewport (IntersectionObserver); hidden on desktop where the header CTA suffices.
- *SEO:* canonical base from `NEXT_PUBLIC_SITE_URL` (fallback placeholder domain); `sitemap.ts`/`robots.ts` use `export const dynamic = 'force-static'` for static export.
- *Meta Pixel:* `next/script` loader rendered only when the env var is set; event helpers no-op otherwise.

## 5b. Owner change (approved 2026-12-14): two-step forms + email copy of every lead
Scope change agreed with the owner — relaxes the brief's "no backend" only via a free third-party form relay; the site stays 100% static.
- **Every inquiry** (package, custom tour, airport transfer, and a new general form on `/contact`) is two steps: **[1] trip details** (with live WA preview) → **Next** → **[2] Your details**: `Name` (required) + `WhatsApp number` and/or `Email` (**at least one required**) → **Open WhatsApp** / **Copy Message**.
- **WhatsApp message includes the guest's name only** — never their phone or email.
- **Email copy** of the full submission (all trip fields + name + phone/email + page + UTM) goes to the owner's inbox (gussunn14@gmail.com) via **Web3Forms** (free tier ~250/month). The destination address lives only in the Web3Forms account — never in site code.
- Access key from `NEXT_PUBLIC_WEB3FORMS_ACCESS_KEY` (public by design). Unset → email step silently skipped; WhatsApp still works.
- **WhatsApp opens immediately** on click; the email is sent in the background (`fetch` with `keepalive`) so iOS popup blocking can't hit, and an email failure never blocks WhatsApp. Copy Message also triggers the email.
- One-line privacy note under step 2: "We only use your details to reply to your inquiry." Honeypot field for spam.
- Approaches considered: Web3Forms (chosen: simplest, no account linking, generous free tier) vs Formspree (50/month too low for ad traffic) vs EmailJS (requires linking Gmail + templates).

## 6. Left to the builder
Exact hex values after contrast checks, spacing scale, motion timings, section ordering within pages, copywriting, the final list of 6–8 tour packages and ~25 destinations, component internals, test case design. Latest stable Next.js/Tailwind versions are confirmed via Context7 (or official docs) at scaffold time.

## 7. Delivery
Phases 1–6 exactly as brief §H, one commit + push per phase, verification output shown before each commit. This doc is committed with Phase 1.
