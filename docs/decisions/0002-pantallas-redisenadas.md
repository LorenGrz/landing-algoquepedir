# 0002. Pantallas rediseñadas en lugar de capturas reales

## Status

Accepted

## Date

2026-12-22

## Context

Las demás landings del portfolio (por ejemplo `landing-booklibre` y `landing-prioria`) muestran solo capturas
reales de la app y prohíben los mocks de su UI. El front de [AlgoQuePedir](https://github.com/LorenGrz/AlgoQuePedir)
quedó desactualizado, y Loren pidió para esta landing un rediseño propio de las pantallas, sin una nota que
aclare que no son las del repo.

## Decision

La landing muestra pantallas rediseñadas, no capturas del front actual. Se arman en HTML/CSS en
`design/screens/` (5 de la app del cliente: `u1`-`u5`; 2 del panel del local: `c1`, `c2`; la imagen del hero:
`h-trio`) y `design/capture.sh` las pasa con Chrome headless a WebP en `public/screens/`, en tres anchos cada una.
La página las trata como capturas (`<img>` con `srcset`), igual que las otras landings.

Lo que muestran tiene que estar respaldado por el código del repo de la app: los 4 estados del pedido y sus
transiciones (`Pedido.kt`), los 4 medios de pago y el recargo del 5% fuera de efectivo, el envío del 10%
(`Delivery.kt`), los cupones, el precio del plato (ingredientes + valor base + comisión del local + regalías de
autor, con descuento el primer mes: `Plato.kt`), los criterios del usuario y su combinación (`Usuario.kt`), los
locales certificados (puntuación 4 o más) y la ventana de 7 días para calificar. Los nombres de locales y platos
salen de los loaders del backend, y las fotos de comida son las del repo de la app. No hay mapa, repartidor en
vivo, categorías de comida ni métricas de ventas, porque la app no los tiene.

## Alternatives considered

- **Capturas del front actual**: es la regla de las otras landings, pero Loren pidió mejorar las imágenes porque
  ese front quedó desactualizado.
- **Mocks en HTML vivo dentro de la landing**: más nítidos y livianos, pero rompen el patrón de imagen de las
  hermanas y Loren eligió prototipo HTML a PNG/WebP.
- **Una nota "pantallas del rediseño"**: Loren eligió no aclararlo en la página; queda registrado acá.

## Consequences

- Para cambiar una pantalla se edita su HTML en `design/screens/` y se corre `bash design/capture.sh <nombre>`
  (y `h-trio` después de `u1`-`u3`, porque la usa). Los WebP generados se commitean.
- Si el front de la app se actualiza al rediseño, conviene volver a capturas reales y retirar este ADR.
- Una sesión futura no debe "corregir" esta landing hacia capturas reales sin hablarlo con Loren.
