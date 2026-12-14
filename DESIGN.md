# DESIGN.md — Melali With Wayan Design System

## 1. Brand Essence & Aesthetic Direction
**Melali With Wayan** is not an anonymous travel agency or OTA marketplace. It is one Ubud-born local host, Wayan, welcoming travelers into his clean Suzuki APV and showing them Bali with warmth and honesty.

Our visual language is **Ubud Boutique Hospitality**: tactile sun-washed paper surfaces (comfortable to read outdoors in tropical sunlight), deep Balinese indigo-navy typography inspired by the brand badge (`public/images/brand/logo.jpeg`), river/sea teal for calm confidence, and warm marigold-sunset accents reserved for intentional highlights.

---

## 2. Color Palette & WCAG Contrast Verification
Every token is derived from the brand logo and checked against WCAG 2.1 AA+ contrast ratios:

| Token | Hex | Role | Contrast Notes |
|---|---|---|---|
| `--color-paper` | `#F8F4EC` | Sun-washed linen page background | Base surface; zero harsh `#FFFFFF` glare |
| `--color-paper-deep` | `#EFE8DA` | Limestone sand alternate sections & subtle containers | Warm tonal separation without heavy borders |
| `--color-surface` | `#FFFDF9` | Elevated cards, inputs, modal sheets | Gentle lift above `paper` |
| `--color-border` | `#DDD3C1` | Hairline dividers & input borders | Subtle, warm organic contrast |
| `--color-ink` | `#152538` | Primary headings, body text, dark hero/footer surfaces | **14.1:1** on `paper` (AAA) |
| `--color-ink-muted` | `#445364` | Secondary body copy, captions, metadata | **7.1:1** on `paper` (AAA) |
| `--color-segara` | `#185E5B` | Balinese river/sea teal — primary brand accent, active pills, "Great single-day flow" | **6.9:1** on `paper`, **7.5:1** with white text |
| `--color-segara-dark` | `#114745` | Hover/pressed state for `segara` | **9.7:1** with white text |
| `--color-senja` | `#B4531A` | Deep marigold-sunset — secondary buttons, route spread warning, active highlights | **4.6:1** on `paper`, **5.0:1** with white text |
| `--color-senja-bright` | `#D97E2B` | Sunset highlight on dark `#152538` surfaces only | **5.1:1** on `ink` (never use on light `paper`) |
| `--color-kamboja` | `#E5B94E` | Frangipani gold — sparse decorative badges & stars only | Never use for body text |
| `--color-whatsapp` | `#15803D` | Dedicated WhatsApp primary CTA buttons only | **5.0:1** with white text |
| `--color-whatsapp-dark` | `#166534` | Hover state for WhatsApp CTA | **6.9:1** with white text |
| `--color-danger` | `#B91C1C` | Inline validation errors | **5.8:1** on `paper` |

---

## 3. Typography & Scale
Loaded via `next/font/google`:
- **Display / Headings:** `Fraunces` (`--font-display`), soft optical-size editorial serif. Tight tracking (`-0.02em`) on hero titles, generous line-height (`1.1`–`1.2`).
- **Body / UI:** `Plus Jakarta Sans` (`--font-sans`), Indonesian-designed humanist sans-serif. Crisp legibility at small mobile sizes (`16px` base body, `1.6` line-height, line lengths capped under `72ch`).

### Type Scale
- **Hero Headline:** `clamp(2.25rem, 4.5vw, 3.75rem)` / `Fraunces` weight `600`
- **Page / Section Title:** `clamp(1.75rem, 3vw, 2.5rem)` / `Fraunces` weight `600`
- **Card / Sub-heading:** `1.25rem`–`1.375rem` / `Fraunces` weight `600`
- **Body:** `1rem` (`16px`) / `Plus Jakarta Sans` weight `400`–`500`
- **UI Labels / Chips:** `0.875rem` (`14px`) / `Plus Jakarta Sans` weight `500`–`600` (sentence case, **no forced all-caps**)

---

## 4. Layout, Spacing & Elevation
- **Container:** Max width `1200px` (`max-w-6xl`), horizontal padding `20px` on mobile (`px-5`), `32px` on desktop (`px-8`).
- **Section Rhythm:** Generous vertical breathing room (`py-14` mobile, `py-24` desktop), alternating `paper` and `paper-deep` or asymmetric photo splits.
- **Border Radius Hierarchy:**
  - Cards & Modals: `16px` (`rounded-2xl`)
  - Inputs & Inner Boxes: `12px` (`rounded-xl`)
  - Pills & Chips: `9999px` (`rounded-full`)
- **Shadows:** Warm-tinted soft indigo shadows (`0 8px 28px -8px rgba(21, 37, 56, 0.08)`), never harsh pure black drop shadows.
- **Images:** Fixed aspect-ratio containers (`aspect-[4/3]`, `aspect-[16/10]`, `aspect-[3/4]`) with `object-cover` so CLS = `0`. Full-bleed photography with white text **must** apply a directional dark indigo scrim (`linear-gradient(180deg, rgba(21,37,56,0.35) 0%, rgba(21,37,56,0.82) 100%)`) guaranteeing WCAG AA+ readability.

---

## 5. Motion Principles
- Global `<MotionConfig reducedMotion="user">` wraps the entire app.
- Easing curve: `[0.22, 1, 0.36, 1]` (smooth natural deceleration).
- **Restraint:** Use purposeful scroll-reveals (`Reveal` once on viewport entry, subtle `12px` upward float, `0.45s`) and responsive state transitions (stepper transitions, filter pills, accordion expansion, live WhatsApp preview text highlight). Never animate every card with flashy bounces or parallax gimmicks.

---

## 6. Signature Interactive Patterns
1. **Two-Step Inquiry Wizard (`InquiryWizard`):**
   - Clear compact step progress bar (`Step 1 of 2: Trip Details` → `Step 2 of 2: Your Details`).
   - Mobile-first form controls with `44px+` touch targets (`Stepper` buttons, chips, full-width primary CTAs).
2. **Live WhatsApp Message Preview (`LiveWhatsAppPreview`):**
   - Styled like an authentic warm chat bubble (soft sand-cream chat wallpaper `#EFE8DA`, Wayan avatar badge + "Online / Replies directly", crisp `surface` outgoing message bubble with `#E7F7EE` tint, timestamp & double-check ticks).
   - Marked `aria-live="polite"` and sticks cleanly beside Step 1 on desktop (`lg:sticky lg:top-24`).
3. **Bali Route Zone Indicator (`RouteZoneIndicator`):**
   - Uses calm teal (`segara`) for single-zone itineraries, warm amber (`kamboja` border + deep ink) for adjacent zones, and sunset (`senja`) for multi-region routes — offering a one-tap helper to switch to Full-Day or Multi-Day.
4. **Sticky Mobile WhatsApp CTA:**
   - Visible only on mobile (`md:hidden`), positioned cleanly at bottom-right/bottom bar with safe-area padding, and **automatically hides** whenever any `[data-submit-zone]` form action area enters the viewport.

---

## 7. Anti-AI-Slop Guardrails (Mandatory)
1. **No SaaS Gradient Clichés:** Zero purple/blue neon glows, zero gradient text spans, zero glassmorphism blobs.
2. **No Templated Chrome:** Do **not** place tracked-out ALL-CAPS eyebrow labels above every heading; do **not** italicize or recolor one isolated word in headlines; do **not** append `'→'` arrows to button labels; do **not** join metadata with repeated `'A · B · C'` middle dots everywhere.
3. **Varied Layouts:** Break up pages with asymmetric photo-and-story splits, interactive builders, editorial lists, and horizontal/bento photography — never repeat monotonous 3-column icon-in-a-box grids.
4. **Honest Copy:** Active voice, plain English, warm Balinese hospitality, zero travel-brochure filler (*"tapestry"*, *"unforgettable journey of a lifetime"*, *"curated bespoke experiences"*).
