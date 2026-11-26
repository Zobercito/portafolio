# Plan — Portafolio: LCP móvil

> Método: Mom Test + Example Mapping, con diagnóstico medido · Fuente:
> Lighthouse 13.6.0 contra producción (3 ejecuciones, 2026-11-25) y código del
> repo.

## Propósito

Bajar el LCP móvil de 3,07 s a menos de 2,5 s sin cambiar el diseño ni el
contenido. El TBT y el score ya cumplen; se mantienen como guardarraíles.

## Diagnóstico de partida

Medición con Lighthouse 13.6.0, Chromium de Playwright, contra
`https://zobercito.dev/`, móvil (`--form-factor=mobile`,
`--throttling-method=simulate`), 3 ejecuciones:

| Run | Score | TBT | LCP | TTI |
| --- | --- | --- | --- | --- |
| 1 | 91 | 196 ms | 3,07 s | 3,6 s |
| 2 | 97 | 5 ms | 2,26 s | 2,8 s |
| 3 | 91 | 113 ms | 3,24 s | 3,3 s |
| **Mediana** | **91** | **113 ms** | **3,07 s** | **3,3 s** |

El ETag de producción (`e697c729…`) no cambió entre mediciones: la cifra de
5.240 ms de TBT que originó este plan fue un **outlier de una sola pasada**, no
una regresión del sitio. La medición buena es la de la tabla.

### El LCP es el nombre del Hero

El elemento LCP es el `<span>` del `NameTypewriter`
(`src/components/sections/Hero.astro:25-30`), una isla React con `client:idle`.
El desglose del LCP:

- TTFB: 363 ms.
- **Element render delay: 1.456 ms.**

En el HTML construido el `<h1>` está vacío: el nombre se renderiza cuando
hidrata React. Eso es lo que retrasa el LCP. No es el carrusel ni el canvas.

### Lo que sigue siendo cierto

- **438,6 KB de mp4** se descargan en la carga inicial: los 4 vídeos
  (`src/components/MiniVideo.tsx:45-47`).
- **262 KB de ahorro** estimado en imágenes; los certificados pesan 70/69 KB y
  se muestran a ~56 px.
- **El PDF no se descarga al cargar**; pesa 42.448 B y solo se pide al pulsar.
- El HTML son 17.342 B transferidos y el TTFB está por debajo de 400 ms.

### Revisión de la sesión «Análisis de rendimiento y PDFs en el repo»

La sesión existía en `ses_de9e2a6bcffeMMr4B4Si1yORkM` (agente `build`,
`copilot/auto`). No ejecutó Lighthouse y lo dijo explícitamente. Balance:

| Afirmación de la sesión | Veredicto | Evidencia |
| --- | --- | --- |
| El PDF pesa 42 KB, solo se pide al abrirlo y se queda en el repo | **Correcto** | 42.448 B; no aparece en la cascada inicial |
| Los 4 vídeos suman ~1,03 MB y `MiniVideo` usa `preload="auto"` | **Correcto** | 1.032.467 B en `public/img/projects/*.mp4` |
| «No son necesariamente descargas iniciales» | **Incorrecto** | Lighthouse registra 438,6 KB de mp4 en la carga |
| El HTML mide ~171 KB y ~20 KB comprimido | **Correcto** | 170.474 B; 17.342 B transferidos |
| HTML y PDF salen con `max-age=0, must-revalidate` | **Correcto** | Cabeceras de producción |
| Las imágenes de `public/` no pasan por la optimización de Astro | **Correcto** | 262 KB de ahorro estimado |
| «Sin una traza no puedo determinar canvas ni JS» | **Correcto entonces; superado** | El problema medido es el LCP del Hero |
| Probar `client:visible` para islas inferiores | **No se adopta** | Hidrataría durante el scroll (ADR-003) |
| `client:idle` en Experiencia es una buena decisión | **Matiz** | Correcto en Experiencia; en el Hero `client:idle` es la causa del LCP |
| `npm test` 106/106, `check` y `build` en verde | **Reportado** | Se re-verifica en TASK-009 |

Se conservan del plan anterior: PDF, vídeos, imágenes y caché. Se retiran:
carrusel y canvas, porque no hay problema medido (ADR-012).

## Requisitos

### REQ-001 · Interactividad móvil (retirado)

- **Estado:** retirado
- **Prioridad:** debe
- **Origen:** medición inicial de una sola pasada
- **Tipo:** no funcional
- **Métrica:** TBT mediana < 500 ms y score >= 90.
- **AC-001-a** — Dado el sitio en producción, cuando se mide con Lighthouse
  móvil 3 veces, entonces la mediana de TBT es < 500 ms.
- **AC-001-b** — En la misma medición, el score es >= 90 y el TTI < 3,5 s.
- **AC-001-c** — LCP <= 2,5 s y CLS <= 0,1: no empeoran respecto a la línea base.
- **Nota:** sustituido por REQ-008. La mediana real ya cumple TBT y score; lo que
  falla es el LCP.

### REQ-002 · Carrusel de stack sin trabajo redundante (retirado)

- **Estado:** retirado
- **Prioridad:** podría
- **Origen:** diagnóstico inicial (136 iconos y rAF)
- **Tipo:** funcional
- **AC-002-a** — Dado el HTML construido, cuando se cuentan las imágenes del
  carrusel, entonces hay como máximo 51 (3 copias de 17).
- **AC-002-b** — Cuando la sección no está en viewport, entonces no queda un
  `requestAnimationFrame` programado y no se lee `scrollWidth` en cada frame.
- **Nota:** se retira como objetivo de rendimiento; el TBT real es 113 ms. Queda
  como limpieza opcional futura (ADR-012).

### REQ-003 · Canvas y slide medidos antes de tocarlos (retirado)

- **Estado:** retirado
- **Prioridad:** podría
- **Origen:** aislamiento inicial de `BaseLayout`
- **Tipo:** no funcional
- **Métrica:** si se cambia, el TBT baja >= 25 % en un A/B.
- **AC-003-a** — Cuando se graba una traza en móvil, entonces queda identificado
  el self-time de `spaceCanvas` y `slideEngine`.
- **AC-003-b** — Si se cambia, el A/B baja el TBT >= 25 % y el CLS no empeora.
- **Nota:** retirado; el TBT ya está muy por debajo del objetivo (ADR-012).

### REQ-004 · Vídeos bajo demanda

- **Prioridad:** debe
- **Origen:** sesión previa + medición (438,6 KB en carga)
- **Tipo:** funcional
- **AC-004-a** — Dado el landing recién cargado, cuando no se ha hecho scroll,
  entonces hay 0 peticiones a `*.mp4`.
- **AC-004-b** — Cuando una tarjeta con vídeo entra en viewport, entonces el
  vídeo carga y se reproduce; antes se ve el poster y no hay descarga.

### REQ-005 · Imágenes al tamaño de visualización

- **Prioridad:** debe
- **Origen:** `image-delivery-insight` (262 KB de ahorro)
- **Tipo:** no funcional
- **Métrica:** ahorro estimado de `image-delivery-insight` < 50 KB.
- **AC-005-a** — Dado Lighthouse móvil, cuando se ejecuta
  `image-delivery-insight`, entonces el ahorro estimado es < 50 KB.
- **AC-005-b** — Las capturas e2e de móvil y escritorio no cambian, o el cambio
  se aprueba y se regeneran.

### REQ-006 · CV en el repo con caché correcta

- **Prioridad:** debe
- **Origen:** decisión del usuario + sesión previa
- **Tipo:** funcional
- **AC-006-a** — `/docs/CV_Francisco_Gonzalez.pdf` responde con
  `Cache-Control` de al menos 24 h, o con nombre versionado + `immutable`.
- **AC-006-b** — El enlace de descarga sigue bajando el mismo PDF y `npm test`
  pasa.

### REQ-007 · Sin regresión funcional

- **Prioridad:** debe
- **Origen:** AGENTS.md del proyecto
- **Tipo:** funcional
- **AC-007-a** — `npm test`, `npm run check`, `npm run build`, `npm run test:csp`
  y `npm run test:e2e` pasan.
- **AC-007-b** — El chat responde, el formulario valida y el CV descarga.

### REQ-008 · LCP del Hero

- **Prioridad:** debe
- **Origen:** medición 3× y traza del LCP (2026-11-25)
- **Tipo:** no funcional
- **Métrica:** LCP mediano < 2,5 s en Lighthouse móvil, 3 ejecuciones.
- **AC-008-a** — Dado el sitio, cuando se ejecuta `npm run perf`, entonces se
  guardan 3 informes y se registra la mediana de LCP, TBT y score.
- **AC-008-b** — Dado el HTML construido, cuando se inspecciona el `<h1>` del
  Hero, entonces contiene el nombre completo (`Francisco` y `González`) antes de
  hidratar; el LCP mediano es < 2,5 s.
- **AC-008-c** — En la misma medición, el score es >= 90, el TBT < 500 ms, el CLS
  <= 0,1 y las capturas e2e pasan (o el cambio se aprueba y se regeneran).

## Fuera del alcance

- Rediseño visual, cambio de tipografía, colores o concepto del canvas.
- Migrar de Astro o de Cloudflare Workers.
- El chat, Groq, Turnstile, SEO y accesibilidad no relacionada.
- Externalizar el PDF: se queda en el repo (ADR-001).
- `client:visible` en `ExperienceLayout` (ADR-003).
- Reescribir el carrusel o el canvas sin un problema medido (ADR-012).
- CSS render-blocking (13 KB), `legacy-javascript` (10 KB) y
  `unused-javascript` (25 KB): medidos, pero menores.

## Éxito

Una visita móvil pinta el nombre del Hero desde el HTML, alcanza LCP < 2,5 s y
score >= 90 sin hidratar una isla para el texto principal, y la carga inicial no
descarga ni un mp4. El PDF, el chat y el formulario siguen funcionando.
