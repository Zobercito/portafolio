# Rendimiento — plan, cambios y verificación (2026-11)

Informe del trabajo de rendimiento sobre `https://zobercito.dev`. Resume el
diagnóstico, los cambios, las mediciones antes/después, el deploy y lo que queda
abierto. El plan formal vive en `plan-docs/`; este documento es la vista pública.

Medición: Lighthouse 13.6.0 móvil (`--form-factor=mobile`,
`--throttling-method=simulate`), 3 pasadas y mediana; traza de frames con
Playwright/Chromium a CPU 4×.

## Resumen

| Métrica (producción, móvil)    | Antes              | Después                         |
| ------------------------------ | ------------------ | ------------------------------- |
| LCP                            | 3,07 s             | **1,3 s**                       |
| Score                          | 91 (91/97/91)      | **93** (74/93/93)               |
| TBT                            | 113 ms (196/5/113) | 319 ms (1.466/319/312)          |
| CLS                            | 0,022              | **0**                           |
| Tirón al entrar en Experiencia | 37 frames >32 ms   | **7** (10 → 1 durante el slide) |
| Imágenes: ahorro estimado      | 262 KB             | **36 KB**                       |
| mp4 en la carga inicial        | 4, ~1,03 MB        | **0**                           |
| PDF                            | `max-age=0`        | `max-age=86400`                 |

La primera pasada post-deploy (74 / 1.466 ms) es un arranque frío; las dos
siguientes ya dan 93. El criterio del plan es la mediana de 3: LCP < 2,5 s,
score >= 90, TBT < 500 ms, CLS <= 0,1.

## Cómo se mide

```sh
npm run perf                         # Lighthouse móvil ×3 contra producción + mediana
npm run perf:experience              # traza de Experiencia (CPU 4×, producción)
npm run perf:experience <url> 4 novideo   # control: sin mp4
npm run smoke                        # cabeceras, APIs, assets y 404 en producción
```

`npm run perf` es el árbitro de las métricas. `npm run perf:experience` mide
frames perdidos, long tasks y peticiones `.mp4` al navegar a Experiencia; sus
modos `novideo` y `noisland` sirven para aislar la causa.

## Línea base y corrección del diagnóstico

La primera medición dio TBT 5.240 ms, pero era **una sola pasada** y no se
reprodujo. Con 3 pasadas y el mismo ETag de producción, la línea base real era:

- Score 91 (91/97/91), TBT 113 ms, LCP **3,07 s**, CLS 0,022.

El TBT y el score ya cumplían; el problema medible era el **LCP**. El plan se
reabrió y cambió de objetivo (ADR-010). Las tareas de carrusel y canvas se
retiraron porque no había coste medido (ADR-012).

## Causas

### 1. El LCP era el nombre del Hero

El elemento LCP era el `<span>` del `NameTypewriter`, una isla React con
`client:idle`. El HTML inicial tenía el `<h1>` vacío: el nombre se pintaba al
hidratar. El desglose del LCP daba 363 ms de TTFB y **1.456 ms de render delay**.

Se sustituyó por HTML renderizado en Astro con el nombre completo y cursor CSS;
el typewriter React salió del elemento LCP. La animación de tecleo y la errata
aleatoria desaparecen; el estado final visual (nombre, cursor, badge y flecha)
se mantiene.

### 2. El tirón de Experiencia eran los vídeos

Al entrar por primera vez en Experiencia, los cuatro mp4 se descargaban y
decodificaban durante la transición del slide. La traza a CPU 4× lo aisló:

| Escenario                     | Frames >32 ms | p95     |
| ----------------------------- | ------------- | ------- |
| Producción, antes del deploy  | 37            | 33,4 ms |
| Bloqueando los `.mp4`         | 0             | 16,7 ms |
| Bloqueando `ExperienceLayout` | 36            | 33,4 ms |

React y el carrusel no eran la causa. Se aplicó carga bajo demanda (0 mp4 al
cargar) y un **retraso de 850 ms** desde que la tarjeta entra en viewport, para
que el vídeo no compita con los 750 ms de transición. Si el usuario se va antes,
el timer se cancela.

### 3. Imágenes y PDF

- Certificados de 1600 px y 70 KB mostrados a ~56 px; posters de 1280 px y un
  logo PNG de 20 KB. Se generaron miniaturas de 400 px y un WebP para el logo;
  el lightbox conserva la imagen completa.
- El CV es un único PDF de 42.448 B. Se queda en el repo; `/docs/*` pasa a
  `Cache-Control: public, max-age=86400`. Si el CV cambia, conviene versionar el
  nombre y entonces sí se puede marcar `immutable`.

## Cambios aplicados

| Tarea    | Cambio                                              | Commit                          |
| -------- | --------------------------------------------------- | ------------------------------- |
| TASK-001 | Arnés `npm run perf` (Lighthouse 13.6.0, 3 pasadas) | `6e3a4ec`                       |
| TASK-002 | Caché de `/docs/*`                                  | `9cfc487`                       |
| TASK-005 | Vídeos bajo demanda                                 | `1b62c03`                       |
| TASK-006 | Miniaturas y compresión de imágenes                 | `17a8b0e`                       |
| TASK-010 | Nombre del Hero en el HTML                          | `7692bb6`                       |
| TASK-010 | Capturas e2e del Hero regeneradas                   | `deb1b2a`                       |
| Hotfix   | Retraso de 850 ms en la carga de vídeo              | `d2d702b`                       |
| Cierre   | Plan y bitácora                                     | `8b6d604`, `3f5c8b8`, `3f9090a` |

Archivos principales: `src/components/sections/Hero.astro`,
`src/components/MiniVideo.tsx`, `src/data/experienceData.ts`, `public/_headers`,
`scripts/perf-lighthouse.mjs`, `scripts/perf-experience.mjs`.

## Estado en producción

- Worker `portafolio`, versión `fe261f45-bc36-429d-99f3-a815b1d2f572`.
- `npm run smoke`: **7/7** (cabeceras, assets inmutables, `/api/config`, rechazo
  de chat sin sesión, Turnstile inválido, sitemap/robots/404).
- El HTML sirve `Francisco` y `González` dentro del `<h1>`, sin
  `NameTypewriter`; los 4 vídeos llevan `preload="none"`; `/docs` responde con
  `max-age=86400`.
- ETag de la landing: `6d6d788c3ef2cea3bda886e3e398536d`.

Tras el deploy, la traza de Experiencia baja de 37 a **7** frames >32 ms; solo
**1** cae durante el slide. Quedan **6** después, cuando se decodifica el vídeo
con la sección ya quieta (Portfolio 57 KB, Adopty 389 KB). Si se quiere cero,
la siguiente vía es no autoplay (poster hasta hover/click) o reencodear los mp4
grandes a menos bitrate.

## Tests

- `npm test`: **106/106**.
- `npm run check`: 0 errores, 0 avisos.
- `npm run build`: correcto; CSP con 6 hashes.
- `npm run smoke`: 7/7.
- `npm run test:e2e`: 19 passed, 5 skipped, **6 failed** (chat móvil/escritorio).
- `npm run test:csp`: 2/3.

Los 6 tests de chat y el de hidratación de la CSP fallan por una carrera de
hidratación del input del chat. Se reprodujo en `17a8b0e`, **antes** de este
trabajo: es deuda preexistente, no una regresión de rendimiento.

## Checklist de regresión

Antes de cerrar un cambio que toque la landing o los medios:

- [ ] `npm run perf`: mediana LCP < 2,5 s, score >= 90, TBT < 500 ms y CLS <= 0,1.
- [ ] `npm run perf:experience`: no más de 2 frames >32 ms durante el slide.
- [ ] Carga inicial con 0 peticiones `.mp4`.
- [ ] `npm run smoke` en 7/7 después del deploy.
- [ ] `npm test`, `npm run check` y `npm run build` en verde.

## Pendientes

- Tirón residual de 6 frames al decodificar el vídeo: decidir entre autoplay
  retrasado (actual), poster hasta hover/click, o reencode de `Adopty.mp4`
  (389 KB) y `CodeStart.mp4` (510 KB).
- Tests de chat y CSP preexistentes: arreglar la espera de hidratación del input.
- El carrusel de stack sigue montando 136 `<img>` (8 copias de 17) y su rAF lee
  `scrollWidth` por frame. No hay coste de carga medido, pero es deuda de código.

## Referencias

- Plan: `plan-docs/PLAN.md`, `DECISIONES.md`, `TAREAS.md`, `bitacora/2026-11-25.md`.
- Historial: `git log --oneline 6e3a4ec^..HEAD`.
- Auditoría de accesibilidad: `docs/accesibilidad.md`.
