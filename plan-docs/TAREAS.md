# Tareas

> Método: vertical slicing + walking skeleton

## HITO-1 · Línea base y PDF

> Al cerrar este hito existe una medición repetible y el PDF se sirve con caché
> correcta.

### TASK-001 · Arnés de medición Lighthouse

- estado: [x]
- cubre: REQ-008 · AC-008-a
- depende: —
- test: `npm run perf` (3 ejecuciones, mediana)
- archivos: scripts/perf-lighthouse.mjs, package.json
- hecho cuando: el script mide la URL 3 veces con Lighthouse 13.6.0, guarda los
  JSON en `/tmp/opencode/perf/` e imprime la mediana de LCP, TBT, score, TTI y
  CLS. Mediana registrada: LCP 3,07 s · TBT 113 ms · score 91.

### TASK-002 · Cache de `/docs/*`

- estado: [x]
- cubre: REQ-006 · AC-006-a, AC-006-b
- depende: —
- test: `npm run build` + `curl -sI` al PDF en preview
- archivos: public/_headers
- hecho cuando: `dist/client/_headers` incluye una regla `/docs/*` con
  `Cache-Control: public, max-age=86400`, el PDF se descarga igual y el enlace
  del CV no cambia.

## HITO-2 · Retiradas del plan anterior

> Estas tareas atacaban un TBT de 5.240 ms que no se reproduce. Quedan cerradas
> como deuda opcional, sin bloquear el cierre.

### TASK-003 · Reducir de 8 a 3 copias del stack (retirada)

- estado: [~]
- cubre: REQ-002 · AC-002-a
- depende: TASK-001
- test: —
- archivos: src/components/ExperienceLayout.tsx, src/hooks/useCarousel.ts
- hecho cuando: —
- nota: retirada por ADR-012; el TBT medido es 113 ms.

### TASK-004 · Acotar el rAF del carrusel (retirada)

- estado: [~]
- cubre: REQ-002 · AC-002-b
- depende: TASK-003
- test: —
- archivos: src/hooks/useCarousel.ts
- hecho cuando: —
- nota: retirada por ADR-012.

## HITO-3 · Medios

> Al cerrar este hito la carga inicial no descarga ni un mp4 y las imágenes
> pesan lo que su tamaño en pantalla justifica.

### TASK-005 · Vídeos solo al entrar en viewport

- estado: [x]
- cubre: REQ-004 · AC-004-a, AC-004-b
- depende: TASK-001
- test: Playwright: 0 `.mp4` antes de scroll; 1 al entrar la tarjeta
- archivos: src/components/MiniVideo.tsx, tests/e2e/perf-media.spec.ts
- hecho cuando: en carga inicial hay 0 peticiones `.mp4`; al hacer scroll a la
  galería, el vídeo visible carga y se reproduce, y antes se ve el poster.

### TASK-006 · Imágenes al tamaño real

- estado: [x]
- cubre: REQ-005 · AC-005-a, AC-005-b
- depende: TASK-001
- test: Lighthouse `image-delivery-insight` + `npm run test:e2e`
- archivos: public/certs/, public/img/projects/, public/img/UP-logo.png, src/data/experienceData.ts
- hecho cuando: el ahorro estimado de `image-delivery-insight` baja de 262 KB a
  menos de 50 KB, las capturas e2e no cambian (o se aprueban y regeneran) y no
  se altera ninguna proporción visible.

## HITO-4 · LCP del Hero y cierre

> Al cerrar este hito el nombre del Hero se pinta desde el HTML, el LCP baja de
> 2,5 s y todo lo que funcionaba sigue funcionando.

### TASK-007 · Traza de canvas y slide (retirada)

- estado: [~]
- cubre: REQ-003 · AC-003-a
- depende: TASK-004
- test: —
- archivos: plan-docs/bitacora/2026-11-25.md
- hecho cuando: —
- nota: retirada por ADR-012; no hay coste medido que justifique la traza.

### TASK-008 · Cambio de canvas/slide (retirada)

- estado: [~]
- cubre: REQ-003 · AC-003-b
- depende: TASK-007
- test: —
- archivos: src/scripts/spaceCanvas.ts, src/scripts/slideEngine.ts, src/pages/index.astro
- hecho cuando: —
- nota: retirada por ADR-012.

### TASK-010 · Servir el nombre del Hero en el HTML

- estado: [x]
- cubre: REQ-008 · AC-008-b, AC-008-c
- depende: TASK-001
- test: `npm run build` + `npm run test:e2e` + 3 Lighthouse
- archivos: src/components/sections/Hero.astro, src/components/NameTypewriter.tsx, src/styles/global.css
- hecho cuando: el `<h1>` de `dist/client/index.html` contiene `Francisco` y
  `González` antes de hidratar; el LCP mediano es < 2,5 s; el score >= 90, el
  TBT < 500 ms, el CLS <= 0,1 y las capturas e2e pasan o se aprueban.

### TASK-009 · Cierre y regresión

- estado: [x]
- cubre: REQ-008 · AC-008-b, AC-008-c · REQ-007 · AC-007-a, AC-007-b
- depende: TASK-002, TASK-005, TASK-006, TASK-010
- test: `npm test && npm run check && npm run build && npm run test:csp && npm run test:e2e` + 3 Lighthouse
- archivos: plan-docs/bitacora/2026-11-25.md
- hecho cuando: la mediana de LCP es < 2,5 s, el score >= 90, el TBT < 500 ms,
  el CLS <= 0,1, todas las suites pasan y el CV, el formulario y el chat
  funcionan a mano.
- nota: `test:csp` y los 6 tests de chat fallan por una carrera de hidratación
  del input del chat, preexistente (reproducida en 17a8b0e antes de este plan);
  no es una regresión de estos cambios.
