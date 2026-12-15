# DESIGN.md: Melali With Wayan Design System

## 1. Brand Essence & Aesthetic Direction
**Melali With Wayan** is not an anonymous travel agency or OTA marketplace. It is one Ubud-born local host, Wayan, welcoming travelers into his clean Suzuki APV and showing them Bali with warmth and honesty.

Our visual language is **Ubud Editorial Hospitality**: tactile sun-washed limestone and linen surfaces (comfortable to read outdoors in tropical sunlight), deep Balinese indigo-navy typography inspired by the brand mark (`public/images/brand/logo.jpeg`), river/sea teal for calm confidence, and warm marigold-sunset accents reserved for intentional highlights.

---

## 2. Color Palette & WCAG Contrast Verification
Every token is derived from the brand identity and checked against WCAG 2.1 AA+ contrast ratios:

| Token | Hex | Role | Contrast Notes |
|---|---|---|---|
| `--color-paper` | `#F4EFE6` | Sun-washed limestone linen page background | Base surface; zero harsh `#FFFFFF` glare |
| `--color-paper-deep` | `#E8E0D1` | Warm sandstone alternate sections & subtle containers | Warm tonal separation without heavy borders |
| `--color-surface` | `#FAF7F0` | Elevated cards, inputs, modal sheets | Gentle lift above `paper` |
| `--color-border` | `#D6CCB9` | Hairline stone dividers & input borders | Crisp editorial structure |
| `--color-ink` | `#122130` | Primary headings, body text, dark hero/footer surfaces | **14.3:1** on `paper` (AAA) |
| `--color-ink-muted` | `#465564` | Secondary body copy, captions, metadata | **6.8:1** on `paper` (AA+) |
| `--color-segara` | `#165A56` | Balinese river/sea teal: primary brand accent, active tabs, "Great single-day flow" | **7.1:1** on `paper`, **7.7:1** with white text |
| `--color-segara-dark` | `#0E403D` | Hover/pressed state for `segara` | **10.5:1** with white text |
| `--color-senja` | `#B04E18` | Deep marigold-sunset: secondary buttons, route spread advisory, active highlights | **4.9:1** on `paper`, **5.2:1** with white text |
| `--color-senja-bright` | `#DC8234` | Sunset highlight on dark `#122130` surfaces only | **5.3:1** on `ink` (never use on light `paper`) |
| `--color-kamboja` | `#D4A53C` | Frangipani gold: subtle editorial rules and stars only | Never use for body text |
| `--color-whatsapp` | `#15803D` | Dedicated WhatsApp primary CTA buttons only | **5.0:1** with white text |
| `--color-whatsapp-dark` | `#166534` | Hover state for WhatsApp CTA | **6.9:1** with white text |
| `--color-danger` | `#B91C1C` | Inline validation errors | **5.8:1** on `paper` |

---

## 3. Typography & Scale
Self-hosted local variable fonts (`@fontsource-variable/fraunces` & `next/font/local`):
- **Display / Headings:** `Fraunces` (`--font-display`), soft optical-size editorial serif. Tight tracking (`-0.025em`) on hero titles, generous line-height (`1.06` to `1.18`), balanced wrapping (`text-wrap: balance`).
- **Body / UI:** `Plus Jakarta Sans` (`--font-sans`), Indonesian-designed humanist sans-serif. Crisp legibility at small mobile sizes (`16px` base body, `1.6` line-height, line lengths capped under `72ch`).

### Type Scale
- **Hero Headline:** `clamp(2.5rem, 5.2vw, 4.5rem)` / `Fraunces` weight `600`
- **Page / Section Title:** `clamp(1.85rem, 3.2vw, 2.75rem)` / `Fraunces` weight `600`
- **Card / Sub-heading:** `1.25rem` to `1.5rem` / `Fraunces` weight `600`
- **Body:** `1rem` (`16px`) / `Plus Jakarta Sans` weight `400` to `500`
- **Editorial Kickers:** `0.6875rem` (`11px`) uppercase with `0.18em` tracking paired with a `1px` rule (no pill backgrounds)

---

## 4. Layout, Spacing & Elevation
- **Container:** Max width `1200px` (`max-w-6xl`), horizontal padding `20px` on mobile (`px-5`), `32px` on desktop (`px-8`).
- **Asymmetric Pacing:** Alternate full-bleed atmospheric photography, 12-column editorial spreads, hairline-divided numbered indexes, horizontal snap photo showcases, and interactive builders.
- **Architectural Radius Hierarchy:**
  - Feature containers & modals: `12px` (`rounded-xl`)
  - Interactive cards & inputs: `8px` (`rounded-lg`)
  - Buttons, segmented controls, and tabs: `6px` (`rounded-md`)
  - **Zero floating `rounded-full` status pills or eyebrow badges.**
- **Shadows:** Warm-tinted soft indigo shadows (`0 10px 30px -10px rgba(18, 33, 48, 0.08)`), never harsh pure black drop shadows.
- **Images:** Fixed aspect-ratio containers (`aspect-[4/5]`, `aspect-[16/10]`, `aspect-[3/2]`) with `object-cover` so CLS = `0`. Full-bleed photography with white text **must** apply a directional dark indigo scrim (`linear-gradient(180deg, rgba(18,33,48,0.38) 0%, rgba(18,33,48,0.74) 55%, rgba(18,33,48,0.92) 100%)`) guaranteeing WCAG AA+ readability.

---

## 5. Motion Principles
- Global `<MotionConfig reducedMotion="user">` wraps the entire app.
- Easing curve: `[0.22, 1, 0.36, 1]` (smooth natural deceleration) and crisp springs (`stiffness: 420, damping: 30`) for shared-layout tabs and press physics.
- **Purposeful Craft:**
  - Scroll-linked `ParallaxImage` and masked `ClipReveal` on hero/editorial photography.
  - Staggered `LineReveal` for opening display headlines.
  - Shared-layout `layoutId` indicators on navigation underline, filter tabs, fleet capacity mode, and custom tour segmented switches.
  - Tactile `whileTap` button compression and rolling numeral `Stepper` transitions.
  - Responsive `LiveWhatsAppPreview` subtle update pulse and `Copy` / `Copied` icon swap.

---

## 6. Signature Interactive Patterns
1. **Two-Step Inquiry Wizard (`InquiryWizard`):**
   - Sleek hairline 2-step progress bar (`01 Trip details` / `02 Your details & send`) with animated progress fill.
   - Mobile-first form controls with `44px+` touch targets and synchronous validation focus/scroll to the first missing field.
2. **Live WhatsApp Message Preview (`LiveWhatsAppPreview`):**
   - Styled like a warm chat bubble with subtle live-update feedback whenever fields change.
   - Marked `aria-live="polite"` and sticks cleanly beside Step 1 on desktop (`lg:sticky lg:top-24`).
3. **Bali Route Zone Indicator (`RouteZoneIndicator`):**
   - Interactive 5-zone region bar (`Ubud`, `South`, `East`, `North`, `West`) lighting up dynamically as destinations are toggled, paired with calm teal (`segara`), warm amber (`kamboja`), or sunset (`senja`) route advice.
4. **Island Editorial Showcase (`IslandShowcase`):**
   - Interactive photo switcher and horizontal snap filmstrip allowing guests to browse Bali scenes and highlights smoothly.
5. **Sticky Mobile WhatsApp CTA:**
   - Visible only on mobile (`md:hidden`), compact architectural button at bottom-right with safe-area padding, automatically hiding whenever `[data-submit-zone]` enters the viewport.

---

## 7. Anti-AI-Slop Guardrails (Mandatory)
1. **Zero Pill Badges:** Never render floating `rounded-full` status pills or eyebrow chips above headlines or on cards. Use quiet hairline labels, numerals, and understated `/` metadata instead.
2. **Zero Em-Dashes or En-Dashes:** Never use `—` or `–` in user-facing copy, metadata, or templates. Use natural periods, commas, colons, or plain words.
3. **No SaaS Gradient Clichés:** Zero purple/blue neon glows, zero gradient text spans, zero identical 3-column icon-in-a-circle grids.
4. **Honest Copy:** Active voice, plain English, warm Balinese hospitality, zero travel-brochure filler.
