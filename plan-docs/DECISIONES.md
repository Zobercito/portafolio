# Decisiones

### ADR-001 · El CV se queda en `public/docs/`

- **Contexto:** el CV es un único PDF de 42.448 B, enlazado con `download` desde
  la landing. No se solicita al cargar la página: solo al pulsar el enlace.
- **Alternativas:** R2/S3 + CDN (añade dependencia y no mejora el LCP); Git LFS
  (complica clone y deploy para 42 KB); repo (simple, mismo dominio, sin coste).
- **Decisión:** se queda en el repo.
- **Consecuencia:** +42 KB en el deploy. Se revisa si supera 1 MB o si pasan de
  5 documentos, y entonces se abre un ADR nuevo.

### ADR-002 · El criterio es TBT móvil, no el peso bruto

- **Contexto:** el sitio pesa 964 KB y el HTML son 17 KB comprimidos: nada
  dramático. Lo que falla es el hilo principal en móvil (TBT 5.240 ms) mientras
  escritorio da 94/100.
- **Alternativas:** optimizar bytes a ciegas (poco recorrido: 964 KB);
  perseguir LCP (ya está en 2,1 s); medir TBT/TTI.
- **Decisión:** aceptar por TBT < 500 ms, score >= 90 y TTI < 3,5 s, con 3
  ejecuciones y mediana. LCP y CLS son guardarraíles, no objetivos.
- **Consecuencia:** cada tarea incluye una medición; no se acepta una mejora sin
  número. Una sola pasada de Lighthouse no cuenta (RISK-003).

### ADR-003 · No usar `client:visible` en `ExperienceLayout`

- **Contexto:** la isla se hidrata con `client:idle` y ahí cae el long task de
  4.018 ms. Una propuesta de la sesión anterior era pasarla a `client:visible`.
- **Alternativas:** `client:visible` (hidrata justo cuando el usuario hace scroll
  hacia ella, durante la animación); `client:idle` (actual); reducir el coste de
  la isla.
- **Decisión:** mantener `client:idle` y abaratar el montaje (menos DOM, rAF
  acotado). No se cambia el momento de hidratación.
- **Consecuencia:** el problema se ataca en el carrusel (TASK-003/004), no
  moviendo la hidratación al peor momento posible.

### ADR-004 · El canvas no se toca sin una traza

- **Contexto:** bloquear `BaseLayout` (canvas + slide + formulario + vitals) baja
  el TBT de 5.240 a 20 ms, pero el bundle hace cuatro cosas. No está aislado
  cuánto cuesta el canvas.
- **Alternativas:** quitarlo (rompe la identidad visual); bajarlo a 20 fps y
  pausarlo fuera del Hero a ciegas; medir primero.
- **Decisión:** grabar una traza después de los arreglos de carrusel y medios;
  cambiar solo lo que demuestre coste, manteniendo la estética.
- **Consecuencia:** una pasada extra de medición (TASK-007) y un cambio
  condicional (TASK-008). Nunca se elimina el efecto.

### ADR-005 · Perfil ligero

- **Contexto:** un solo mantenedor, cambios de días, reversibles, sin datos
  personales ni dinero. El repo ya existe.
- **Alternativas:** estándar (10 documentos) o completo; coste de mantenerlos
  desproporcionado para una optimización acotada.
- **Decisión:** perfil ligero: `STATE.md`, `PLAN.md`, `DECISIONES.md`,
  `TAREAS.md` y `bitacora/`.
- **Consecuencia:** los AC son la prueba; no hay documento `TEST` separado. Si
  el alcance crece a producto, se sube de perfil y se añaden documentos.

### ADR-006 · Caché del PDF: 24 h o nombre versionado

- **Contexto:** hoy `/docs/*` responde `public, max-age=0, must-revalidate`.
  Cloudflare da `HIT`, pero cada visita revalida.
- **Alternativas:** `immutable` con nombre fijo (riesgo de servir un CV viejo);
  dejar `max-age=0` (no aprovecha la caché); 24 h con nombre fijo, o nombre
  versionado + `immutable`.
- **Decisión:** `Cache-Control: public, max-age=86400` para `/docs/*`; cuando el
  CV cambie de contenido, se renombra con año/mes y entonces se puede pasar a
  `immutable`.
- **Consecuencia:** se ahorra una revalidación en visitas repetidas sin riesgo de
  un CV obsoleto.

### ADR-007 · El carrusel no se migra en esta iteración

- **Contexto:** el carrusel es la mayor fuente de DOM (136 iconos) y tiene un rAF
  perpetuo. Pasarlo a Astro/vanilla eliminaría React de esa pieza, pero es un
  cambio grande y con riesgo de perder hover, flechas y bucle.
- **Alternativas:** migrarlo ahora (mucho alcance); dejar solo 3 copias y acotar
  el rAF (cambio pequeño y reversible).
- **Decisión:** primero TASK-003 y TASK-004. Si tras HITO-3 el TBT sigue por
  encima de 500 ms, se abre una segunda iteración con la migración.
- **Consecuencia:** se ataca la causa barata primero; la migración queda como
  plan B con datos.

### ADR-008 · Los 4 mp4 se mantienen

- **Contexto:** los vídeos son contenido de la galería de proyectos. Pesan
  1,03 MB en total y hoy se descargan al cargar.
- **Alternativas:** eliminarlos y dejar solo posters (pierde producto); cargarlos
  bajo demanda (mantiene el contenido y quita la descarga inicial).
- **Decisión:** se mantienen y se cargan solo al entrar en viewport, con poster
  visible antes.
- **Consecuencia:** la galería sigue igual para quien la mira; la carga inicial
  deja de pagar 438,6 KB.

### ADR-009 · El canvas se mantiene

- **Contexto:** el canvas es parte de la identidad visual. Bloquear `BaseLayout`
  mejora el TBT, pero ese bundle también contiene slide, formulario y vitals.
- **Alternativas:** eliminarlo (rompe la identidad); bajarlo a 20 fps por defecto
  (cambio visual no medido); mantenerlo y ajustar solo si la traza lo justifica.
- **Decisión:** se mantiene. TASK-007 mide; TASK-008 solo actúa con evidencia y
  sin cambiar la estética.
- **Consecuencia:** no se sacrifica la identidad por una hipótesis.

### ADR-010 · El objetivo pasa de TBT a LCP

- **Contexto:** la línea base de 5.240 ms venía de una sola ejecución. Con 3
  ejecuciones (mismo ETag) la mediana es TBT 113 ms y score 91; el LCP mediano
  es 3,07 s. El TBT y el score ya cumplen; el LCP no.
- **Alternativas:** mantener el plan de TBT (optimizaría algo que ya cumple);
  cambiar el objetivo a LCP; medir más antes de decidir.
- **Decisión:** el objetivo medible es LCP < 2,5 s; el TBT y el score quedan como
  guardarraíles. REQ-001 se retira y se sustituye por REQ-008.
- **Consecuencia:** las tareas de carrusel y canvas pierden su justificación
  (ADR-012); el trabajo se concentra en el Hero y en los bytes.

### ADR-011 · El nombre del Hero se sirve en el HTML

- **Contexto:** el LCP es el `<span>` vacío del `NameTypewriter` (isla React con
  `client:idle`). El HTML inicial no contiene el nombre; el element render delay
  es de 1.456 ms.
- **Alternativas:** `client:load` (adelanta la hidratación pero mete React en el
  camino crítico); typewriter con JS inmediato (sigue vacío hasta que corre);
  servir el nombre completo y animar sin hidratar.
- **Decisión:** el `<h1>` del Hero se renderiza en Astro con el nombre completo.
  El cursor y el fade se hacen con CSS; el typewriter y su animación de errata
  salen del elemento LCP. El estado «Disponible para trabajar» y la flecha se
  mantienen como HTML/CSS.
- **Consecuencia:** el LCP ocurre en el primer pintado. Se pierde el efecto de
  tecleo y la errata aleatoria; el estado final visual (nombre, cursor, badge y
  flecha) es el mismo, así que las capturas e2e deberían seguir pasando.

### ADR-012 · Carrusel y canvas dejan de ser objetivos

- **Contexto:** el plan anterior los atacaba por un TBT de 5.240 ms que no se
  reproduce. Con 113 ms de mediana, reescribir el carrusel o tocar el canvas es
  riesgo sin problema medido.
- **Alternativas:** ejecutarlos igualmente por higiene; retirarlos y dejar una
  nota; medirlos otra vez.
- **Decisión:** se retiran como objetivos. TASK-003/004/007/008 quedan `[~]` con
  la nota y no bloquean el cierre.
- **Consecuencia:** menos cambios y menos riesgo. La duplicación de 136 iconos
  queda como deuda de código, no como bug de rendimiento.
