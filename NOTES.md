# Comet Trail Cycles — Design Concept Notes

## Design Concept
**Golden-Hour Trailhead Poster meets Celestial Kinetics.** The site pairs sunlit weekend trail warmth (warm cream parchment `#FBF8F1`, Georgia pine canopy `#246346`, and high-energy comet ember `#C74316`) with a deep twilight starry canvas (`#102029` / `#F5BD41`) to bring the **"Comet" + "Trail"** identity to life for both families and distance cyclists. Every illustration — from the layered Piedmont-to-pavement hero panorama and distinct Path/Road bike geometries to the winding Silver Comet Trail map and Floyd Road Trailhead locator — is custom-built inline SVG, CSS, and HTML5 Canvas with zero copied logos or stock photos.

## Motion Graphics
1. **Multi-Layer Hero Parallax Panorama (`GSAP ScrollTrigger`):** Four hand-built SVG depth layers (twinkling sky + shooting comet → rolling hills & neighborhood rooftops → Georgia pines & woodland canopy → paved Silver Comet Trail) shift smoothly at independent scroll depths while the foreground cyclist glides forward with continuously rotating spoked wheels.
2. **Scroll-Linked Trail Progress Rider:** A persistent slim progress rail beneath the sticky header fills with a comet gradient as you scroll, led by a miniature SVG bicycle whose spoked wheels rotate proportionally to scroll distance.
3. **Interactive Comet Cursor & CTA Spark Streak (`Canvas 2D`):** On fine-pointer desktop devices, gliding over the hero, trail map, or primary CTAs leaves an ephemeral golden-coral comet stardust trail and emits a subtle spark burst on CTA hover (automatically disabled on touch devices and under `prefers-reduced-motion`).
4. **Rental Card Wheel-Spin & Comet Swoop Micro-Interactions:** Hovering or keyboard-focusing the Path Bike or Road Bike cards spins their custom SVG spoked wheels, leans the frame forward into motion, and draws a comet-streak path behind the rear tire.
5. **Animated Winding Silver Comet Trail Map (`GSAP` + SVG `getPointAtLength`):** Scrolls into view with an illuminated trail line draw and an animated cyclist marker cruising along the winding path from the Smyrna area to the pulsing Floyd Road Trailhead beacon, with interactive waypoint buttons and a full-route **Replay Trail Ride** control.
6. **Animated Factual Counters & Staggered Section Reveals:** Smooth scroll-triggered count-up animations for `~61` miles, `~20` years, `5` bike brands, and `7` days a week, paired with subtle upward entrance glides for cards and sections.
7. **Reduced-Motion Compliance:** All animations, parallax, canvas sparks, and wheel rotations respect `@media (prefers-reduced-motion: reduce)` and `gsap.matchMedia()`, leaving all content immediately visible and static when reduced motion is preferred.

## Files Created
- `index.html` — Semantic single-page HTML5 document with preview banner, `noindex, nofollow` meta, custom inline SVGs, and relative asset paths.
- `styles.css` — Mobile-first responsive stylesheet (360px through desktop), WCAG AA/AAA palette tokens, SVG micro-interactions, and reduced-motion rules.
- `app.js` — Progressive-enhancement motion controller, interactive rate explorer (zero data collection / no forms), live client-side Georgia ET shop-hours status, trail waypoint animation, and mobile nav drawer.
- `NOTES.md` — This summary document.

## External Libraries & Fonts (Exact Pinned Versions)
- **GSAP** `3.12.5` (`https://cdnjs.cloudflare.com/ajax/libs/gsap/3.12.5/gsap.min.js`)
- **GSAP ScrollTrigger** `3.12.5` (`https://cdnjs.cloudflare.com/ajax/libs/gsap/3.12.5/ScrollTrigger.min.js`)
- **Google Fonts:** `Bricolage Grotesque` (600, 700, 800), `Plus Jakarta Sans` (400, 500, 600, 700), `Space Mono` (400, 700)

## Known Issues / Limitations
- **Offline / CDN-blocked environments:** If `cdnjs.cloudflare.com` or `fonts.googleapis.com` is unreachable, system fallback fonts are used and scroll-triggered GSAP animations gracefully skip while all content, CSS hover interactions, the rental rate explorer, and instant trail-map waypoint switching remain fully functional.
- **Live shop-hours indicator:** Uses the browser's `Intl.DateTimeFormat` with `America/New_York` time (no cookies or external API calls); if a visitor's system clock is significantly inaccurate, the open/closed pill reflects their device clock, while the static Mon / Tue–Sun hours table always displays the exact schedule.
- **Stylized maps:** Both the Silver Comet Trail panorama map and the Floyd Road Trailhead locator are illustrative vector graphics (not interactive GPS tile maps) to avoid third-party tracking/cookies; the **Get Directions** buttons link directly to Google Maps for turn-by-turn navigation.
