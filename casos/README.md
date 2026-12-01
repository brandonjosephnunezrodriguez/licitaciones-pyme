# Expedientes ficticios

Los tres casos simulan compras de servicios de aseo. Sus códigos, entidades y condiciones son inventados. Cada pauta define respuestas, páginas de referencia y hallazgos críticos para la pyme.

| Caso | Prueba principal |
| --- | --- |
| [01 Simple](01-simple/bases.pdf) · [Pauta](01-simple/pauta.json) | Leer bases con texto seleccionable y extraer dos ítems económicos. |
| [02 Escaneado](02-escaneado/bases-escaneadas.pdf) · [Pauta](02-escaneado/pauta.json) | Recuperar un requisito de una página compuesta por una imagen. |
| [03 Bases](03-cambio-plazo/bases.pdf) · [Modificación](03-cambio-plazo/modificacion-01.pdf) · [Pauta](03-cambio-plazo/pauta.json) | Detectar el cierre vigente y reconocer el plazo reemplazado. |

## Validación

Una persona con experiencia en Mercado Público debe revisar la plausibilidad de los casos y cotejar cada respuesta con su página antes de aprobar esta primera etapa.

Para ejecutar la comprobación automática en local, usa Node.js y ejecuta `node scripts/verificar-casos.mjs` en la carpeta principal.
