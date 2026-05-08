# CLAUDE.md

This file provides guidance to Claude Code (claude.ai/code) when working with code in this repository.

## Project state: pre-bootstrap

This directory currently contains **a single source file** holding the entire site as one React component:

- `import React, { useState, useEffect.txt` — ~770 lines, a complete React landing page for **ISODECO** (a Portuguese brand selling wall coverings, slat panels, SPC flooring, marble-effect PVC, etc.).

There is no `package.json`, no bundler config, no `node_modules`, no test runner, and no git history. The file extension is `.txt`, not `.jsx`/`.tsx`. **Do not invent or run `npm`/`yarn`/`vite` commands** — none are wired up. If the user asks to "run" or "build" the site, the first step is bootstrapping a project (Vite + React + Tailwind is the natural fit given the code; confirm with the user before scaffolding).

When the project is bootstrapped, the source file should be renamed to `.jsx` (or `.tsx`) and split — see "Refactoring the monolith" below.

## Architecture of the single file

The file is one default-exported `App` component composed of section components, all in one module. Read top-to-bottom it goes:

1. **Utility hook** — `useScrollReveal` wraps `IntersectionObserver` to flip an `isVisible` flag once an element scrolls into view, then unobserves itself. This is the only custom hook.
2. **Reusable primitives**:
   - `FadeIn` — wraps children with opacity + translate transitions driven by `useScrollReveal`. Accepts `delay` (ms) and `direction` (`up`/`left`/`right`). Used everywhere; staggered lists pass `delay={idx * 50}` or `idx * 100`.
   - `Button` — five named variants (`primary`, `primaryDark`, `secondary`, `outline`, `outlineDark`). All buttons in the site go through this — do not introduce raw `<button>` elements with bespoke classes.
3. **Section components** (each is a full `<section>`): `Navbar`, `Hero`, `Categories`, `ShopByRoom`, `BeforeAfterSlider`, `B2BPlatform`, `ProductPreviewArea`, `AIFeature`, `TrustSection`, `InspirationGallery`, `CTASection`, `Footer`.
4. **`App`** — renders an inline `<style>` block with global CSS (font, scroll-behavior, scrollbar styling) and composes the sections in the order above inside a `<main>`.

Anchor IDs used by the navbar: `#categories`, `#espacos`, `#transformation`, `#professionals`. Adding/removing/renaming sections must keep these anchors in sync with the `Navbar` component's links.

## Design system (encoded in Tailwind classes, not in a config)

Tailwind is used via utility classes inline; there is currently no `tailwind.config.js`. The conventions to preserve:

- **Palette**: neutral `stone-*` scale for backgrounds, text, and borders. Brand accent is the literal hex `#D17A51` (warm terracotta) — used for icons, hover states, focus accents, and the before/after slider handle. Off-white page background is `#FAFAFA`. Dark sections use `bg-stone-900` with `stone-300`/`stone-400` body text.
- **Typography**: Inter (declared in the inline `<style>`), with system-ui fallback. Headings are `font-bold`; tracking-widest uppercase is reserved for eyebrow labels and footer column titles.
- **Radius**: `rounded-sm` is the house style. Full radii (`rounded-full`) are reserved for circular icon badges. Avoid `rounded-md`/`rounded-lg`.
- **Container**: `max-w-7xl mx-auto px-6` for every section's inner wrapper.
- **Animation**: scroll-triggered fades via `FadeIn`. Hover effects use `transition-colors`/`transition-transform` with `duration-300`–`duration-700`. The before/after slider uses ref-based DOM mutation (`clipPath`, `style.left`) instead of React state for drag performance — keep it that way.

## Content & locale

- **Language: Portuguese (pt-PT).** All copy, labels, and CTAs are in Portuguese. Preserve this when editing; do not translate to English unless the user asks.
- **Brand**: ISODECO, Portugal. Two audiences (B2C particulares + B2B profissionais/revendedores) — the site has parallel paths for each, and the `B2BPlatform` and `ProductPreviewArea` sections both surface the B2B distinction.
- **Imagery**: hosted on Cloudinary (`res.cloudinary.com/dnxoz9alm/...`) and Unsplash. Keep `loading="lazy"` on gallery/category thumbnails.

## Refactoring the monolith

When the user is ready to split the file, the natural shape is:

```
src/
  hooks/useScrollReveal.js
  components/FadeIn.jsx
  components/Button.jsx
  sections/Navbar.jsx, Hero.jsx, Categories.jsx, ...
  App.jsx
```

The inline `<style>` block in `App` should move to a real CSS file (or `index.css` + `@tailwind` directives) once Tailwind is properly installed. Until then, leave it inline — it is load-bearing for the global font and scrollbar styling.

## Dependencies (implied, not installed)

Imports in the file:
- `react` (uses `useState`, `useEffect`, `useRef`)
- `lucide-react` (all icons: `ArrowRight`, `ChevronRight`, `Ruler`, `Package`, `ShieldCheck`, `Wrench`, `FileText`, `ShoppingBag`, `Camera`, `Users`, `Building`, `CheckCircle2`, `Menu`, `X`, `ShoppingCart`, `Calculator`, `Truck`)

Plus Tailwind CSS at runtime. Note: `ShoppingBag` is imported but unused — safe to drop on the next edit.
