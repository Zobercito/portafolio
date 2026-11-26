# STATE — Portafolio: rendimiento móvil

perfil: ligero
version: 0.2
fase: 9-tareas
estado: trabajando
actualizado: 2026-11-25
huella: ba2aa0276db754fc

## Reglas que no se rompen

- R1 — No cambia el diseño, el contenido ni la identidad visual (canvas, fondo,
  tipografía, colores).
- R2 — Toda optimización se valida con Lighthouse móvil (`--form-factor=mobile`,
  `--throttling-method=simulate`) contra la misma URL, 3 ejecuciones y mediana.
- R3 — El CV se queda en `public/docs/` mientras pese menos de 1 MB.
  Externalizarlo exige un ADR nuevo.
- R4 — No se añaden islas React nuevas. El carrusel de stack no debe seguir
  creciendo en DOM.
- R5 — El PDF, el chat y el formulario deben seguir funcionando. Ninguna mejora
  de rendimiento puede romper una función.

## Decisiones cerradas

| ID | Decisión | Documento |
| --- | --- | --- |
| ADR-001 | El CV se queda en el repo: 42 KB no justifican R2 ni Git LFS. | DECISIONES.md |
| ADR-002 | El criterio es TBT móvil + score + TTI, no el peso bruto. | DECISIONES.md |
| ADR-003 | No usar `client:visible` para `ExperienceLayout`. | DECISIONES.md |
| ADR-004 | El canvas no se toca sin una traza que demuestre su coste. | DECISIONES.md |
| ADR-005 | Perfil ligero: 4 documentos. | DECISIONES.md |
| ADR-006 | Cache de `/docs/*` de 24 h; nombre versionado si el CV cambia. | DECISIONES.md |
| ADR-007 | No migrar el carrusel a Astro/vanilla en esta iteración. | DECISIONES.md |
| ADR-008 | Los 4 mp4 se mantienen como contenido y se cargan bajo demanda. | DECISIONES.md |
| ADR-009 | El canvas se mantiene; solo se ajusta si la traza lo justifica. | DECISIONES.md |
| ADR-010 | El objetivo pasa de TBT a LCP: el TBT real ya cumple. | DECISIONES.md |
| ADR-011 | El nombre del Hero se sirve en el HTML; el typewriter React sale del LCP. | DECISIONES.md |
| ADR-012 | Se retiran carrusel y canvas como objetivos de rendimiento. | DECISIONES.md |

## Dudas

| ID | Pregunta | Estado |
| --- | --- | --- |
| Q-001 | ¿Se puede pasar el carrusel de stack a Astro/vanilla sin perder hover ni flechas? | cerrada: ADR-007 |
| Q-002 | ¿Los 4 mp4 son imprescindibles en la landing o bastan los posters? | cerrada: ADR-008 |
| Q-003 | ¿Se acepta bajar el canvas a 20 fps y pausarlo fuera del Hero si la traza lo justifica? | cerrada: ADR-009 |

## Supuestos

| ID | Supuesto | Severidad | Documento |
| --- | --- | --- | --- |
| SUP-001 | El público que importa es móvil: escritorio ya mide 94/100. | diferible | PLAN.md |
| SUP-002 | Los mp4 no son el LCP; el LCP es texto/fuente del Hero. | diferible | PLAN.md |

## Riesgos

| ID | Riesgo | Impacto | Documento |
| --- | --- | --- | --- |
| RISK-001 | Cambiar el canvas altera la estética del sitio. | medio | DECISIONES.md |
| RISK-002 | `client:visible` hidrata durante el scroll y empeora el jank. | alto | DECISIONES.md |
| RISK-003 | Lighthouse varía entre ejecuciones; una sola pasada no vale como prueba. | medio | PLAN.md |
| RISK-004 | Servir el nombre del Hero sin animación cambia la identidad visual. | medio | DECISIONES.md |

## Siguiente paso

Ejecutar TASK-001 (arnés ya validado), TASK-002, TASK-005, TASK-006 y TASK-010
(Hero); medir y cerrar con TASK-009. Carrusel y canvas están retirados.
