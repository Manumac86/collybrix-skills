# Collybrix Presentations — Skill para Claude

Genera presentaciones con la marca Collybrix en dos formatos a la vez:
- **HTML interactivo** (navegable con teclado, pantalla completa, auto-escalado 16:9).
- **PDF** (una slide por página, apaisado, fiel al degradado y tipografías).

## Estructura
```
collybrix-presentations/
├── SKILL.md                  ← instrucciones para Claude (léelo primero)
├── assets/
│   ├── theme.css             ← sistema de diseño (paleta, layouts, navegación, print)
│   ├── logo-white.png        ← colibrí blanco (slides oscuras)
│   ├── logo-navy.png         ← colibrí navy (slides claras)
│   └── background.png        ← degradado original (opcional; el CSS lo reproduce)
├── templates/
│   ├── deck-template.html    ← deck completo de ejemplo (todos los layouts)
│   └── SNIPPETS.md           ← bloques copy-paste por tipo de slide
└── scripts/
    └── build_pdf.py          ← HTML → PDF (Playwright/Chromium)
```

## Uso rápido
```bash
mkdir deck && cd deck
cp -r ../collybrix-presentations/assets .
cp -r ../collybrix-presentations/scripts .
cp ../collybrix-presentations/templates/deck-template.html deck.html
# edita las <section class="cb-slide …"> con tu contenido
python3 scripts/build_pdf.py deck.html deck.pdf
```

> **Importante:** `deck.html` debe estar al mismo nivel que la carpeta `assets/`,
> o el CSS y el logo no cargarán.

## Instalación como skill
Coloca la carpeta `collybrix-presentations/` donde Claude lea sus skills
(p. ej. `/mnt/skills/user/` en este entorno, o tu directorio de skills de Claude Code).
