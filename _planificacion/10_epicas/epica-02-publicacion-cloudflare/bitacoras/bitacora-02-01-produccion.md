# Bitácora 02-01 (producción) · Evidencia del despliegue en Cloudflare Workers

- **Fecha:** 2026-12-20
- **Agente:** Claude Code (Claude Opus 5.5)
- **Rama:** `main` (commit `f2689a9`) y `prueba/vista-previa`
- **Estado final:** En revisión

## Resumen

El desarrollador creó el Worker `turismo-valdivia` conectado a GitHub con los valores de la iteración, publicó `main` y la rama `prueba/vista-previa`, y entregó el registro de la compilación, capturas del panel y la salida de `curl -sI` de las dos direcciones. Con eso se cumplen los criterios de producción de 02-01; solo queda la captura de Playwright.

## Evidencia recibida

- **Panel:** Worker `turismo-valdivia` en Workers Builds, rama de producción `main`, `SKIP_DEPENDENCY_INSTALL=true`, compilación `pnpm install --frozen-lockfile && pnpm run build` (la primera pantalla de creación mostraba `pnpm run build`; el registro confirma que corrió el comando completo), despliegue `npx wrangler deploy`, vistas previas activas con `npx wrangler preview`.
- **Registro de la compilación de `main`:** «Installing nodejs 26.15.1», «SKIP_DEPENDENCY_INSTALL is present in environment», «Executing user build command: pnpm install --frozen-lockfile && pnpm run build», «Downloading the pnpm 12.29.0 binary», «Lockfile passes supply-chain policies», 361 paquetes, compilación de 1 página y despliegue con `wrangler` 4.173.1 usando `dist/client/wrangler.json`: 78 archivos subidos, URL `https://turismo-valdivia.felipe-cuevas.workers.dev`.
- **`curl -sI https://turismo-valdivia.felipe-cuevas.workers.dev/`** (21:53 UTC): `HTTP/1.1 200 OK`, `Content-Type: text/html`, `x-robots-tag: noindex`.
- **`curl -sI https://prueba-vista-previa-turismo-valdivia.felipe-cuevas.workers.dev/`** (21:53 UTC): `HTTP/1.1 200 OK`, `Content-Type: text/html`, `x-robots-tag: noindex`.

## Criterios de aceptación

- [x] `pnpm build` y `pnpm astro check` sin errores con el adaptador instalado (bitácora 02-01).
- [ ] `pnpm preview --port 4331` igual que antes del adaptador, con captura de Playwright en 360 px: el HTML es el mismo; falta la captura. En esa revisión, el desarrollador encontró en `workers.dev` el encabezado de la postal mal dimensionado, un error que venía de la Épica 01 y no del adaptador (ver [bitacora-01-06-correccion](../../epica-01-fundacion-astro/bitacoras/bitacora-01-06-correccion.md)).
- [x] La URL `workers.dev` de producción responde 200 con la página de inicio.
- [x] La vista previa de una rama de prueba responde 200 con `X-Robots-Tag: noindex`.
- [x] El registro de la compilación muestra la instalación con el archivo de bloqueo congelado.

## Diferencias entre lo planificado y lo encontrado

- La vista previa tiene la forma `<rama>-turismo-valdivia.<subdominio>.workers.dev`, que coincide con la regla de `_headers` (`https://:version.:subdomain.workers.dev/*`), como muestra el `curl`.
- `workers.dev` de producción también lleva `noindex`, como se buscaba: solo `turismovaldivia.cl` es indexable.
- El despliegue avisó que `workers_dev` y `preview_urls` se activaban por defecto; 02-02 los dejó explícitos en `wrangler.jsonc`.

## Revisión

- **Resultado frente al objetivo:** cumplido; cada push a `main` publica en producción y cada rama genera una vista previa que no se indexa.
- **Qué aprendimos:** la regla de host de `_headers` funciona en Workers igual que en Pages.
- **Qué cambia para lo que sigue:** nada.

## Commit sugerido

`Épica 2 - Iteración 02-01: registra la evidencia de producción del despliegue en Cloudflare`
