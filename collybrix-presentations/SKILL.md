---
name: collybrix-presentations
description: "Use this skill whenever the user wants to create, build, or export a Collybrix-branded presentation, slide deck, pitch, or service catalog as an interactive HTML deck and/or a PDF. Triggers include any mention of a 'Collybrix presentation/deck/slides/catálogo', branded slides in Collybrix style, turning content into Collybrix-styled slides, or exporting such a deck to PDF. Produces a single self-contained HTML file (keyboard-navigable, fullscreen, auto-scaling) plus a print-perfect PDF, using the official Collybrix palette, gradient, Montserrat/Nunito typography and hummingbird logo. Do NOT use for plain .pptx generation (use the pptx skill) or non-Collybrix decks."
license: Proprietary — Collybrix Aceleradora, S.L.
---

# Collybrix Presentations

Build **interactive HTML decks** and **print-perfect PDFs** in the official Collybrix
brand: teal→cyan→white gradient, Montserrat/Nunito type, and the hummingbird mark.

## What you produce

One **self-contained HTML deck** (`deck.html`) that is:
- Keyboard-navigable (← → space, Home/End, `F` fullscreen), with on-screen controls, a progress bar and slide counter.
- Auto-scaled: each slide is authored at a fixed **1280×720 (16:9)** and scaled to fit any screen.
- Directly exportable to a **1-slide-per-page landscape PDF** via the bundled script.

Both outputs share the same HTML + CSS, so they always match.

---

## ⚠️ The one rule that breaks everything if ignored

The deck HTML references brand assets with **relative paths** (`assets/theme.css`,
`assets/logo-white.png`, …). **The deck `.html` must sit at the SAME folder level as the
`assets/` directory.** If you put it inside a subfolder, the CSS and logo silently fail
to load and the deck renders as unstyled black text.

So the working layout is always:

```
<work-dir>/
├── assets/         ← copy this whole folder from the skill
│   ├── theme.css
│   ├── logo-white.png
│   ├── logo-navy.png
│   └── background.png
├── scripts/
│   └── build_pdf.py
└── deck.html       ← YOU create this, next to assets/
```

---

## Workflow

### 1. Set up the work directory

```bash
SKILL=/path/to/collybrix-presentations          # this skill's folder
mkdir -p /home/claude/deck && cd /home/claude/deck
cp -r "$SKILL/assets" .
cp -r "$SKILL/scripts" .
```

### 2. Author `deck.html`

Start from `templates/deck-template.html` (a complete working deck that demonstrates
every layout) and replace its slides with the user's content. Keep the head, the
`<div class="cb-viewport"><div class="cb-stage">…</div></div>` wrapper, the controls,
and the `<script>` exactly as-is — only edit the `<section class="cb-slide …">` blocks.

```bash
cp "$SKILL/templates/deck-template.html" deck.html
# then edit the slides
```

Use the **Slide layout catalog** below (or `templates/SNIPPETS.md`) to assemble slides.
Each slide is one `<section class="cb-slide …">`. The first content slide of a deck is
usually a `cb-slide--hero` cover; major sections get a `cb-slide--section` divider;
end with a `cb-slide--closing` slide.

**Update the counter** in the controls (`<span class="cb-counter" id="cbCounter">1 / N</span>`)
to the real slide count — the script overwrites it on load, so this is cosmetic only, but keep it tidy.

### 3. Export the PDF

```bash
python3 scripts/build_pdf.py deck.html deck.pdf
```

This drives headless Chromium, waits for the web fonts, and prints landscape
1280×720 pages with backgrounds on. Gradients, fonts and the logo all come through.

### 4. Deliver

Present **both** files (`deck.html` for interactive use, `deck.pdf` for sharing).
The HTML only works with the `assets/` folder beside it — when handing off the HTML,
tell the user to keep `deck.html` and `assets/` together (zip them if needed). The PDF
is fully standalone.

---

## Brand reference

| Token | Hex | Use |
|-------|-----|-----|
| Navy 900 | `#083C68` | Titles on light slides |
| Blue 800 | `#134977` | Deep accents |
| Teal 700 | `#247292` | Kickers, subtitles, gradients |
| Teal 600 | `#2D88A0` | Icon gradients |
| Cyan 500 | `#48C8CB` | Icon gradients, accents |
| Cyan 400 | `#59F3E7` | Bright accent, progress bar |
| Mint 300 | `#ACF9F3` | Accent text on dark slides |
| Mint 100 | `#E3FFFD` | Light fills |
| Danger | `#E74C3C` / bg `#FFE8E8` | "Costly / no-method" comparison column |
| Success | `#2ECC71` / bg `#E8F8F8` | Collybrix-advantage comparison column |

- **Fonts**: Montserrat (titles/kickers, weights 300–600) + Nunito (body). Loaded from Google Fonts by `theme.css`.
- **Signature gradient**: deep navy `#0B446F` → cyan `#71E5E2` → near-white `#F4FFFF`, diagonal.
- **Tagline**: `FIRST DO IT · THEN DO IT RIGHT · THEN DO IT BETTER`.
- **Logo**: `logo-white.png` (on dark/gradient slides), `logo-navy.png` (on light slides).
- All design tokens are CSS variables in `assets/theme.css` (`--cb-navy-900`, etc.). **Use the classes; don't hardcode colors.**

---

## Slide layout catalog

All layouts live in `templates/deck-template.html` and `templates/SNIPPETS.md`. Quick map:

| Class on `<section class="cb-slide …">` | Layout |
|------|--------|
| `cb-slide--hero` | Cover: big title on saturated gradient + tagline + date |
| `cb-slide--section` | Section divider: kicker + title + hummingbird (add `<img class="cb-bird">`, `cb-no-watermark`) |
| *(none)* | Light content slide; build the body from blocks below |
| `cb-slide--closing` | Closing CTA: title + subtitle + CTA + hummingbird (`<img class="cb-bird cb-bird--lg">`, `cb-no-watermark`) |

Body blocks for content slides:
- **`.cb-head`** → `.cb-title` + optional `.cb-subtitle` (slide header).
- **`.cb-cols`** → two columns: `.cb-figure` (image/illustration) + bullet list. Good for "Nuestra solución".
- **`.cb-eyebrow`** → small "Lo que incluye:" lead-in.
- **`.cb-bullets`** → branded square-bullet list; wrap key terms in `<b>`.
- **`.cb-grid cb-grid--2/3/4`** of **`.cb-card`** (icon chip + `<h3>` + `<p>`). Good for offerings/feature grids.
- **`.cb-rows`** of **`.cb-row`** (round icon + `<h3>` + `<p>`). Good for "¿Por qué Collybrix?".
- **`.cb-compare`** → `.cb-col.cb-col--bad` (red ✕) vs `.cb-col.cb-col--good` (teal ✓), each with `.cb-col-label`, `.cb-price` (with `<small>`), `<ul>`. Add a `.cb-banner` underneath for the takeaway. Good for "Comparativa de inversión".
- **`.cb-stats`** of **`.cb-stat`** (`.cb-stat-num` big gradient number + `.cb-stat-label`). Good for impact metrics.
- **`.cb-pagenum`** → optional page number, bottom-right of content slides.

Icon chips use simple glyphs (◆ ▣ ◈ ▲ ●). Swap for inline SVG or an emoji if the user wants richer icons; keep them white inside the gradient chip.

---

## Design guidance (keep it on-brand)

- **Sandwich structure**: dark saturated gradient on cover / section dividers / closing; light airy slides for content. This is already wired into the classes — just pick the right class.
- One idea per slide. Titles in Montserrat Light read best large (40–60px) — let them breathe.
- Prefer cards/rows/stat callouts over walls of text. Every content slide should have a visual block.
- Don't add accent stripes or underlines beneath titles — the gradient + hummingbird already carry the brand.
- Wrap emphasis in `<b>`/`<strong>`; the CSS styles them in navy automatically.
- Keep ~64px slide padding (built into `.cb-slide`); don't push content to the edges.

---

## QA (required, fast)

1. Render: `python3 scripts/build_pdf.py deck.html deck.pdf`
2. Rasterize and eyeball:
   ```bash
   pdftoppm -jpeg -r 90 deck.pdf qa && ls qa-*.jpg
   ```
   View the images. Check: text fits inside cards (no overflow), titles readable against
   their background, comparison columns aligned, no empty/half-built slide, logo visible
   on section/closing slides.
3. Fix real issues (overflow, low contrast, missing content), re-render once, stop.
   Don't chase sub-pixel nudges.

**Common pitfalls**
- *Unstyled black text in the PDF* → the deck isn't beside `assets/` (see the one rule above).
- *Bird missing on section/closing* → use a real `<img class="cb-bird">`, not a CSS pseudo-element, and add `cb-no-watermark` to that section.
- *Text overflowing a card* → shorten copy or move content to a second slide; don't shrink below the type scale.

---

## Dependencies

- `playwright` with Chromium (for PDF) — already available in this environment.
- `pdftoppm` (Poppler) for QA rasterization.
- Internet access for Google Fonts at render time (Montserrat/Nunito). If offline, the
  deck still works but falls back to system sans-serif.
