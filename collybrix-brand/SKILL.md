---
name: collybrix-brand
description: "Use this skill whenever a deliverable must carry the Collybrix corporate identity — not only presentations, but websites, landing pages, web/mobile app UI, dashboards, newsletters/emails, social or marketing assets, branded documents, or any component that should look like Collybrix. Triggers include any mention of Collybrix branding/brand/identity/style, 'make this on-brand for Collybrix', building a Collybrix landing/web/app/email/deck, or applying the Collybrix palette, gradient, hummingbird logo or Montserrat/Nunito type. Provides design tokens (CSS/JSON/Tailwind), the full logo set (icon + lockups in color/white/ink, transparent PNG), a component library, ready templates (landing, email, app shell, presentation) and brand guidelines. For a pure .pptx file use the pptx skill; for everything else Collybrix-branded, use this."
license: Proprietary — Collybrix Aceleradora, S.L.
---

# Collybrix Brand Identity

The single source of truth for **anything that must look like Collybrix**: web, apps,
landings, dashboards, newsletters, presentations, social and documents. Don't reinvent
the palette or hand-pick colors — wire up the tokens and use the components below.

## Folder map

```
collybrix-brand/
├── brand/
│   ├── BRAND_GUIDELINES.md      ← palette, logo usage, type, layout rules (read for any branded work)
│   ├── tokens.css               ← CSS variables — SINGLE SOURCE OF TRUTH (colors, gradients, type, spacing)
│   ├── tokens.json              ← same tokens for tooling / design apps
│   ├── tailwind-preset.js       ← Tailwind palette/preset (cb-* utilities)
│   └── logos/                   ← transparent PNGs, all variants (see Logo system)
├── components/
│   ├── components.css           ← branded components (buttons, cards, nav, inputs, badges, stats…)
│   └── ui-kit.html              ← living style guide showing every token & component
├── templates/
│   ├── landing.html             ← branded marketing landing starter
│   ├── email-newsletter.html    ← email-safe newsletter (tables + inline styles)
│   ├── app-shell.html           ← dashboard / internal-tool shell (sidebar + header)
│   └── presentation/            ← interactive deck + PDF system (deck-template.html, SNIPPETS.md, assets/)
└── scripts/
    └── html_to_pdf.py           ← render any branded HTML to PDF (Playwright/Chromium)
```

## How to use it (per medium)

**Always start by skimming `brand/BRAND_GUIDELINES.md`.** Then:

| Deliverable | Do this |
|---|---|
| **Website / landing** | Link `brand/tokens.css` + `components/components.css`; start from `templates/landing.html`. Use `.cb-*` classes; never hardcode hex. |
| **Web/mobile app UI, dashboard** | Same two stylesheets; start from `templates/app-shell.html`. For React/Tailwind (Emmanuel's stack: Next.js + Tailwind v4 + shadcn), import `brand/tailwind-preset.js` (v3) or mirror `tokens.css` into a `@theme` block (v4). |
| **Newsletter / email** | Start from `templates/email-newsletter.html`. Email rules: tables for layout, **inline** styles, web-safe font fallback (Arial), hosted absolute image URLs for logos. Don't use external CSS or fl/grid. |
| **Presentation / pitch / deck** | Go to `templates/presentation/`. Author a `deck.html` next to its `assets/` folder, then `python3 scripts/html_to_pdf.py deck.html deck.pdf`. See that folder's `SNIPPETS.md` and the `## Presentations` section below. |
| **Single component / snippet** | Copy the relevant block from `components/ui-kit.html` and keep `tokens.css` + `components.css` loaded. |
| **PDF of any branded HTML** | `python3 scripts/html_to_pdf.py input.html output.pdf` (landscape 1280×720 by default — adjust the script's width/height for A4/portrait if needed). |

### Wiring the tokens

```html
<link rel="stylesheet" href="brand/tokens.css">        <!-- variables + fonts -->
<link rel="stylesheet" href="components/components.css"> <!-- branded components -->
<body class="cb"> … </body>
```

Then build with variables/classes:
- Colors: `var(--cb-teal-700)`, `var(--cb-cyan-400)`, `var(--cb-ink)`, …
- Gradients: `var(--cb-gradient-brand)`, `--cb-gradient-hero`, `--cb-gradient-soft`.
- Type: `var(--cb-font-display)` (Montserrat), `var(--cb-font-body)` (Nunito).
- Components: `.cb-btn--primary`, `.cb-card`, `.cb-kicker`, `.cb-badge`, `.cb-stat__num`, `.cb-nav`, `.cb-input`, surfaces `.cb-surface-hero/-soft/-dark`.

> **Tailwind v4:** there's no JS preset step — translate `tokens.css` into a `@theme { --color-cb-teal-700: #1F7294; … }` block, or just `@import` `tokens.css` and use the CSS variables directly. The preset is for v3.

## Logo system

All in `brand/logos/` as transparent PNG. Pick **composition × treatment** by background:

- Compositions: `icon` · `lockup-vertical` (bird over wordmark) · `lockup-horizontal` (wordmark + bird).
- Treatments: `-color` (teal gradient) and `-white` → **dark backgrounds**; `-ink` (navy) → **light backgrounds**.
- e.g. `logos/lockup-horizontal-white.png` for a navbar on the brand gradient; `logos/icon-ink.png` as a watermark on a light slide.

Keep clear space around the mark; don't recolor, stretch, or add effects. Favicon/avatar → `icon-*`.

## Presentations (quick path)

The deck engine lives in `templates/presentation/`. Each slide is a `<section class="cb-slide …">`
authored at 1280×720; the same HTML powers an interactive, keyboard-navigable deck **and** a
1-slide-per-page PDF.

```bash
mkdir deck && cd deck
cp -r ../collybrix-brand/templates/presentation/assets .
cp ../collybrix-brand/templates/presentation/deck-template.html deck.html
# edit the <section class="cb-slide …"> blocks (see ../presentation/SNIPPETS.md)
python3 ../collybrix-brand/scripts/html_to_pdf.py deck.html deck.pdf
```

> **Critical:** the deck `.html` must sit beside its `assets/` folder, or the CSS and logo
> won't load. Layouts available: `cb-slide--hero`, `cb-slide--section` (with `<img class="cb-bird">`),
> light content slides (`cb-cols`, `cb-grid`, `cb-rows`, `cb-compare`, `cb-stats`), `cb-slide--closing`.

## QA (required, fast)

For HTML, render to image and eyeball; for PDF, rasterize:
```bash
python3 scripts/html_to_pdf.py page.html page.pdf
pdftoppm -jpeg -r 90 page.pdf qa && ls qa-*.jpg   # then view the images
```
Check: logo variant matches its background (color/white on dark, ink on light), text contrast,
gradient direction, no overflow, components consistent. Fix real issues once, then stop.

**Common pitfalls**
- *Logo invisible* → wrong treatment for the background (e.g. white logo on white). Switch to `-ink`/`-color`.
- *Deck renders unstyled* → `deck.html` not beside `assets/`.
- *Email looks broken* → used external CSS/flex/grid or relative image src; emails need tables + inline styles + hosted images.
- *Off-brand colors* → hardcoded hex instead of tokens; replace with `var(--cb-…)` / `.cb-*`.

## Dependencies
`playwright` + Chromium (PDF) and `pdftoppm` (QA) are available here. Web fonts load from
Google Fonts at render time; offline falls back to system sans-serif.
