# Collybrix — Catálogo de snippets de slide

Copia un bloque `<section class="cb-slide …">` y rellénalo. Cada slide mide 1280×720.
Pégalos dentro de `<div class="cb-stage"> … </div>`. La primera slide visible debe llevar
`is-active` (el script la gestiona, pero déjala en la portada).

---

## Portada (hero)

```html
<section class="cb-slide cb-slide--hero is-active">
  <p class="cb-kicker" style="color:var(--cb-mint-300)">Catálogo de servicios</p>
  <h1 class="cb-title">Servicios <strong>Collybrix</strong></h1>
  <p class="cb-tagline">FIRST DO IT · THEN DO IT RIGHT · THEN DO IT BETTER</p>
  <div class="cb-meta">Enero 2025</div>
</section>
```

## Divisor de sección

```html
<section class="cb-slide cb-slide--section cb-no-watermark">
  <img class="cb-bird" src="assets/logo-white.png" alt="">
  <p class="cb-kicker">Servicio 01</p>
  <h2 class="cb-title">CTO-as-a-Service</h2>
</section>
```

## Contenido: dos columnas (figura + bullets)

```html
<section class="cb-slide">
  <div class="cb-head">
    <h2 class="cb-title">Nuestra solución</h2>
    <p class="cb-subtitle">No somos una consultora. Somos vuestros co-fundadores técnicos.</p>
  </div>
  <div class="cb-cols">
    <div class="cb-figure">
      <img src="assets/logo-navy.png" alt="" style="max-height:240px;opacity:.85">
    </div>
    <div>
      <p class="cb-eyebrow">Lo que incluye:</p>
      <ul class="cb-bullets">
        <li><span><b>Dirección técnica:</b> estrategia y arquitectura con visión sénior.</span></li>
        <li><span><b>Gestión del desarrollo:</b> metodología orientada a hitos.</span></li>
        <li><span><b>Liderazgo de equipo:</b> mentoría y gestión del equipo.</span></li>
      </ul>
    </div>
  </div>
  <div class="cb-pagenum">02</div>
</section>
```

## Contenido: grid de tarjetas (2 / 3 / 4 columnas)

```html
<section class="cb-slide">
  <div class="cb-head"><h2 class="cb-title">¿Qué ofrecemos?</h2></div>
  <div class="cb-grid cb-grid--4">
    <div class="cb-card"><div class="cb-card-icon">◆</div><h3>CTO-as-a-Service</h3><p>Liderazgo técnico y arquitectura escalable.</p></div>
    <div class="cb-card"><div class="cb-card-icon">▣</div><h3>Software Factory</h3><p>Desarrollo a medida end-to-end.</p></div>
    <div class="cb-card"><div class="cb-card-icon">◈</div><h3>Consulting</h3><p>Asesoramiento e integración.</p></div>
    <div class="cb-card"><div class="cb-card-icon">▲</div><h3>Training</h3><p>Capacitación práctica en IA.</p></div>
  </div>
  <div class="cb-pagenum">03</div>
</section>
```
Cambia `cb-grid--4` por `cb-grid--3` o `cb-grid--2` según el nº de tarjetas.

## Contenido: filas con icono

```html
<section class="cb-slide">
  <div class="cb-head"><h2 class="cb-title">¿Por qué Collybrix?</h2></div>
  <div class="cb-rows">
    <div class="cb-row"><div class="cb-row-icon">◆</div><div>
      <h3>Mentalidad de producto</h3><p>Pensamos como co-fundadores: nos comprometemos con el resultado.</p></div></div>
    <div class="cb-row"><div class="cb-row-icon">▲</div><div>
      <h3>Reducción de riesgo</h3><p>Equipo con contexto desde el día 1, sin curva de onboarding.</p></div></div>
  </div>
  <div class="cb-pagenum">05</div>
</section>
```

## Contenido: comparativa (rojo vs Collybrix) + banner

```html
<section class="cb-slide">
  <div class="cb-head"><h2 class="cb-title">Comparativa de inversión</h2></div>
  <div class="cb-compare">
    <div class="cb-col cb-col--bad">
      <p class="cb-col-label">CTO Onsite</p>
      <p class="cb-price">80K – 140K €/año<small>(70K€ brutos + ~30% costes empresa)</small></p>
      <ul>
        <li>Una sola persona (single point of failure)</li>
        <li>3–6 meses de búsqueda y onboarding</li>
        <li>Vacaciones, bajas y formación a tu cargo</li>
      </ul>
    </div>
    <div class="cb-col cb-col--good">
      <p class="cb-col-label">Collybrix CTO-as-a-Service</p>
      <p class="cb-price">Ahorro asegurado<small>Equipo completo · CTO + ingenieros</small></p>
      <ul>
        <li>Arranque inmediato, sin meses de búsqueda</li>
        <li>Experiencia escalando startups</li>
        <li>Transferencia de conocimiento incluida</li>
      </ul>
    </div>
  </div>
  <div class="cb-banner">Ahorro mínimo de 30.000 €/año + equipo soporte</div>
  <div class="cb-pagenum">06</div>
</section>
```

## Contenido: stat callouts grandes

```html
<section class="cb-slide">
  <div class="cb-head"><h2 class="cb-title">El impacto en números</h2></div>
  <div class="cb-stats">
    <div class="cb-stat"><div class="cb-stat-num">+30K€</div><div class="cb-stat-label">Ahorro anual mínimo</div></div>
    <div class="cb-stat"><div class="cb-stat-num">Día 1</div><div class="cb-stat-label">Equipo operativo con contexto</div></div>
    <div class="cb-stat"><div class="cb-stat-num">100K</div><div class="cb-stat-label">Usuarios soportados</div></div>
  </div>
  <div class="cb-pagenum">07</div>
</section>
```

## Cierre (CTA)

```html
<section class="cb-slide cb-slide--closing cb-no-watermark">
  <img class="cb-bird cb-bird--lg" src="assets/logo-white.png" alt="">
  <h2 class="cb-title">Collybrix</h2>
  <p class="cb-subtitle">Tu partner técnico para construir, lanzar y escalar.</p>
  <p class="cb-cta">¿Colaboramos?</p>
</section>
```

---

### Notas
- Resalta términos con `<b>` / `<strong>` → se pintan en navy automáticamente.
- Iconos: glifos simples (`◆ ▣ ◈ ▲ ●`), un emoji, o SVG inline en blanco.
- `cb-pagenum` es opcional; pon el número real de la slide.
- En divisores/cierre usa **`<img class="cb-bird">`** para el colibrí (no el pseudo-elemento) y añade `cb-no-watermark`.
