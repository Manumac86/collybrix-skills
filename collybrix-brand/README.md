# Collybrix · Brand Identity Skill

Skill de **identidad corporativa** de Collybrix para Claude. No solo presentaciones:
sirve para webs, landings, apps/dashboards, newsletters, decks y cualquier pieza de marca.

## Qué incluye
- **`brand/`** — la fuente de verdad: guía de marca, design tokens (`tokens.css`, `tokens.json`,
  `tailwind-preset.js`) y el set completo de logos en PNG transparente
  (icono + lockup vertical + lockup horizontal, en color / blanco / tinta).
- **`components/`** — librería de componentes (`components.css`) y un UI kit visual (`ui-kit.html`).
- **`templates/`** — arranques listos: `landing.html`, `email-newsletter.html`, `app-shell.html`
  y el motor de presentaciones en `presentation/`.
- **`scripts/html_to_pdf.py`** — exporta cualquier HTML de marca a PDF.

## Uso rápido (web/landing/app)
```html
<link rel="stylesheet" href="brand/tokens.css">
<link rel="stylesheet" href="components/components.css">
<body class="cb"> … usa clases .cb-* y variables var(--cb-…) … </body>
```
Empieza copiando la plantilla más cercana de `templates/` y edítala.

## Presentaciones
```bash
mkdir deck && cd deck
cp -r ../collybrix-brand/templates/presentation/assets .
cp ../collybrix-brand/templates/presentation/deck-template.html deck.html
python3 ../collybrix-brand/scripts/html_to_pdf.py deck.html deck.pdf
```
El `deck.html` debe quedar junto a `assets/`.

## Instalación como skill
Copia la carpeta `collybrix-brand/` a tu directorio de skills (p. ej. `/mnt/skills/user/`).
Lee `SKILL.md` para el detalle de uso por medio.
