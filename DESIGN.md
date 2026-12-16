# DESIGN.md: Melali With Wayan Design System

## 1. Brand Essence & Art Direction
**Melali With Wayan** is a personal Bali travel service hosted by Wayan, an Ubud-based local driver and guide. It is not an anonymous OTA marketplace or dispatcher.

Our art direction is **Bali Editorial Travel Experience**: calm, tactile, photography-led storytelling set on warm ivory paper surfaces, anchored by deep Balinese forest green, muted terracotta, botanical olive, and charcoal ink. Content structure relies on crisp `1px` hairline dividers and generous whitespace rather than heavy card containers, shadows, or decorative template chrome.

---

## 2. Color Palette & WCAG Contrast Verification
Every token is checked against WCAG 2.1 AA+ contrast ratios:

| Token | Hex | Role | Contrast Notes |
|---|---|---|---|
| `--color-ivory` / `--color-paper` | `#F6F2EA` | Warm ivory editorial canvas | Base page surface; soft tropical daylight readability |
| `--color-linen` / `--color-paper-deep` | `#EBE4D6` | Stone linen alternate bands & tonal trays | Quiet section separation without heavy boxes |
| `--color-surface` | `#FBF8F2` | Elevated paper for inputs, drawers & sheets | Subtle tonal lift bordered by `1px` hairline |
| `--color-border` | `#D8CFC0` | Warm stone hairline dividers & borders | Replaces drop shadows and nested cards |
| `--color-charcoal` / `--color-ink` | `#1E211E` | Primary headings, body copy & dark charcoal bands | **14.8:1** on ivory (AAA) |
| `--color-ink-muted` | `#525750` | Secondary copy, captions & metadata | **6.8:1** on ivory (AA+) |
| `--color-forest` / `--color-segara` | `#1F4433` | Forest green primary actions, active filters & active map regions | **10.4:1** with ivory/white text |
| `--color-forest-dark` / `--color-segara-dark` | `#153024` | Hover/pressed state for forest green | **13.1:1** with white text |
| `--color-terracotta` / `--color-senja` | `#A45338` | Muted terracotta secondary actions & route advisories | **5.1:1** with white text |
| `--color-terracotta-dark` | `#873F28` | Hover/pressed state for terracotta | **6.8:1** with white text |
| `--color-senja-bright` | `#D68A6C` | Warm terracotta highlight on dark charcoal surfaces only | AA contrast on `#1E211E` (never use for light-ground body text) |
| `--color-olive` / `--color-kamboja` | `#5C6B46` | Botanical olive markers, metadata rules & regional accents | **5.3:1** on ivory |
| `--color-whatsapp` | `#1C6E42` | WhatsApp direct chat actions harmonized with forest palette | **6.0:1** with white text |
| `--color-whatsapp-dark` | `#145231` | Hover state for WhatsApp CTA | **8.4:1** with white text |
| `--color-danger` | `#9F2B2B` | Inline validation errors | **6.4:1** on ivory |

---

## 3. Typography & Scale
Self-hosted local variable fonts (`@fontsource-variable/fraunces` & `@fontsource-variable/plus-jakarta-sans`):
- **Display / Headings:** `Fraunces` (`--font-display`), warm optical-size editorial serif. Tight display tracking (`-0.025em`), balanced headings (`text-wrap: balance`), leading `1.06` to `1.18`.
- **Body / UI:** `Plus Jakarta Sans` (`--font-sans`), Indonesian-designed humanist sans-serif. Base `16px`, comfortable line-height (`1.6`), line length capped near `65ch` to `72ch`, `tabular-nums` for counts and itinerary numbers.

---

## 4. Geometry, Spacing & Elevation
- **Container:** `max-w-6xl` (`1152px`), horizontal padding `20px` mobile (`px-5`), `32px` desktop (`px-8`).
- **Editorial Radius Discipline (4px to 8px):**
  - Brand mark thumbnail: `4px` (`rounded-sm`)
  - Buttons, inputs, cards & containers: `6px` to `8px` (`rounded-md`, `rounded-lg`)
  - **Zero decorative `rounded-full` pills or badges.**
- **Declare Elevation Once:** Use a single crisp `1px` border (`border-border`) on surfaces instead of stacking box borders with wide drop shadows. Reserve soft depth strictly for floating overlays (drawers, sheets, modals).
- **Photography & Scrims:** Real Bali photography and authentic verified owner media only. Place captions directly beneath clean photography frames or behind dark charcoal directional scrims (`rgba(30,33,30,0.44)` to `rgba(30,33,30,0.92)`) so overlay text meets WCAG AA+.

---

## 5. Motion & Interaction Principles
- Global `<MotionConfig reducedMotion="user">` wraps the entire app.
- Restrained easing curve (`[0.22, 1, 0.36, 1]`): animations clarify user actions (tabs, drawers, route selections, copy confirmation) without scattershot scroll effects or autoplay carousels.
- Accessible interactions: visible `:focus-visible` outlines, `44px` minimum interactive touch targets, keyboard navigation (`Escape`, arrow keys, Enter/Space), and `overscroll-behavior: contain` inside modals/drawers.

---

## 6. Strict Content & Anti-Slop Guardrails
1. **Strict Authenticity:** Never display placeholder portraits as Wayan, never fabricate customer testimonials, never fabricate distances or driving times, and never ship broken video players when owner video assets are absent.
2. **Zero Em-Dashes or En-Dashes:** Never use `\u2014` or `\u2013` in user-facing copy, metadata, FAQs, or WhatsApp templates.
3. **Zero Decorative Chrome:** No arbitrary `01 / 02 / 03` numerals on non-sequential content (reserve numbering strictly for ordered sequences such as booking steps or multi-day itineraries), no decorative all-caps kickers above headlines, and no generic SaaS icon-in-circle grids.
