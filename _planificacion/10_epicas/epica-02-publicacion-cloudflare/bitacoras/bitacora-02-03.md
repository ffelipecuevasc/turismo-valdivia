# Bitácora 02-03 · Correo `contacto@` con Email Routing

- **Fecha:** 2026-12-21
- **Agente:** Claude Code (Claude Opus 5.5)
- **Rama:** sin rama: la configuración vive en Cloudflare y esta bitácora va en la entrega ZIP siguiente. Rama sugerida: `iteracion/02-03-correo-email-routing`
- **Estado final:** En revisión

## Resumen

`contacto@turismovaldivia.cl` recibe correo con Cloudflare Email Routing y lo reenvía a la bandeja verificada del desarrollador. La zona tiene los registros de recepción, SPF, DKIM y un DMARC en modo de monitoreo. No hay catch-all: cualquier otra dirección del dominio se rechaza. Esta iteración no cambia código.

## Configuración en Cloudflare

| Elemento | Valor |
| :------- | :---- |
| MX | `route1`, `route2` y `route3.mx.cloudflare.net` (prioridades 5, 67 y 77) |
| SPF | `v=spf1 include:_spf.mx.cloudflare.net ~all` |
| DKIM | `cf2024-1._domainkey` |
| DMARC | `_dmarc` con `v=DMARC1; p=none; adkim=r; aspf=r` |
| Regla de reenvío | `contacto@turismovaldivia.cl` → «Send to an email» a la dirección de destino verificada, **Active** |
| Catch-all | «Drop», **Disabled** (decisión del desarrollador del 2026-12-20) |

La dirección de destino no se escribe en el repositorio.

## Verificación

- Capturas de **DNS › Records** y **Settings** de Email Routing (2026-12-20 22:37 UTC): registros MX, SPF, DKIM y DMARC, y la dirección de destino verificada.
- Captura de **Routing rules** (2026-12-21): la regla de `contacto@` activa y el catch-all desactivado.
- El desarrollador confirma que un correo de prueba a `contacto@` llegó a su bandeja.
- La dirección remitente del formulario (`postal@`, iteración 02-04) envía con `send_email` y no necesita regla de reenvío.

## Criterios de aceptación

- [x] Tres MX de Email Routing y SPF que incluye a Cloudflare.
- [x] Registro `_dmarc`.
- [x] Un correo externo a `contacto@` llega a la bandeja de destino (confirmación del desarrollador).
- [x] Esta bitácora documenta la regla sin escribir la dirección personal.

## Diferencias entre lo planificado y lo encontrado

- El paso 3 nombraba **Routing Rules › Create routing rule** dentro de la zona. En el panel de diciembre de 2026 la pestaña está en **Email Routing › turismovaldivia.cl › Routing rules**, con el botón **Create routing rule** arriba a la derecha; en un primer momento el desarrollador buscó la opción en las «Rules» de la zona, que son otra cosa.

## Revisión

- **Resultado frente al objetivo:** cumplido.
- **Qué aprendimos:** Cloudflare separa «Email Routing» (recibir y reenviar) del envío de Email Service; los pasos deben nombrar la pestaña exacta.
- **Qué cambia para lo que sigue:** pasar DMARC a `p=quarantine` después de unas cuatro semanas sin fallos de alineación (ver la iteración).

## Commit sugerido

`Épica 2 - Iteración 02-03: documenta la regla de reenvío de contacto@ y la configuración de Email Routing`
