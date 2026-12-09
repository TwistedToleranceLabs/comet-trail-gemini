# Comet Trail Cycles — Redesign Notes (v3 Final Polish)

## v3 Polish Changelog
- **Eliminated all invented/filler copy:** Removed invented blurbs for Repairs, Gear, and Fuel (plus the filler lead paragraph in the Shop section, "Full-Service", "drop-bar" fleet claim, "Cobb County" photo caption detail, and embellished About copy). Services (`Bikes · Repairs · Rentals · Gear · Fuel`) are now presented plainly with `Bikes Sold & Ordered` (`Twin Six, Felt, Marin, Linus, Jamis`) and direct shop phone/walk-in facts strictly matching `BRIEF.md`.
- **Removed redundant "Quick Rate Check" bar:** Deleted the duplicate rate estimator from `index.html`, `styles.css`, and `app.js`. Rebuilt each rental card's rate block to separate **Walk-in · No reservations** rates cleanly from a dedicated **Multi-day — call ahead** (`Reserve within 24 hrs` + clickable `tel:7708193279`) callout row, aligned horizontally across both cards.
- **WCAG AA contrast & typography polish:** Deepened inline text-link ember to `#B5380F` (`--ember-text`) so links on `--surface-stone` (`#F2ECE0`) pass WCAG AA at `5.01:1` (up from `4.21:1`), deepened the hero ghost button scrim for stronger contrast over foliage, prevented `tel:` phone numbers from wrapping across lines (`white-space: nowrap`), tightened eyebrow-to-heading proximity, added `scroll-margin-top` to anchor sections for sticky-header clearance, and replaced middot list separators on Services with clean spacing so mobile wrapping never leaves an orphan dot.
- **Tightened motion budget & fixed scroll-fade edge cases:** Removed `.reveal` opacity-hiding across bands so motion is strictly **1 signature hero moment** (illustrated cyclist gliding onto the horizon with drawn comet arc and gently rotating spokes, while hero text and CTAs stay immediately crisp) plus **2 deliberate scroll moments** (subtle hero photo parallax + animated Silver Comet Trail map glide on arrival, with stop controls and Replay Ride), fully guarded by `prefers-reduced-motion`. Added `:active` press states to mobile menu toggle and trail-map controls, plus click-outside closing on the mobile drawer.
- **Verified across 1440, 1024, 768, and 390 viewports:** Re-rendered full-page screenshots in headless Chrome (via CDP device emulation for true 390px mobile width plus open mobile drawer check), confirmed zero horizontal overflow (`scrollWidth === clientWidth`), 7/7 decoded local WebP images (`<= 228 KB` each, `1.20 MB` total assets), zero `<form>` elements, and every price, hour, address, phone link (`tel:7708193279`), and external URL matching `BRIEF.md`.

---

## Design Concept
**Sunlit Trailhead Editorial for a Real Place.** Round 2 replaces Round 1's vector-heavy SaaS template aesthetic with real photography of the actual Silver Comet Trail and the red-brick Comet Trail Cycles trailhead shop in Mableton, Georgia. Warm cream parchment (`#FBF8F1`), stone (`#F2ECE0`), deep Georgia pine (`#10261E` / `#1E4D3B`), and a single dominant Comet Ember accent (`#C74316`) pair with expressive editorial display typography (**Fraunces**) and clean humanist body text (**DM Sans**) to persuade families and weekend riders to walk in, complete the waiver, and hit the trail.

## What Changed From Round 1
- **Real photography leads:** Added 7 visually verified, openly licensed photographs stored locally as WebP (`<= 228 KB` each; `1.20 MB` total page assets), including four real photos of the Silver Comet Trail and Comet Trail Cycles' Mableton trailhead shop from Wikimedia Commons.
- **Hero simplified to a clear hierarchy:** Removed the stacked mono badges, live clock pill, subhead pill, 3 equal-weight CTAs, and services pill bar. The hero now occupies the first screen cleanly with one restrained location eyebrow, one Fraunces display headline (`Bikes Make Smiles.`), one concise lead sentence, one dominant primary CTA (`Complete the Waiver`), one secondary CTA (`Get Directions`), and the layered Silver Comet Trail photo + anatomically correct SVG cyclist gliding along the horizon.
- **Visit info surfaced in the first two screens:** Added a clean architectural Trailhead Quick Strip immediately below the hero with the exact address, regular hours (`Mon 10AM–5PM · Tue–Sun 10AM–6PM`), directions link, walk-in policy, and phone link (`770-819-3279`).
- **Removed risky live-clock pill and SaaS clutter:** Dropped `Space Mono`, dropped the device-clock "Currently Closed / Opens Today" indicator in favor of honest regular hours, dropped the redundant 3-step cards, and simplified the Quick Rate Check into a single quiet inline bar.
- **Tightened the Trail section & eliminated empty bands:** Paired a real Silver Comet Trail bridge photograph with a compact interactive winding trail map (`1107px` total section height at 1440px — no empty dark band).

## Motion List (Purposeful, 60fps, Reduced-Motion Compliant)
1. **Signature Hero Moment:** Subtle ease-out entrance stagger on hero typography, subtle scroll-linked parallax on the full-bleed Silver Comet Trail photo (`yPercent`), and an anatomically correct SVG cyclist gliding onto the lower-right trail horizon with a drawn golden comet streak and slowly rotating wheel spokes.
2. **Scroll Moment — Animated Winding Silver Comet Trail Map:** On scroll into `#the-trail`, the golden comet path illuminates (`strokeDashoffset`) while an anatomically correct miniature SVG cyclist travels along the path (`getPointAtLength`) from the Smyrna area to the Floyd Road Trailhead beacon; visitors can also switch stops (`Smyrna Area`, `Floyd Road Trailhead`, `Alabama Line → Chief Ladiga`) or click `Replay Ride`.
3. **Scroll Moment — Subtle Editorial Reveals & Hover Micro-Feedback:** Restrained `opacity` + `translateY(18px)` ease-out reveals (`once: true`), gentle `scale(1.035)` photo hover zoom on the rental cards, and subtle button elevation/press states.
4. **Dropped from Round 1:** Removed cursor stardust canvas particles, sticky-header mini-bike scroll bar, and animated numeric counters.
5. **Reduced Motion:** Full `@media (prefers-reduced-motion: reduce)` CSS and `gsap.matchMedia()` guards render a calm static layout with instant waypoint updates when reduced motion is preferred.

## Files Created
- `index.html` — Semantic single-page HTML5 document (`noindex, nofollow`, preview safeguard banner, relative asset paths, zero `<form>` elements).
- `styles.css` — Single tokenized design system (color, 1.25 type scale, spacing, radii), WCAG AA/AAA contrast scrims, focus-visible states, mobile drawer layout, and reduced-motion rules.
- `app.js` — Mobile nav drawer controller, exact-rate Quick Rate Check bar, interactive winding trail map, and progressive GSAP motion setup.
- `CREDITS.md` — Complete source URLs, authors, and licenses for all 7 local photographs.
- `NOTES.md` — This design & verification summary.
- `images/` — 7 optimized local WebP photographs (`hero-trail.webp`, `path-bike.webp`, `road-bike.webp`, `trail-bridge.webp`, `shop-trailhead.webp`, `trail-open.webp`, `bike-workshop.webp`).

## External Libraries & Fonts (Exact Pinned Versions)
- **GSAP** `3.12.5` (`https://cdnjs.cloudflare.com/ajax/libs/gsap/3.12.5/gsap.min.js`)
- **GSAP ScrollTrigger** `3.12.5` (`https://cdnjs.cloudflare.com/ajax/libs/gsap/3.12.5/ScrollTrigger.min.js`)
- **Google Fonts:** `Fraunces` (opsz 9..144; 600, 700, 800, 600 italic) and `DM Sans` (opsz 9..40; 400, 500, 600, 700)

## Visual Verification & Fixes Performed
Rendered the site over a local static HTTP server in headless Google Chrome and inspected full-page and above-the-fold screenshots at **1440×900**, **1024×768**, **768×1024**, and **390×844** (plus the open mobile nav drawer at 390px and live JS checks for the Quick Rate Check bar and Trail Map waypoints).

**What was checked:**
- Zero horizontal overflow (`scrollWidth === clientWidth`) across 1440, 1024, 768, and 390 viewports.
- All 7 local WebP images decoded cleanly (`brokenImgs: []`), each `<= 228 KB`, total site assets `1.20 MB` (`<= 2 MB` budget).
- Typography, scrim contrast over photography, section height pacing (~1–1.6 screens per section at 1440px and 1024px), mobile drawer usability, and interactive Quick Rate Check (`Road Bike` 4 hrs `$40`, 5 hrs `$50`, Multi-Day switching CTA to `tel:7708193279`) and Trail Map waypoint switching.
- Exact `BRIEF.md` fact and link audit (waiver URL, phone `tel:`, Google Maps directions, hours, rates, 5 brands, team names without invented roles, Facebook/Instagram URLs, `noindex` meta, preview banner, zero `<form>` elements).

**What was caught in screenshots and fixed:**
1. **Hero cyclist SVG transform overwrite (1440/1024/768):** In the first render pass, GSAP animating `x` directly on `<g id="hero-cyclist" transform="translate(1030, 32)">` overwrote the SVG `translate`, teleporting the cyclist to the far-left edge. Fixed by moving `translate(1030, 32)` onto an outer positioning `<g class="hero-cyclist-pos">` and animating the inner `<g id="hero-cyclist">`; verified in the second screenshot pass that the cyclist sits cleanly at the tip of the golden comet streak on the lower-right horizon.
2. **Mobile hero horizon cleanup (390px):** Hid the wide desktop comet streak/cyclist below `700px` so narrow phone viewports transition cleanly from the sunlit trail photo into the Location strip without a clipped partial streak line.
3. **Trail Map label clearance & legibility:** Expanded the map SVG `viewBox` from `1000×205` to `1000×230`, raised `COMET TRAIL CYCLES / Floyd Road Trailhead` above the cyclist marker to prevent overlap, and increased SVG label sizes (`15.5–16px`) for better readability on smaller screens.
4. **1024px 2-column density & About/Visit balance:** Moved the 2-column-to-1-column stack breakpoint from `1024px` down to `860px` (reducing 1024px page height from `7565px` to `5787px`) and vertically centered `.about-visit-grid` so the About block sits cleanly beside the elevated Visit & Hours card.

**What could not be checked directly:**
- Real physical touch/swipe feel on iOS Safari and Android Chrome hardware (verified via headless Chrome desktop + 390px mobile emulation).
- Screen reader speech output (verified semantic landmarks, heading hierarchy, `aria-expanded`, `aria-pressed`, `aria-live`, and keyboard Escape closing in DOM/JS).
- Offline/CDN-blocked fallback fonts and zero-JS mode visually (code paths are progressive and do not hide content before JS runs).

## Known Issues / Limitations
- **Offline / CDN-blocked environments:** If `fonts.googleapis.com` or `cdnjs.cloudflare.com` is blocked, system serif/sans fallback fonts render and GSAP scroll animations gracefully skip while all copy, photography, interactive rate checks, mobile navigation, and instant trail-map waypoint switches continue working.
- **Stylized route map:** The Silver Comet Trail graphic is an illustrative SVG route rather than an embedded third-party GPS tile map to avoid third-party tracking/cookies; all **Get Directions** buttons link directly to Google Maps for `4342 Floyd Rd SW, Mableton, GA 30126`.
