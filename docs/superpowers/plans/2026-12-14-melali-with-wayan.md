# Melali With Wayan Implementation Plan

> **For agentic workers:** REQUIRED SUB-SKILL: Use superpowers:executing-plans (owner-supplied method: one phase at a time, verify → commit → push per phase). Steps use checkbox (`- [ ]`) syntax for tracking.

**Goal:** A 6-page, English-only, static Next.js site that turns Bali tourists into structured WhatsApp quote requests to Wayan.

**Architecture:** Next.js App Router with `output: 'export'`, deployed as static files to Cloudflare Pages. Editable content in `src/data/`, pure tested logic in `src/lib/`, UI in `src/components/`. No backend; every conversion is a `wa.me` link or a copied message.

**Tech Stack:** Next.js (latest stable, App Router), TypeScript strict, Tailwind CSS (v4 CSS-first tokens), Framer Motion, lucide-react, zod, vitest + jsdom, Playwright (npm) for QA.

**Spec:** `docs/superpowers/specs/2026-12-14-melali-with-wayan-design.md` + the master brief (sections A–J). Read both.

## Global Constraints
- `next.config.ts`: `output: 'export'`, `images: { unoptimized: true }`, `trailingSlash: true` (clean static paths on Cloudflare Pages).
- TypeScript `strict: true`; no `any` (ESLint `@typescript-eslint/no-explicit-any: error`).
- Package manager: npm. Install/downloads/push need network permission.
- 100% English UI copy; zero fixed prices; no auth, payment, cart, DB, CMS, calendar, language switcher.
- Phone number, tours, socials, FAQs only in `src/data/`; never hardcoded in components.
- External links: `target="_blank" rel="noopener noreferrer"`.
- Placeholder content (WA number `6281234567890`, Wayan portrait, APV photo, testimonials, gallery) carries `// PLACEHOLDER` comment and is listed in AGENTS.md owner checklist.
- Animations respect `prefers-reduced-motion` (Framer `MotionConfig reducedMotion="user"`).
- Every phase ends: run its checks → `git add -A` → Conventional Commit → `git push origin main` (never `--force`) → `git log --oneline -n 5`.
- **Owner change (spec §5b):** all 4 inquiry forms are two-step (trip details → Your details: name required + WhatsApp number and/or email, ≥1). WA message carries name only. Full submission emailed via Web3Forms (`NEXT_PUBLIC_WEB3FORMS_ACCESS_KEY`, no-op when unset), sent in background with `keepalive`; WhatsApp opens synchronously and never waits on/depends on email.

## Review Focus
1. **Date strings shifting a day** (`new Date('2026-12-20')` is UTC → shows 19 Dec in the US). Expect the guest's picked date verbatim. → `formatDisplayDate` parses `YYYY-MM-DD` manually; test in Task 2.2.
2. **Special characters / emoji / newlines in notes or hotel names** (`&`, `#`, `?`, `🌴`, line breaks) breaking the `wa.me` URL. Expect them intact in WhatsApp. → round-trip decode test in Task 2.2.
3. **Past or missing dates and 0/blank pax** from mobile pickers. Expect inline errors, no WhatsApp open. → validation tests in Task 2.5.
4. **Clipboard API unavailable** (insecure context, old iOS Safari, in-app Instagram/Facebook browser — common for Meta Ads traffic). Expect the copy still works or a clear manual-copy hint. → `copyText` fallback in Task 3.2.
5. **Small group with lots of luggage** (e.g. 3 pax, 8 bags) passes the brief's airport rule silently. Expect a gentle note. → added rule `luggage >= 6` (design call, non-blocking); test in Task 2.4.

---

## Phase 1 — Git, foundation docs, scaffold
Commit: `chore: scaffold Next.js static app with PRD, AGENTS, and DESIGN docs`

### Task 1.1: Git connection
- [ ] `git init -b main`; `git remote add origin https://github.com/Gussunjaya/melali-with-wayan.git`
- [ ] `git ls-remote origin` (network). If `main` exists → `git pull origin main --rebase` (allow unrelated histories if needed) before any commit.
- [ ] `.gitignore` includes `.env`, `.env.local`, `.env*.local`, `node_modules/`, `.next/`, `out/`, `test-results/`, `playwright-report/`.

### Task 1.2: Scaffold
- [ ] Confirm current stable Next.js/Tailwind setup via Context7 (fallback: official docs via search).
- [ ] `npx create-next-app@latest` into a temp dir (`--ts --tailwind --eslint --app --src-dir --import-alias "@/*" --use-npm`), move files to the workspace root (root is not empty: `Logo.jpeg`, `docs/`).
- [ ] Move `Logo.jpeg` → `public/images/brand/logo.jpg` (+ resized `logo-192.webp`, `icon.png` for favicon).
- [ ] `npm i framer-motion lucide-react zod`; `npm i -D vitest jsdom @testing-library/react @testing-library/jest-dom @vitejs/plugin-react @playwright/test`
- [ ] Scripts: `"test": "vitest run"`, `"test:watch": "vitest"`, `"typecheck": "tsc --noEmit"`, keep `lint`/`build`. `vitest.config.ts` with `@` alias, default env `node`, per-file `// @vitest-environment jsdom` where needed.
- [ ] `.env.example`: `NEXT_PUBLIC_SITE_URL=https://melaliwithwayan.com` (placeholder) and `NEXT_PUBLIC_META_PIXEL_ID=`.

### Task 1.3: Foundation docs
- [ ] `PRD.md`: problem, audience, 6 routes with user flows, 3 WhatsApp message contracts, route-zone + APV rules (from design doc §5), Meta funnel events, SEO targets per route, non-goals, DoD.
- [ ] `AGENTS.md`: architecture boundaries, static-export rules (no server actions/route handlers/`next/image` optimization/`headers()`), commands, owner editing guide (which `src/data/` file holds what), PLACEHOLDER checklist, **mandatory auto-commit & push on every verified change** (verbatim policy from brief §G).
- [ ] `DESIGN.md`: tokens from design doc §5 with final AA-checked hex values (contrast ratios listed), Fraunces + Plus Jakarta Sans scale, spacing/radius/shadow, photo overlay recipe, motion principles & durations, component patterns (chips, chat bubble, route indicator), anti-AI-slop rules.

### Task 1.4: Verify & push
- [ ] `npm run build` → exits 0, `out/index.html` exists. `npm run lint` → 0 errors.
- [ ] Commit & push (includes `docs/superpowers/`).

---

## Phase 2 — Data layer, logic, unit tests
Commit: `feat: add Bali tour data layer, WhatsApp/zone/APV logic, and unit tests`

### Task 2.1: Types & data
**Files:** `src/data/types.ts`, `site-config.ts`, `guide-fleet.ts`, `tour-packages.ts`, `custom-destinations.ts`, `testimonials-gallery.ts`, `faqs.ts`, `public/images/**`, `public/images/CREDITS.md`
**Produces:** types exactly as brief §E (`SiteConfig`, `GuideAndFleetProfile`, `TourPackage`, `CustomDestination`, `FaqItem`) plus `ImageAsset = { src: string; alt: string; width: number; height: number }` used for every `image` field; `TourZone`, `RouteZone`, `DestinationCategory`, `FaqCategory`, `TripType = 'single' | 'multi'`, `DurationPreference = 'half' | 'full' | 'flexible'`, `TransferDirection = 'pickup' | 'dropoff'` unions; exports `siteConfig`, `guideFleet`, `tourPackages`, `customDestinations`, `testimonials`, `galleryImages`, `faqs`.
- [ ] 7 tour packages covering all 5 `TourZone`s (≥3 `featured`), each with 4–6 highlights, included (private APV, fuel, parking, Wayan as driver-guide, bottled water) and excluded (entrance fees, meals, donations/sarong rental, personal expenses) — no prices.
- [ ] ~25 destinations, ≥4 per `RouteZone`, all 5 categories represented.
- [ ] 6 testimonials (country, trip type) and 8 gallery images, marked PLACEHOLDER.
- [ ] FAQs ≥12 across 3 categories incl. quote-based pricing, payment (cash IDR / foreign currency / bank transfer agreed in WhatsApp), included/excluded, flight-delay waiting (Wayan tracks flight number; no extra charge for delays — owner to confirm, marked PLACEHOLDER), child seats, cancellations, pickup areas.
- [ ] Download curated Unsplash images (network), convert to WebP (hero 2400w, cards 1200w) with a one-off Node script using `sharp` run via `npx` (not a dependency); record photographer + URL in `CREDITS.md`.

### Task 2.2: `src/lib/whatsapp.ts`
**Produces:**
- `formatDisplayDate(iso: string): string` — `'2026-12-20'` → `'Sun, 20 Dec 2026'`, no timezone math.
- `buildFixedTourMessage(i: FixedTourInquiry): string`
- `buildCustomTourMessage(i: CustomTourInquiry): string`
- `buildAirportTransferMessage(i: AirportTransferInquiry): string`
- `buildWhatsAppUrl(phone: string, message: string): string` → `https://wa.me/<digits>?text=<encodeURIComponent(message)>`
- Constants `DURATION_LABELS = { half: 'Half-Day ~5h', full: 'Full-Day ~10h', flexible: 'Flexible / Ask Wayan' }`, `DIRECTION_LABELS = { pickup: 'Airport Pickup (DPS -> Hotel)', dropoff: 'Airport Drop-off (Hotel -> DPS)' }`.
- Exact closing lines: fixed `Could you please let me know the total price and availability for this tour?`; custom `Could you please let me know the total price and any route advice for this itinerary?`; airport `Could you please let me know the price for this transfer?`
- Format: greeting `Hi Wayan! 👋` (+ ` My name is <name>.` when given), blank line, `Label: value` lines, destinations as `• <name>` lines, optional `Notes:` only when non-empty, blank line, closing line. Plain text only.
**Test:** `src/__tests__/whatsapp.test.ts`
- [ ] fixed message contains title, `Sun, 20 Dec 2026`, `Guests: 2`, pickup, ends with fixed closing line; omits `Notes:` when empty.
- [ ] custom single-day contains `1 Day`; multi-day `days: 3` contains `3 Consecutive Days`; lists `• Tegallalang Rice Terrace`; contains `Full-Day ~10h`; ends with custom closing line.
- [ ] airport pickup contains `Airport Pickup (DPS -> Hotel)`, `Flight: GA 404` only when provided, `Luggage: 4`; ends with airport closing line.
- [ ] `decodeURIComponent(new URL(buildWhatsAppUrl('+62 812-3456-7890', msg)).searchParams.get('text'))` equals `msg` for a message containing `& # ? 🌴` and `\n`; URL starts `https://wa.me/6281234567890?text=`.
- [ ] Run fail → implement → run pass.

### Task 2.3: `src/lib/route-zones.ts`
**Produces:** `ZONE_ADJACENCY: Record<RouteZone, RouteZone[]>` (ubud ↔ all; west ↔ south; west ↔ north); `analyzeRoute(zones: RouteZone[], opts: { duration: DurationPreference; tripType: TripType }): RouteAnalysis` where `RouteAnalysis = { level: 'empty' | 'single-zone' | 'adjacent' | 'spread'; zones: RouteZone[]; title: string; message: string; suggestFullDay: boolean }`; `ZONE_LABELS: Record<RouteZone, string>`.
Titles: `single-zone` → `Great single-day flow`; `adjacent` → `Doable in one Full Day`; `spread` → `Covers multiple regions`, message includes `consider a Full-Day or Multi-Day itinerary with Wayan` (single) / `Wayan will help split these across your days` (multi).
**Test:** `src/__tests__/route-zones.test.ts`
- [ ] `[]`→`empty`; duplicates of one zone →`single-zone` with `zones.length===1`; ubud+east →`adjacent`; west+south →`adjacent`; east+south-uluwatu →`spread`; ubud+east+north →`spread`; adjacent + `half` → `suggestFullDay: true`; spread + `multi` → message contains `split`.

### Task 2.4: `src/lib/fleet-capacity.ts`
**Produces:** `CapacityAdvice = { level: 'info' | 'caution'; title: string; message: string }`; `evaluateAirportCapacity(pax: number, luggage: number): CapacityAdvice | null` (advice if `pax > 4 || (pax >= 4 && luggage >= 4) || luggage >= 6`); `evaluateDayTourCapacity(pax: number): CapacityAdvice | null` (advice if `pax > 5`). Limits read from `guideFleet.vehicle`. Messages invite confirming luggage sizes with Wayan on WhatsApp; never blocking.
**Test:** `src/__tests__/fleet-capacity.test.ts`
- [ ] airport `(4,3)`→null; `(4,4)`→advice; `(5,0)`→advice; `(3,8)`→advice; `(2,2)`→null. Day tour `5`→null; `6`→advice.

### Task 2.5: `src/lib/validation.ts`
**Produces:** `sanitizeText(s: string, max: number): string` (trim, strip control chars except `\n`, collapse 3+ newlines, cap length); `isPastDate(iso: string, today?: Date): boolean` (local calendar compare); zod schemas `fixedTourSchema`, `customTourSchema`, `airportTransferSchema` with `z.infer` types `FixedTourInquiry`, `CustomTourInquiry`, `AirportTransferInquiry` (fields per design doc: optional `guestName`, `notes` ≤500, `pax` 1–8, `luggage` 0–12, `days` 2–14 when `tripType: 'multi'`, `destinations` ≥1 name, `time` `HH:MM`, optional `flightNumber` `^[A-Z0-9 ]{2,8}$` uppercase); `getFieldErrors(result): Record<string, string>`. Error copy friendly English.
**Test:** `src/__tests__/validation.test.ts`
- [ ] past date rejected with `Please choose today or a future date`; empty pickup rejected; `pax: 0` rejected; custom with 0 destinations rejected; multi with `days: 1` rejected; notes with control chars sanitized; valid inputs parse.

### Task 2.6: `src/lib/seo-schema.ts`, `src/lib/meta-pixel.ts`
**Produces (seo):** `absoluteUrl(path: string): string` (base `NEXT_PUBLIC_SITE_URL`, fallback placeholder); `buildLocalBusinessSchema(): object` (`@type: ['TravelAgency','LocalBusiness']`, Ubud address, `areaServed: 'Bali'`, `telephone` `+<digits>`, `sameAs` only non-empty socials); `buildTouristTripSchema(p: TourPackage): object`; `buildFaqSchema(items: FaqItem[]): object`.
**Produces (pixel):** `getPixelId(): string | null`; `trackPageView(): void`; `trackViewContent(contentName: string, category: ConversionCategory): void`; `trackConversion(p: { contentName: string; category: ConversionCategory; method: 'whatsapp' | 'copy' }): void` (fires `Contact` then `Lead`, attaches stored UTM); `captureUtm(search: string, storage?: Storage): void`; `getStoredUtm(storage?: Storage): Partial<Record<UtmKey, string>>`. `ConversionCategory = 'fixed_tour' | 'custom_tour' | 'airport_transfer' | 'general_contact'`. All guard `typeof window`, missing id, missing `fbq`.
**Test:** `src/__tests__/seo-schema.test.ts`, `src/__tests__/meta-pixel.test.ts` (jsdom)
- [ ] FAQ schema has `mainEntity.length === items.length`; LocalBusiness `sameAs` excludes empty socials.
- [ ] with id unset: `trackConversion` doesn't throw and `window.fbq` untouched; with id set + mock `fbq`: called with `('track','Contact',…)` and `('track','Lead',…)` incl. `content_category`; `captureUtm('?utm_source=fb&x=1')` stores only `utm_source`; existing UTM not overwritten by a URL without UTM.

### Task 2.6b: `src/lib/lead-email.ts` + contact step
**Produces:** `contactDetailsSchema` (in `validation.ts`: `name` 2–80 required; `phone` optional `^\+?[0-9 ()-]{6,20}$`; `email` optional email; refine: phone or email required → error on `phone` field `Please add your WhatsApp number or email`); `generalContactSchema` (`message` 5–1000, optional `preferredDate`); `buildGeneralContactMessage(i: GeneralContactInquiry): string` in `whatsapp.ts` (closing `Thank you, I look forward to hearing from you!`); `buildLeadEmailPayload(p: { category: ConversionCategory; subject: string; contact: ContactDetails; message: string; page: string; utm: Partial<Record<UtmKey,string>> }, accessKey: string): Record<string,string>` (fields `access_key`, `subject` = `New <label> inquiry from <name>`, `from_name: 'Melali With Wayan Website'`, `name`, `email`/`replyto` when given, `phone`, `whatsapp_message`, `page`, utm_*, `botcheck: ''`); `sendLeadEmail(payload: Parameters<typeof buildLeadEmailPayload>[0]): void` — no-op without key, `fetch('https://api.web3forms.com/submit', { method:'POST', keepalive:true, headers JSON, body })`, swallows errors.
**Test:** `src/__tests__/lead-email.test.ts`
- [ ] payload contains name, phone, `whatsapp_message`; omits `email`/`replyto` when not given; `sendLeadEmail` with key unset never calls `fetch`; with key calls `fetch` once with `keepalive: true`; rejected fetch doesn't throw.
- [ ] contact schema: name only → error on `phone`; name+email valid; name+phone valid.
- [ ] WA messages never contain phone/email (contact details aren't part of message inputs; test that `buildFixedTourMessage` with `guestName` contains the name only).

### Task 2.7: Verify & push
- [ ] `npm test` all pass; `npx tsc --noEmit` 0 errors; `npm run lint` 0 errors → commit & push.

---

## Phase 3 — Design system, layout, interactive engines
Commit: `feat: implement design system, layout, and interactive WA inquiry builders`

### Task 3.1: Tokens & fonts
- [ ] `src/app/globals.css` `@theme` tokens exactly per DESIGN.md (colors, fonts, radii, shadows, easing); `layout.tsx` loads Fraunces + Plus Jakarta Sans via `next/font/google` as CSS variables; `MotionConfig reducedMotion="user"` wrapper.

### Task 3.2: UI primitives & helpers
**Files:** `src/components/ui/{Button,Card,Input,Select,Textarea,Field,Chip,Badge,Toast,Reveal,Stepper}.tsx`, `src/lib/clipboard.ts`, `src/lib/cn.ts`
**Produces:** `copyText(text: string): Promise<boolean>` (Clipboard API → hidden textarea + `execCommand('copy')` fallback); `useToast()` + `<ToastProvider>`; `<Reveal>` scroll-reveal; `<Stepper>` for pax/luggage (−/+ with 44px targets).
- [ ] Test `src/__tests__/clipboard.test.ts` (jsdom): returns true via `navigator.clipboard`; when undefined, falls back to `execCommand` and returns its result.

### Task 3.3: Layout
**Files:** `src/components/layout/{Header,MobileNav,Footer,StickyWhatsAppCTA}.tsx`, `src/components/layout/useSubmitZoneVisible.ts`
- [ ] Header: logo badge + wordmark, nav, WhatsApp button; transparent over hero, solid `paper` on scroll. MobileNav: accessible sheet (focus trap, Esc, body scroll lock).
- [ ] Sticky CTA: mobile only, hidden while any element with `data-submit-zone` intersects viewport, respects safe-area inset, fires `trackConversion({category:'general_contact'})`.
- [ ] Footer: socials rendered only when non-empty.

### Task 3.4: Interactive engines
**Files:** `src/components/interactive/{LiveWhatsAppPreview,WhatsAppActions,TourInquiryModal,CustomTourBuilder,RouteZoneIndicator,AirportTransferForm,CapacityAdvisory}.tsx`
- [ ] `LiveWhatsAppPreview({ message })`: WhatsApp-style chat bubble (wallpaper, timestamp, ticks), animated on change, `aria-live="polite"`.
- [ ] `WhatsAppActions({ message, onValidate, category, contentName })`: "Send on WhatsApp" (validates first; on success opens `buildWhatsAppUrl` in new tab + `trackConversion` method `whatsapp`) and "Copy Message" (validates, `copyText`, toast "Message copied — paste it into WhatsApp to Wayan", tracks method `copy`); wrapper carries `data-submit-zone`.
- [ ] `TourInquiryModal`: bottom sheet on mobile / dialog on desktop for a chosen package; fields date, pax, pickup, name, notes; day-tour capacity note.
- [ ] `CustomTourBuilder`: trip type toggle, days stepper (multi), start date, duration chips, pax, destination chips grouped by zone with category filter, `RouteZoneIndicator`, notes, preview + actions; sticky preview column on desktop.
- [ ] `AirportTransferForm`: direction toggle, date, time, flight no., hotel, pax & luggage steppers, `CapacityAdvisory`, preview + actions.
- [ ] Field errors shown inline on first submit attempt, then live.
- [ ] Two-step wizard shell `InquiryWizard({ step1, buildMessage, category, contentName })`: step 1 = trip fields + preview + **Next** (validates step 1); step 2 = `ContactStep` (name, WhatsApp number, email, privacy line, honeypot, Back) + `WhatsAppActions`. On WhatsApp/Copy: open/copy first, then `sendLeadEmail` in the same handler. Used by TourInquiryModal, CustomTourBuilder, AirportTransferForm, GeneralContactForm (`/contact`).

### Task 3.5: Verify & push
- [ ] `npx tsc --noEmit`, `npm run lint`, `npm test` pass → commit & push.

---

## Phase 4 — Six pages
Commit: `feat: build Home, About, Tours, Custom Tour, Airport Transfer, and Contact pages`

**Files:** `src/app/{page,about/page,tours/page,custom-tour/page,airport-transfer/page,contact/page}.tsx`, `src/components/sections/{Hero,PageHero,TrustStrip,FeaturedTours,QuickEntry,FleetShowcase,WayanIntro,TestimonialGrid,Gallery,FaqAccordion,CtaBand,TourCatalog,ContactPanel}.tsx`
- [ ] `/`: Hero (full-bleed rice terrace, overlay, headline + WhatsApp & Custom Tour CTAs), TrustStrip, WayanIntro, FeaturedTours, QuickEntry (Custom Tour / Airport), FleetShowcase, TestimonialGrid (3), CtaBand.
- [ ] `/about`: story, why book direct, APV specs (comfort pax, airport pax, features), Gallery, testimonials.
- [ ] `/tours`: PageHero with value prop + trust chips above the fold; zone & duration filters (client state, URL-free); cards → detail drawer with highlights, Included vs Excluded, "Ask Wayan for a quote" → `TourInquiryModal`.
- [ ] `/custom-tour`, `/airport-transfer`: compact PageHero + trust chips, then the engine above the fold on mobile; airport page has meet-and-greet steps and flight-delay note.
- [ ] `/contact`: `GeneralContactForm` (two-step, category `general_contact`), WhatsApp card, hours, Ubud map (no-key `https://www.google.com/maps?q=Ubud,Bali&output=embed` iframe, `loading="lazy"`) + open-in-Maps link, socials (hidden when empty), `FaqAccordion` grouped by category.
- [ ] All images with explicit width/height or aspect box; `priority`-style eager load only for hero.
- [ ] Verify: `npm run build` 0 errors; grep `out/` for `\$|IDR [0-9]|USD|TODO|Lorem` → no hits; commit & push.

---

## Phase 5 — SEO & Meta Ads readiness
Commit: `feat(seo): add local Ubud/Bali schema markup, sitemap, and Meta Pixel tracking`

- [ ] `src/lib/seo.ts` `buildMetadata({ title, description, path, image }): Metadata` (canonical, OG, Twitter). Per route: `/` "Ubud Private Driver & Bali Tour Guide | Melali With Wayan"; `/tours` "Bali Private Tour Packages from Ubud"; `/custom-tour` "Custom Bali Day Tour Builder"; `/airport-transfer` "Bali Airport Transfer (DPS) — Private Pickup & Drop-off"; `/about`, `/contact` likewise; descriptions 140–160 chars.
- [ ] `metadataBase` from `NEXT_PUBLIC_SITE_URL`; OG image per route from local photos (1200×630 WebP/JPG).
- [ ] `src/components/seo/JsonLd.tsx`: LocalBusiness in root layout; TouristTrip list on `/tours`; FAQPage on `/contact`.
- [ ] `src/app/sitemap.ts`, `src/app/robots.ts` with `export const dynamic = 'force-static'`.
- [ ] `src/components/tracking/{MetaPixelScript,PixelRouteTracker,ViewContentTracker}.tsx`: script only when id set; PageView on pathname change (in `Suspense`); ViewContent on the 3 landing pages; `captureUtm` on load.
- [ ] Verify: build; check `out/sitemap.xml`, `out/robots.txt`, JSON-LD and unique `<title>`/`og:title` in each `out/**/index.html`; build once with `NEXT_PUBLIC_META_PIXEL_ID=123` and confirm `fbevents` script present, absent without it → commit & push.

---

## Phase 6 — Playwright QA, polish, final verification
Commit: `chore(qa): polish responsive UI, accessibility, and verify Cloudflare static export`

- [ ] `tests/e2e/site.spec.ts` (Playwright, serves `out/` via `npx serve out`): for all 6 routes at 390×844 and 1440×900 — no horizontal overflow (`scrollWidth <= clientWidth`), no console errors, screenshot saved to `test-results/`.
- [ ] Flows: custom tour pick 2 far zones → indicator shows `Covers multiple regions`; preview contains selected destination; WhatsApp button `href`/popup starts `https://wa.me/`; Copy shows toast. Airport 4 pax/4 bags → advisory visible. Sticky CTA hidden when submit zone visible.
- [ ] Review screenshots against DESIGN.md (contrast over images, spacing, anti-slop); fix issues.
- [ ] Final: `npm test`, `npm run lint`, `npx tsc --noEmit`, `npm run build` all pass; `git status` clean after push; deliver Owner Handoff Note (brief §J.10).
