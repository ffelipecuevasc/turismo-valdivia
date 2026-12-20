# Bitácora 02-02 (producción) · Evidencia del dominio oficial y la redirección de `www`

- **Fecha:** 2026-12-20
- **Agente:** Claude Code (Claude Opus 5.5)
- **Rama:** `main` (commit `a5e53a4`)
- **Estado final:** En revisión

## Resumen

El desarrollador agregó la zona `turismovaldivia.cl` en Cloudflare (plan Free), cambió en NIC Chile los servidores de nombres por los de Cloudflare, conectó el dominio al Worker, creó el registro de `www`, la regla de redirección y activó «Always Use HTTPS». Publicó el commit de 02-02 sin errores. Los cuatro `curl` cumplen todos los criterios de la iteración.

## Evidencia recibida

- **Zona:** «0 DNS records in this zone» al agregarla (captura); servidores de nombres `rihana.ns.cloudflare.com` y `huxley.ns.cloudflare.com` en NIC Chile (captura); zona **Active** (según el desarrollador).
- **DNS (captura):** `www` `AAAA` `100::` con proxy, y `turismovaldivia.cl` de tipo **Worker** hacia `turismo-valdivia` con proxy.
- **Regla de redirección (captura):** «Redirect from WWW to root [Template]», Wildcard pattern `http*://www.turismovaldivia.cl/*`, destino `https://turismovaldivia.cl/${2}`, 301, «Preserve query string» activo, en primer lugar.
- **Always Use HTTPS:** activo (captura).
- **`curl -sI https://turismovaldivia.cl/`** (22:21 UTC): `HTTP/1.1 200 OK`, `Content-Type: text/html`, **sin** `x-robots-tag`.
- **`curl -sI http://turismovaldivia.cl/`**: `HTTP/1.1 301 Moved Permanently`, `Location: https://turismovaldivia.cl/`.
- **`curl -sI "https://www.turismovaldivia.cl/turismo/?x=1"`**: `HTTP/1.1 301 Moved Permanently`, `Location: https://turismovaldivia.cl/turismo/?x=1`.
- **`curl -sIL http://www.turismovaldivia.cl/`**: un 301 con `Location: https://turismovaldivia.cl/` y luego `HTTP/1.1 200 OK`.

## Criterios de aceptación

- [x] `https://turismovaldivia.cl/` responde 200, sin `X-Robots-Tag: noindex`.
- [x] `http://turismovaldivia.cl/` redirige a `https://turismovaldivia.cl/` (301).
- [x] `https://www.turismovaldivia.cl/turismo/?x=1` responde 301 con `Location: https://turismovaldivia.cl/turismo/?x=1`.
- [x] `http://www.turismovaldivia.cl/` termina en `https://turismovaldivia.cl/` en una redirección.
- [x] `git grep` no encuentra `www.turismovaldivia.cl` ni `workers.dev` en `src/` salvo en la lógica de `noindex` (bitácora 02-02).

## Diferencias entre lo planificado y lo encontrado

- El desarrollador conectó el dominio desde el panel antes de publicar `routes` en `wrangler.jsonc`; el despliegue posterior lo reconoció sin errores, así que el dominio queda en los dos lugares sin conflicto.
- Con el patrón `http*://www.turismovaldivia.cl/*`, la regla atiende también `http`, y `http://www…` llega al dominio oficial en una sola redirección (el criterio admitía dos).
- La zona no tiene correo: Cloudflare recomienda agregar MX, SPF, DKIM y DMARC, que es justo 02-03.

## Revisión

- **Resultado frente al objetivo:** cumplido; el sitio responde en `https://turismovaldivia.cl` y `www` redirige con 301 a la misma ruta.
- **Qué aprendimos:** la plantilla de Cloudflare apunta a cualquier `www.*` y solo a `https`; acotarla al host y a los dos esquemas evita una redirección extra.
- **Qué cambia para lo que sigue:** 02-03 parte con la zona activa y sin registros de correo.

## Commit sugerido

`Épica 2 - Iteración 02-02: registra la evidencia de producción del dominio oficial y la redirección de www`
