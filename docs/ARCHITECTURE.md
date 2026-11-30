# Yersolid Studio — Technical Architecture & Customization Guide

This document details the engineering internals of **Yersolid Studio**, covering the dual-mode rendering architecture, 3D camera choreography, HD texture pipeline, performance safeguards, accessibility guarantees, and step-by-step customization instructions.

---

## 1. Dual-Mode Architecture & State Ownership

```mermaid
flowchart TD
    Main["main.tsx (MotionConfig + LanguageProvider + ViewModeProvider)"] --> App["App.tsx (Lenis + Lazy Switcher)"]
    App -->|"mode === 'studio' (Default)"| Studio["StudioRoom.tsx (600vh Scroll HUD + Parity Modals)"]
    App -->|"mode === 'classic'"| Classic["ClassicStorefront.tsx (Product-First Storefront)"]
    Studio -->|"Lazy Chunk"| Room3D["StudioRoomScene3D.tsx (Single WebGL Canvas)"]
    Classic -->|"Lazy Chunk"| Desk3D["CommandDeckScene3D.tsx (Single WebGL Canvas)"]
    Studio --> XRay["XRayInteractive.tsx (SVG #ys-liquid-refract)"]
    Classic --> XRay
```

### View Mode Resolution Order (`src/context/ViewModeContext.tsx`)
On initial page load, `ViewModeProvider` determines the starting mode in strict priority order:
1. **Explicit Scene Deep Link:** `?scene=desk|drawer|license|faq|wall` forces `studio` mode and sets `initialSceneIndex`.
2. **Explicit View Query:** `?view=classic` or `?view=studio`.
3. **Persisted User Preference:** `localStorage.getItem('ys-view-mode')`.
4. **Default Fallback:** `'studio'`.

Calling `setMode(next)` persists the preference to `localStorage`, updates `?view=` via `window.history.replaceState` (clearing `?scene=` when switching to `classic`), resets `window.scrollY` to `0`, and unmounts the inactive view so GPU memory and WebGL contexts are released cleanly.

---

## 2. 3D Studio Room Camera Choreography (`src/data/studioPose.ts`)

`StudioRoom.tsx` drives a `600vh` vertical scroll container paired with a sticky `h-dvh` viewport. Rather than triggering React state updates on every scroll pixel, a single `requestAnimationFrame` loop computes normalized scroll progress `p ∈ [0, 1]`, applies damped smoothing (`smoothP += (targetP - smoothP) * 0.14`), and writes the camera pose directly into `poseRef.current`. React re-renders **only** when `pose.scene` crosses one of the 5 station boundaries (`0 -> 1 -> 2 -> 3 -> 4`).

### 5-Station Keyframe Map
All transitions between the 10 curated keyframes use **quintic smootherstep** (`u^3 * (u * (6u - 15) + 10)`) for zero-jerk physical inertia:

| Station | Stop `p` | Camera Direction & Purpose |
|---|---|---|
| **0 · Desk** | `0.00` | Facing `-Z` at the walnut workbench (`Studio Display`, `Pro Tablet`, `Linen Journal`, `Hardcover Storybook`, glowing brass architect lamp, flanking bookcases). |
| **1 · Drawer** | `0.30` | Yaw `+31°..+33°`, pitch `-35°..-37°`. Side walnut drawer slides forward (`0.44m`) and all 7 product cards fan upward out of the felt liner with spring hover elevation. |
| **2 · License** | `0.56` | Yaw `-60°..-62°`, pitch `-15°..-16°`. Faces the angled walnut drafting table (`rotY = +1.04 rad`) holding the tilted `1400×980` live bilingual Usage Rights folio and 3 clickable brass plaques. |
| **3 · FAQ** | `0.80` | Yaw `+57°..+58°`, pitch `-1°`. Faces the angled architectural walnut & slate easel (`rotY = -1.0 rad`) displaying all 6 clickable archival FAQ index cards in a 2×3 layout. |
| **4 · Wall** | `0.985` | Glides upward over the monitor (`y: 1.48 -> 1.68, z: 0.42 -> -1.25, fov: 36`) straight toward the illuminated circular brushed-brass `1024×1024` HD Yersolid Studio monogram. |

### Lenis Smooth Scroll Bridge
`App.tsx` manages a single `Lenis` instance (`lerp: 0.095` in Studio, `0.08` in Classic; bypassed automatically when `prefers-reduced-motion: reduce` is active). Programmatic chapter jumps dispatch a typed `ys-scroll-to` custom event so Lenis glides smoothly (`duration: 1.15s`) or snaps instantaneously (`immediate: true, force: true`) for URL deep links without scroll-fight jitter.

---

## 3. HD Texture Pipeline & GPU Optimization

1. **Deduplicated Preloaded Image Textures:** `StudioRoomScene3D.tsx` preloads unique asset URLs via `useTexture.preload(url)` and renders each screen/cover inside isolated `<Suspense>` `<TexturedPlane>` components so room architecture paints on frame 0 without blocking on network image decode.
2. **Maximum Hardware Anisotropy:** Every procedural and photographic texture calls `configureTexture(tex, Math.min(8, gl.capabilities.getMaxAnisotropy()))` with `SRGBColorSpace` and `LinearMipmapLinearFilter`, keeping text on oblique tablets, fanned drawer covers, and the tilted license ledger crisp.
3. **Vector-Crisp 1024×1024 Wall Medallion:** `makeHdMonogramTexture()` draws the faceted isometric champagne-gold `Y` hexagon and letter-spaced `YERSOLID STUDIO` wordmark at `1024×1024` natively on canvas, eliminating JPEG upscaling blur on the Wall close-up.
4. **Matte Paper Exposure Calibration:** Both the `1400×980` License Ledger and the six `384×384` FAQ index cards use warm archival parchment grounds (`#D5CBB6` / `#CBB994`), high matte roughness (`0.94`), `metalness={0}`, and calibrated local lights (`1.3–1.35`) so Bloom never washes out letterpress typography.
5. **Mobile GPU Protection:**
   - `StudioStage3D.tsx` lazily imports `StudioPostFXInner.tsx` (`EffectComposer`, `Bloom`, `Vignette`) **only** when `window.innerWidth >= 768` and `(pointer: coarse)` is false. Mobile devices never download or execute the `postfx` chunk.
   - DPR caps at `[1, 1.35]` on screens `< 768px` and `[1, 1.75]` on desktop.
   - `document.visibilitychange` switches `<Canvas frameloop>` to `'demand'` when the tab is backgrounded.
   - All procedural `CanvasTexture` instances are explicitly `.dispose()`d on unmount.

---

## 4. Optical Clear Liquid-Glass X-Ray (`src/components/XRayInteractive.tsx`)

The X-Ray inspector renders an inline SVG filter (`feTurbulence` -> `feDisplacementMap`, `scale="10"`) applied via `backdrop-filter: url(#...) saturate(165%)` inside a spring-damped circular loupe (`motion/react` `useSpring` + `useMotionTemplate` radial clip mask). Separate filter IDs (`ys-liquid-refract-classic` and `ys-liquid-refract-studio`) prevent DOM ID collisions. Keyboard and touch users can toggle **Full X-Ray** mode for instant full-frame blueprint inspection.

---

## 5. Accessibility & Mobile Safeguards

- **Dialog Focus Trapping (`useDialogFocusTrap`):** All modals (Product Inspector, Optical X-Ray, Value & Standards, Full License Matrix, and Classic Mobile Drawer) trap `Tab`/`Shift+Tab`, dismiss cleanly on `Escape`, and restore focus to the triggering element on close.
- **Zero-Overlap Mobile Studio Dock:** Below `640px`, Studio Mode displays a top 5-station horizontal tap bar (`Desk · Drawer · License · FAQ · Wall`) and stacks the bottom chapter title and active contextual panel in a single flex column so overlays never collide with headings.
- **Touch Target Sizing:** Interactive pills, tabs, and icon buttons enforce `>= 36–44px` minimum heights and clear `:focus-visible` champagne-gold outlines.
- **Reduced Motion:** `MotionConfig reducedMotion="user"`, CSS `@media (prefers-reduced-motion: reduce)`, Lenis bypass, and disabled 3D breathing/parallax respect user OS settings globally.

---

## 6. Customization Guide

### Adding or Updating Products (`src/data/content.ts`)
1. Add cover (`1000×558` `.jpg`/`.webp`) to `public/assets/covers/` and internal previews (`1200×675`) to `public/assets/previews/`.
2. Update the `PRODUCTS` array in `src/data/content.ts` (each entry includes bilingual `tagline`, `desc`, `features`, `cover`, `gallery`, Gumroad `href`, and optional `variants`).
3. Both **Classic CollectionSection** and **Studio Room 3D Drawer + Quick-Inspect Modal** read `PRODUCTS` directly and update automatically.

### Editing Bilingual Copy (`EN` / `ID`)
All interface text lives inside `COPY.en` and `COPY.id` in `src/data/content.ts`. Updating `COPY[lang].faq.items` or `LICENSE_MATRIX_ROWS` automatically repaints the 3D License Ledger and 3D FAQ Easel index cards live without touching 3D shader code.

### Tuning 3D Camera Angles
Adjust keyframe positions, yaw, pitch, or FOV inside `KEYFRAMES` and `STUDIO_SCENE_STOPS` in `src/data/studioPose.ts`.
