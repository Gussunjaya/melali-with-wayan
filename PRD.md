# Product Requirements Document (PRD): Melali With Wayan

## 1. Overview & Value Proposition
- **Brand Name:** Melali With Wayan (*"Explore Bali With Local"*)
- **Core Service:** Personal, direct-booking private Bali driver and local tour guide service led by **Wayan**, based in **Ubud, Bali**, serving all regions of Bali with a single personal **Suzuki APV** (clean, air-conditioned, well-maintained).
- **Primary Business Goal:** Eliminate middlemen/agencies and convert international tourists (browsing primarily on mobile, including traffic from Meta Ads) into structured, quote-ready **WhatsApp inquiries** directly with Wayan, backed up by an instant email lead record.
- **Language:** 100% natural, warm, fluent English UI and content.

## 2. Target Audience
International tourists (Australia, Europe, UK, US, Asia) planning a Bali trip or already on the island who want an honest, reliable local driver without hidden agency markups.

## 3. Core Pricing & Payment Model
- **Quote-Based via WhatsApp:** Zero fixed prices are displayed anywhere on the website. Every inquiry compiles the guest's selections into a structured message ending with a polite request asking Wayan for the total price and availability/route advice.
- **100% Off-Site Flexible Payment:** All payment agreements happen directly with Wayan on WhatsApp (cash in IDR or guest's foreign currency, or bank transfer as agreed directly in WhatsApp).

## 4. Two-Step Inquiry & Email Lead Backup Flow
Every inquiry form across the site (**Tour Packages**, **Custom Tour**, **Airport Transfer**, and **Contact**) follows a two-step wizard:
1. **Step 1, Trip / Inquiry Details:** Guest selects dates, passengers, destinations/package, and sees a **Live WhatsApp Message Preview** updating in real time. Clicking **Next** validates Step 1.
2. **Step 2, Your Details:** Guest enters **Name** (required, 2 to 80 characters) and **WhatsApp Number** and/or **Email** (at least one required), with a one-line privacy notice (*"We only use your details to reply to your inquiry."*).
3. **Conversion Actions (`Send on WhatsApp` & `Copy Message`):**
   - **Privacy Rule:** The compiled WhatsApp message includes the guest's **Name only** (`Hi Wayan! 👋 My name is <name>.`) and **never** includes their phone number or email.
   - **Synchronous UX:** Opening `https://wa.me/...` or copying the message to clipboard executes immediately on user click (never blocked by async network calls or iOS popup blockers).
   - **Background Email Relay:** Full submission details (name, phone, email, compiled WhatsApp message, page path, UTM parameters) are sent asynchronously via **Web3Forms** (`fetch` with `keepalive: true`) using `NEXT_PUBLIC_WEB3FORMS_ACCESS_KEY`. If the key is unset or the request fails, WhatsApp/copy still succeeds reliably.

## 5. Routes & User Flows (6 Pages)
1. **Home (`/`):** Full-bleed editorial Ubud hero, direct WhatsApp & Custom Tour CTAs, Ubud local driver trust strip, Wayan introduction, featured tour packages preview (opening quick inquiry modal), Custom Tour & Airport Transfer entry points, Suzuki APV showcase, guest testimonials, and closing WhatsApp CTA.
2. **About (`/about`):** Wayan's personal Ubud story, advantages of booking directly with a local driver, Suzuki APV comfort & passenger/luggage capacity specs, guest photo gallery, and testimonials.
3. **Tour Packages (`/tours`):** Filterable catalog by geographic zone and duration, destination highlights, clear **Included vs. Excluded** breakdown, detail drawer, and two-step inquiry modal. Ad-landing ready above the fold.
4. **Custom Tour Builder (`/custom-tour`):** Interactive builder supporting **Single-Day** or **Multi-Day (2 to 14 consecutive days)**, duration preference (**Half-Day ~5h**, **Full-Day ~10h**, **Flexible / Ask Wayan**), selectable Bali destinations grouped across 5 geographic zones with category filters, smart **Bali Route Zone Indicator**, custom notes, Live WhatsApp Preview, and Step 1 to Step 2 WhatsApp + Copy flow.
5. **Airport Transfer (`/airport-transfer`):** Dedicated Ngurah Rai International Airport (**DPS**) **Pickup / Drop-off** page with meet-and-greet process, proactive **Suzuki APV passenger + luggage capacity advisor**, form (direction, date, time, optional flight number, hotel/area, pax & luggage steppers), Live WhatsApp Preview, and Step 1 → Step 2 flow.
6. **Contact & FAQ (`/contact`):** Two-step general inquiry form, direct WhatsApp card, operating hours, lightweight Ubud Google Maps link & lazy embed (no paid API key), conditional social/review links (hidden when empty), and categorized **FAQ** accordion (Booking & Payment, Tours & Custom Trips, Airport Transfer & Car).

## 6. Signature Business Logic Contracts
### Bali Route Zone Indicator (`src/lib/route-zones.ts`)
- Zones: `ubud-central`, `south-uluwatu`, `east-karangasem`, `north-bedugul`, `west-tanah-lot`.
- Adjacency: `ubud-central` is adjacent to all 4 outer zones; `west-tanah-lot` is adjacent to `south-uluwatu` and `north-bedugul`.
- Outputs:
  - `0` selected → neutral prompt.
  - `1` zone → **"Great single-day flow"** (teal).
  - `2` adjacent zones → **"Doable in one Full Day"** (amber/gold); suggests Full-Day if Half-Day is selected.
  - Non-adjacent pair or `3+` zones → **"Covers multiple regions"** advising a Full-Day or Multi-Day itinerary (for single-day) or reassuring that Wayan will split spots across days (for multi-day).

### Suzuki APV Capacity Rules (`src/lib/fleet-capacity.ts`)
- **Airport Transfer:** Show non-blocking friendly advisory if `pax > 4 || (pax >= 4 && luggage >= 4) || luggage >= 6`, inviting the guest to confirm bag sizes with Wayan on WhatsApp.
- **Day Tour:** Show non-blocking friendly comfort note if `pax > 5` (optimal comfort for 5 to 6 guests in a Suzuki APV).

### WhatsApp Message Templates (`src/lib/whatsapp.ts`)
Plain-text, emoji-light formatting encoded via `encodeURIComponent` for `https://wa.me/<digits>?text=...`:
- **Fixed Tour:** Greeting (+ Name) → Package title, formatted date, guests, pickup hotel/area, optional notes → *"Could you please let me know the total price and availability for this tour?"*
- **Custom Tour:** Greeting (+ Name) → Trip length (`1 Day` or `N Consecutive Days`), start date, duration label, guests, pickup hotel/area, bulleted destinations (`• ...`), optional notes → *"Could you please let me know the total price and any route advice for this itinerary?"*
- **Airport Transfer:** Greeting (+ Name) → Direction (`Airport Pickup (DPS -> Hotel)` or `Airport Drop-off (Hotel -> DPS)`), date, time, optional flight number, hotel/area, guests & luggage, optional notes → *"Could you please let me know the price for this transfer?"*
- **General Contact:** Greeting (+ Name) → Optional preferred date, guest message → *"Thank you, I look forward to hearing from you!"*

## 7. Local SEO & Meta Ads Readiness
- Static export (`output: 'export'`) hosted free on **Cloudflare Pages**.
- Per-route unique Metadata (title, 140 to 160 char description, canonical URL, Open Graph, Twitter) targeting *Ubud Private Driver*, *Bali Private Tour Guide*, *Custom Bali Day Tour*, and *Bali Airport Transfer (DPS)*.
- JSON-LD structured data: `LocalBusiness`/`TravelAgency` (root), `TouristTrip` (`/tours`), `FAQPage` (`/contact`).
- Static `sitemap.xml` and `robots.txt`.
- **Meta Pixel (`NEXT_PUBLIC_META_PIXEL_ID`):** Safe no-op when unset. Captures `utm_source`, `utm_medium`, `utm_campaign`, `utm_content` in `sessionStorage`. Fires `PageView` on route change, `ViewContent` on `/tours`, `/custom-tour`, `/airport-transfer`, and both `Contact` + `Lead` on WhatsApp / Copy Message clicks.

## 8. Strict Non-Goals
- NO authentication, user accounts, or admin login.
- NO online payment gateway, checkout, or shopping cart.
- NO database, backend server, or headless CMS.
- NO automated price calculator or fixed price display.
- NO real-time availability calendar.
- NO multi-language switcher (English-only).

## 9. Definition of Done
All 6 routes build cleanly into `out/` (`npm run build`), `npm run typecheck`, `npm run lint`, `npm test`, and Playwright E2E checks pass with zero errors, zero fixed prices, working two-step WhatsApp + Copy + Web3Forms flows, verified SEO artifacts, and clean pushes to `origin main`.
