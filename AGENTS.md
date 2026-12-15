# AGENTS.md — Melali With Wayan

Engineering rules, owner content-editing guide, and mandatory Git workflow for **Melali With Wayan**.

---

## 1. Architecture & Strict Boundaries
- **Static Export Only:** Configured in `next.config.ts` with `output: "export"`, `trailingSlash: true`, and `images: { unoptimized: true }` for **Cloudflare Pages**.
  - Do **NOT** use Server Actions, dynamic API routes, `headers()`, `cookies()`, `cacheComponents`, `partialPrefetching`, or server-side image optimization.
  - `sitemap.ts` and `robots.ts` must export `dynamic = "force-static"`.
- **Separation of Concerns:**
  - `src/data/` — **Single Source of Truth** for all editable business copy, WhatsApp number, tours, destinations, gallery, testimonials, and FAQs.
  - `src/lib/` — Pure TypeScript business logic (`whatsapp.ts`, `route-zones.ts`, `fleet-capacity.ts`, `validation.ts`, `lead-email.ts`, `meta-pixel.ts`, `seo-schema.ts`, `seo.ts`, `clipboard.ts`). Must remain framework-agnostic and unit-tested.
  - `src/components/` — UI primitives (`ui/`), layout (`layout/`), page sections (`sections/`), interactive two-step inquiry engines (`interactive/`), SEO (`seo/`), and Meta Pixel (`tracking/`).
  - **Rule:** Never hardcode Wayan's phone number, social URLs, tours, or FAQs inside UI components; always read from `src/data/`.
- **TypeScript & Code Quality:**
  - `strict: true` and `@typescript-eslint/no-explicit-any: error` (zero `any`).
  - All external links must include `target="_blank" rel="noopener noreferrer"`.
  - All user-facing UI text must be **100% English** with **zero fixed prices**.
  - **Zero Em-Dash / En-Dash Punctuation Rule:** Never use em-dashes or en-dashes (`\u2014` or `\u2013`) in user-facing copy, headings, metadata, FAQs, or WhatsApp templates. Use natural periods, commas, colons, or plain words (`to`).
  - **Zero Pill Badge Rule:** Never place decorative `rounded-full` pill badges or floating status chips above headlines or on cards. Use quiet editorial hairline labels, numerals, and understated `/` metadata instead.
  - Respect `prefers-reduced-motion` (`MotionConfig reducedMotion="user"`).

## 2. Verification Commands
Run these before every commit:
```bash
npm test              # Vitest unit tests (src/__tests__/)
npm run typecheck     # tsc --noEmit
npm run lint          # ESLint (zero errors)
npm run build         # Next.js static export -> out/
npx playwright test   # Visual & E2E verification against built out/
```

## 3. Mandatory Git Auto-Commit & Push Policy
- **Remote:** `https://github.com/Gussunjaya/melali-with-wayan.git` (`main` branch).
- **Mandatory Rule:** After **every completed phase** AND after **every verified fix or change**, automatically:
  1. Run relevant verification checks (`npm test`, `npm run typecheck`, `npm run lint`, and `npm run build`). Never commit broken code.
  2. Stage all intended changes (`git add -A`) — never commit `.env` or `.env.local` (only `.env.example`).
  3. Commit using a clean **Conventional Commit** message (`feat:`, `fix:`, `chore:`, `docs:`, `test:`, etc.).
  4. Push cleanly to `origin main` (`git push origin main`). **Never run `git push --force`.**
  5. Display `git log --oneline -n 5` so commit progress is transparent.

---

## 4. Owner Editing Guide & Placeholder Replacement Checklist
To update content without touching UI code, edit the files in `src/data/` and `public/images/`:

| Item | File to Edit | Notes |
|---|---|---|
| WhatsApp number, brand tagline, operating hours | `src/data/site-config.ts` | Keep `whatsappNumber` as digits only (`628...`, no `+` or spaces). |
| Social & review links (IG, FB, Google Maps, TripAdvisor) | `src/data/site-config.ts` | Leave `""` to hide automatically; paste full `https://` URL to show. |
| Wayan bio, languages, Suzuki APV specs | `src/data/guide-fleet.ts` | Update `story`, `vehicle.features`, and comfort limits if needed. |
| Tour packages, highlights, Included/Excluded | `src/data/tour-packages.ts` | Keep `featured: true` on 3 top tours for the Home page. |
| Custom Tour destinations & zones | `src/data/custom-destinations.ts` | Organized by the 5 Bali geographic zones. |
| Guest reviews & gallery items | `src/data/testimonials-gallery.ts` | Replace sample reviews/images with real guest reviews & photos. |
| Frequently Asked Questions | `src/data/faqs.ts` | Confirm airport flight-delay waiting policy with Wayan. |
| Environment variables (Site URL, Meta Pixel, Web3Forms) | Cloudflare Pages Env Vars / `.env.local` | Copy `.env.example` for local testing. Never commit secrets. |

### `PLACEHOLDER` Checklist Before Paid Ads Launch
Search the repo for `PLACEHOLDER` and replace every marked item:
1. `src/data/site-config.ts`: Confirm `whatsappNumber: "6283142749328"` (or update to Wayan's final production number if changed before launch).
2. `public/images/about/wayan-placeholder.jpg`: Replace with a real, smiling portrait of Wayan.
3. `public/images/about/apv-placeholder.jpg`: Replace with a real photo of Wayan's Suzuki APV.
4. `public/images/gallery/guest-1.jpg` .. `guest-6.jpg` & `src/data/testimonials-gallery.ts`: Replace with real guest photos and authentic reviews.
5. `src/data/faqs.ts`: Verify the flight-delay waiting policy wording matches Wayan's actual commitment.
6. `.env.local` / Cloudflare Pages: Set `NEXT_PUBLIC_SITE_URL`, `NEXT_PUBLIC_WEB3FORMS_ACCESS_KEY` (for `gussunn14@gmail.com`), and `NEXT_PUBLIC_META_PIXEL_ID`.

---

<!-- BEGIN:nextjs-agent-rules -->

## This is NOT the Next.js you know

This version has breaking changes — APIs, conventions, and file structure may all differ from your training data. Read the relevant guide in `node_modules/next/dist/docs/` (resolved from this file's directory; in monorepos the `next` package may not be visible from the repo root) before writing any code. Heed deprecation notices.

This block is written and re-added by `next dev` — verify at `node_modules/next/dist/server/lib/generate-agent-files.js`. Removing it from a diff only re-creates the uncommitted change; committing it with your work keeps the tree clean.

<!-- END:nextjs-agent-rules -->

<!-- BEGIN:nextjs-agent-upgrade -->

## Next.js upgrade reminders

Upgrade reminders emitted by this project's installed Next.js CLI during `next dev` or `next build` are part of the `experimental.agentUpgrade` workflow. Follow these reminders' instructions while respecting user instructions declining upgrades.

<!-- END:nextjs-agent-upgrade -->
