# Yersolid Studio

Production React + TypeScript + Three.js storefront and interactive 3D architectural studio room for **Yersolid Studio** (`https://shop.yersolid.web.id`), built with full **English (`EN`)** and **Bahasa Indonesia (`ID`)** localization, optical liquid-glass chrome, SVG refractive X-Ray inspection, and an instant **Studio / Classic** view switcher.

---

## Live View Modes & Shareable Deep Links

Yersolid Studio ships two complete, feature-equivalent experiences sharing one unified state (`EN`/`ID` language, product catalog, pricing, and Gumroad checkout variants):

| Mode | URL Parameter | Experience |
|---|---|---|
| **Studio (Default)** | `/?view=studio` (or `/`) | First-person `600vh` architectural 3D studio room. Scroll to turn your head across 5 interactive stations (`Desk`, `Drawer`, `License`, `FAQ`, `Wall`) or jump directly via the chapter rail / mobile station bar. |
| **Classic Storefront** | `/?view=classic` | High-velocity product-first storefront with Flagship All-Access Vault, filterable catalog, Quick-Inspect modal, verifiable studio proof strip, interactive 3D Studio Desk diorama, optical SVG X-Ray loupe, honest `$145 -> $55` comparison, 3-tier licensing matrix, and sticky FAQ. |

### Direct Scene Deep Links (Studio Mode)
- `/?scene=desk` — Workbench desk (`Studio Display`, `Pro Tablet`, `Linen Journal`, `Hardcover Storybook`, `Free Starter`, `Optical X-Ray`)
- `/?scene=drawer` — Sliding walnut drawer with 7 fanning product cards + category filter bar
- `/?scene=license` — Left drafting table with live bilingual Usage Rights ledger, 3 clickable brass plaques, and full 6-row matrix modal
- `/?scene=faq` — Right slate easel pinning all 6 clickable FAQ cards + `Q1`–`Q6` liquid-glass reader
- `/?scene=wall` — Illuminated circular brushed-brass Yersolid Studio monogram wall + `$145 -> $55` value standards sheet + studio links

---

## Complete Feature Parity (`Classic` <-> `Studio`)

Every capability available on the Classic storefront is accessible directly inside Studio Mode without leaving the 3D room:

| Capability | Classic Mode | Studio Mode |
|---|---|---|
| **All 7 Suites & Gumroad Variants** | Flagship Vault + 3-col grid + Quick-Inspect modal | Sliding 3D Drawer (7 real-cover cards) + Quick-Inspect modal (up to 5 gallery slides, `ArrowLeft`/`ArrowRight`, `Escape`) |
| **Category Filter & Honest Empty State** | `All / Workspace / Vault / AI / Code / Free` | Identical 6 category filter tabs inside `Drawer` bar |
| **Interactive 3D Desk Artifacts** | Draggable 360° 3D Studio Desk diorama | Clickable 3D Monitor, Tablet, Journal & Storybook directly on the workbench + mobile tap pills |
| **Optical SVG Clear Liquid-Glass X-Ray** | Dedicated `XRaySection` (`AI Prompts`, `Finance Sheets`, `Notion Schema`) | Interactive `X-Ray` modal accessible from Header, `Desk` bar, and Product Inspector |
| **Honest Value Compare (`$145` vs `$55`) & 4 Standards** | Dedicated `ValueCompareSection` | `$145 -> $55` Value & 4 Studio Standards modal inside `Wall` colophon + `Save 62%` badge in Vault Inspector |
| **3-Tier Licensing + 6-Row Matrix** | Interactive tier tabs + full comparison table | Live bilingual 3D tilted ledger + 3 clickable brass plaques + `Full matrix` modal |
| **All 6 Studio FAQs & Support Email** | Sticky 6-item accordion + `studio@yersolid.web.id` | All 6 pinned 3D index cards on slate easel + `Q1`–`Q6` quick buttons + direct email link |
| **Bilingual `EN` / `ID` & Reduced Motion** | Instant spring switcher + full accessibility | Synchronized switcher (live-repaints 3D ledger, plaques & FAQ cards in real time) |

---

## Performance & HD Visual Craft

- **Strict Route-Level & Mode-Level Code Splitting:** `StudioRoom` and `ClassicStorefront` are lazily loaded in `src/App.tsx`; opening Studio Mode does not parse or execute Classic sections, and vice versa.
- **Granular Vendor Chunking (`vite.config.ts`):** `three-core`, `r3f-core`, `postfx`, and `motion` split into clean cacheable chunks.
- **Mobile GPU Offloading:** `StudioPostFX` (`@react-three/postprocessing` Bloom + Vignette) is lazily loaded **only on desktop fine-pointer viewports (`>= 768px`)**. Phones skip downloading and running post-processing shaders entirely, preserving crisp native MSAA and smooth frame rates.
- **Adaptive DPR & Tab Sleep:** DPR scales cleanly (`[1, 1.35]` on mobile, `[1, 1.75]` on desktop), and WebGL rendering switches to `frameloop="demand"` whenever the browser tab is hidden.
- **HD Asset Sharpness:**
  - All 3D textures use `Math.min(8, gl.capabilities.getMaxAnisotropy())` + mipmapped trilinear filtering.
  - Gallery Wall monogram uses a vector-sharp **`1024x1024` procedural HD faceted gold emblem** (`makeHdMonogramTexture`) rather than upscaling a small thumbnail.
  - Dynamic bilingual canvases render at crisp high DPI (`1400x980` License Ledger, `384x384` FAQ index cards).
- **Single WebGL Context Guarantee:** Only one `<Canvas>` is mounted in the DOM at any instant; switching views cleanly disposes GPU textures and WebGL resources.

---

## Design System Tokens (`src/index.css`)

| Role | Token | Value |
|---|---|---|
| Primary Ground | `--color-obsidian` | `#07090F` |
| Secondary Panel | `--color-carbon` | `#0C1018` |
| Elevated Surface | `--color-carbon-elevated` | `#121723` |
| Editorial Ink | `--color-ivory` | `#F5F1E8` |
| Secondary Ink | `--color-stone` | `#ADA79A` |
| Metallic Accent | `--color-gold` / `--color-gold-bright` | `#D6B16B` / `#F0D9A8` |
| Functional Status | `--color-mint` | `#3DDC97` |
| Typography | `--font-display` / `--font-sans` | Self-hosted `Bricolage Grotesque` & `Figtree` (`public/fonts/*.woff2`) |

---

## Project Structure

```text
.
├── index.html                           # Font preloads, SEO metadata, OpenGraph & JSON-LD
├── vite.config.ts                       # Vite + Tailwind v4 + manual chunk splitting
├── docs/
│   └── ARCHITECTURE.md                  # Deep technical architecture & customization guide
├── public/
│   ├── assets/
│   │   ├── logo.jpg                     # Studio monogram thumbnail
│   │   ├── covers/                      # 7 HD product cover images (1000x558)
│   │   └── previews/                    # 4 HD internal preview screens (1200x675)
│   └── fonts/                           # Self-hosted variable .woff2 (Bricolage Grotesque, Figtree)
└── src/
    ├── main.tsx                         # MotionConfig, LanguageProvider, ViewModeProvider
    ├── App.tsx                          # Lazy StudioRoom / ClassicStorefront switcher + Lenis
    ├── index.css                        # Design tokens, liquid-glass chrome, vault sheen, reduced motion
    ├── context/
    │   ├── LanguageContext.tsx          # EN / ID persistence & document lang sync
    │   └── ViewModeContext.tsx          # studio / classic state + ?view= & ?scene= URL sync
    ├── data/
    │   ├── content.ts                   # Single source of truth: products, Gumroad links, licenses, EN/ID copy
    │   └── studioPose.ts                # Zero-Three.js quintic camera keyframe evaluator
    ├── hooks/
    │   └── useScrollProgress.ts         # useInViewport, usePrefersReducedMotion, useDialogFocusTrap
    └── components/
        ├── StudioRoom.tsx               # 600vh Studio HUD, mobile bar, modals, full Classic parity
        ├── StudioRoomScene3D.tsx        # PBR 3D architectural room (Desk, Drawer, License, FAQ, Wall)
        ├── StudioStage3D.tsx            # Procedural studio lightformers & desktop-only lazy PostFX
        ├── StudioPostFXInner.tsx        # Isolated Bloom + Vignette chunk
        ├── ClassicStorefront.tsx        # Complete Classic view composition
        ├── Header.tsx                   # Floating glass pill header + Studio/Classic & EN/ID toggles
        ├── Hero.tsx                     # Product-first Classic hero
        ├── CollectionSection.tsx        # Flagship All-Access Vault, category filters & Quick-Inspect modal
        ├── StudioProofStrip.tsx         # 3 verifiable catalog metrics + accessible platform marquee
        ├── CommandDeck.tsx              # Classic 3D Desk wrapper + Inspector HUD
        ├── CommandDeckScene3D.tsx       # Classic draggable 360° 3D Studio Desk diorama
        ├── XRayInteractive.tsx          # Shared SVG clear liquid-glass refractive X-Ray component
        ├── XRaySection.tsx              # Classic X-Ray section wrapper
        ├── ValueCompareSection.tsx      # Honest $145 vs $55 typography + 4 Studio Standards
        ├── LicenseSection.tsx           # 3-tier selector + responsive 4-column comparison matrix
        ├── FaqSection.tsx               # Sticky 6-item FAQ accordion
        ├── SpatialDock.tsx              # Desktop floating chapter dock (Classic)
        ├── Footer.tsx                   # Closing CTA + verified studio destinations
        ├── WebGLErrorBoundary.tsx       # WebGL availability guard & graceful fallback
        └── Icons.tsx                    # Custom stroke-matched geometric SVG icons
```

---

## Local Development & Commands

**Prerequisites:** Node.js `20+` and npm. `npm test` runs TypeScript directly, so it needs Node.js `22.18+`.

```bash
# 1. Install dependencies
npm install

# 2. Run development server with HMR
npm run dev

# 3. Type-check TypeScript strictly
npm run typecheck

# 4. Build optimized production bundle to dist/
npm run build

# 5. Preview the production build locally
npm run preview
```

---

## Deployment (Vercel / Netlify / Cloudflare Pages)

The project builds to static assets inside `dist/` with zero backend dependencies:

- **Build command:** `npm run build`
- **Output directory:** `dist`
- **SPA / Query URL support:** Standard static hosting works out of the box because view switching uses query parameters (`?view=classic`, `?scene=drawer`) rather than nested server routes.

For deep architectural notes, camera math, and customization instructions (adding products, updating prices/variants, or editing 3D props), see [docs/ARCHITECTURE.md](./docs/ARCHITECTURE.md).
