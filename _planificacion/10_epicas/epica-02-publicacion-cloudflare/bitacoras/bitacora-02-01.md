# Bitácora 02-01 · Despliegue en Cloudflare Workers con vistas previas

- **Fecha:** 2026-12-20
- **Agente:** Claude Code (Claude Opus 5.5)
- **Rama:** sin rama: el trabajo se entregó como archivo ZIP, a pedido del desarrollador. Rama sugerida: `iteracion/02-01-despliegue-workers`
- **Estado final:** En revisión (a la espera de la evidencia de Cloudflare)

## Resumen

Se instaló el adaptador de Cloudflare para Astro con todas las páginas prerenderizadas y las imágenes optimizadas en la compilación, y se creó `wrangler.jsonc` con el nombre `turismo-valdivia`. Fuera del dominio oficial, los archivos estáticos llevan `X-Robots-Tag: noindex` por una regla de `_headers` limitada a `workers.dev`, y lo que responda el Worker la recibe desde un middleware que decide por host. La página compilada es idéntica a la de antes del adaptador. Las tareas del panel quedaron con sus valores exactos en la iteración, y la evidencia de producción la entrega el desarrollador.

## Archivos creados o modificados

| Archivo | Cambio |
| :------ | :----- |
| `package.json` y `pnpm-lock.yaml` | `@astrojs/cloudflare` ^14.4.11; `wrangler` 4.173.1 queda en el archivo de bloqueo como dependencia par del adaptador, no en `package.json` |
| `pnpm-workspace.yaml` | `esbuild: false` y `workerd: false` en `allowBuilds` (scripts bloqueados de forma explícita) |
| `astro.config.mjs` | Adaptador con `imageService: 'compile'`, `output: 'static'`, `session: false` y `vite.build.cssTarget` |
| `wrangler.jsonc` | Nuevo: `name`, `compatibility_date` 2026-12-01 y `observability` |
| `public/_headers` | Nuevo: `X-Robots-Tag: noindex` para `https://:version.:subdomain.workers.dev/*` |
| `src/lib/indexacion.ts` | Nuevo: host oficial y la marca `noindex` para cualquier otro host |
| `src/middleware.ts` | Nuevo: aplica la marca a las respuestas del Worker (no a las prerenderizadas) |

## Verificación

- `pnpm build`: 1 página, sin errores; la salida pasa a `dist/client/` (sitio y `_headers`) y `dist/server/`. Sin rutas en el servidor, el plugin de Cloudflare genera un Worker solo de recursos estáticos (`dist/client/wrangler.json` sin `main`), que es lo esperado hasta 02-04.
- Advertencias nuevas en la compilación: «Unable to fetch the `Request.cf` object» (el entorno del agente no llega a `workers.cloudflare.com`; usa un valor de respaldo y no cambia el resultado).
- `pnpm astro check`: 24 archivos, 0 errores, 0 advertencias, 0 sugerencias.
- `pnpm install --frozen-lockfile` en un clon limpio (`git ls-files`): código 0, «Lockfile passes supply-chain policies».
- Comparación con la compilación de `HEAD` (sin adaptador): `index.html` de 46 581 bytes en ambas, con el mismo HTML salvo el nombre del CSS; mismas imágenes AVIF y WebP en `_astro/`.
- `pnpm preview --port 4331`: `/` responde 200 con el HTML; una imagen de `/_astro/` responde con `Cache-Control: public, max-age=31536000, immutable`; una ruta inexistente responde 404. Se detuvo con `pnpm astro preview stop`.
- Pruebas de `src/lib/indexacion.ts` con `node --test` (fuera del repositorio, como en 01-07): 3 de 3. Solo `turismovaldivia.cl` es indexable (también en mayúsculas o con punto final); `www.`, `workers.dev`, las vistas previas, `localhost` y `turismovaldivia.cl.evil.com` no; una respuesta con cabeceras inmutables se copia y recibe la marca.

## Criterios de aceptación

- [x] `pnpm build` y `pnpm astro check` sin errores con el adaptador instalado.
- [ ] `pnpm preview --port 4331` muestra la página igual que antes del adaptador (captura de Playwright en 360 px): el HTML servido es el mismo y el CSS conserva `light-dark()`; falta la captura, porque el entorno del agente no tiene navegador.
- [ ] La URL `workers.dev` de producción responde 200 (evidencia del desarrollador).
- [ ] La vista previa de una rama de prueba responde 200 con `X-Robots-Tag: noindex` (evidencia del desarrollador).
- [ ] El registro de la compilación muestra la instalación con el archivo de bloqueo congelado (evidencia del desarrollador).

## Diferencias entre lo planificado y lo encontrado

- **Versión del adaptador.** La última es `@astrojs/cloudflare` 15.0.0 (11 de diciembre de 2026), pero ya no lee `wrangler.jsonc`: exige `cloudflare.config.ts` y la nueva CLI `cf`. Como la iteración, `AGENTS.md` y RDA-003 están escritos sobre `wrangler.jsonc`, se usó la 14.4.11 (10 de diciembre de 2026, para Astro ^7.4). Pasar a la 15 queda como propuesta fuera de alcance, con su RDA.
- **`wrangler` en el árbol de dependencias.** La 14.4.11 declara `wrangler` como dependencia par y PNPM la instala desde el archivo de bloqueo. No se agregó a `package.json` y el agente no la usa; a cambio, `npx wrangler deploy` en Cloudflare usa una versión fijada en vez de descargar la última.
- **Scripts de instalación.** `workerd` y `esbuild` (que llega con `wrangler`) traen scripts que solo cambian su lanzador de JavaScript por el binario de la plataforma, que ya viene en su paquete opcional. Quedaron bloqueados de forma explícita (`false`) en vez de aprobados; la compilación y la vista previa funcionan sin ellos.
- **CSS.** El plugin de Cloudflare baja por defecto el CSS a `es2024`, y eso cambiaba `light-dark()` (base de los colores de `DESIGN.md`) por variables de respaldo y sumaba 1 KB. Se fijó `vite.build.cssTarget` en los navegadores que soportan `light-dark()` (Chrome y Edge 123, Firefox 120, Safari 17.5). El CSS queda en 37 638 bytes (antes 37 802), con las mismas reglas: solo cambian prefijos `-webkit-` de `mask` y `text-decoration`.
- **Sesiones.** El adaptador activa por defecto las sesiones de Astro con un espacio de KV que Cloudflare crea al desplegar. El sitio no las usa, así que se desactivaron (`session: false`).
- **`noindex` de los archivos estáticos.** La plataforma permite `_headers` con host, así que no hizo falta el respaldo con `<meta name="robots">`. La regla `https://:version.:subdomain.workers.dev/*` es la que documenta Cloudflare y cubre producción (`turismo-valdivia.<subdominio>.workers.dev`) y las vistas previas (`<prefijo>-turismo-valdivia.<subdominio>.workers.dev`). No se pudo probar en local: el servidor de vista previa rechaza (403) los hosts que no son locales.
- **Comando de `wrangler`.** Para confirmar que la instalación dejó el binario, el agente ejecutó una vez `wrangler --version` (4.173.1), sin conexión a Cloudflare. No se repitió.

## No se pudo verificar

- La captura de Playwright en 360 px: el entorno no tiene navegador.
- Todo lo que ocurre en Cloudflare: queda en la sección «Evidencia del desarrollador» de la iteración.

## Revisión manual del desarrollador

- Con Playwright MCP sobre `pnpm preview --port 4331`: la página de inicio en 360 px, claro y oscuro, igual que en 01-07.

## Decisiones tomadas

- Instalación en Cloudflare con `SKIP_DEPENDENCY_INSTALL=true` y `pnpm install --frozen-lockfile` en el comando de compilación, para que el registro muestre la instalación congelada (RDA-004). PNPM sale de `packageManager` y Node de `.nvmrc`.
- `observability.enabled` en `wrangler.jsonc`, para ver los errores del Worker en el panel desde 02-04. Los registros no incluirán datos personales (spec-formulario-contacto).
- `compatibility_date` 2026-12-01, la fecha que soporta el `workerd` local, para que la compilación y Cloudflare usen el mismo comportamiento.

## Pendientes y riesgos

- La imagen de compilación de Cloudflare trae Node 22 y 24 preinstalados; `.nvmrc` pide 26. Si la compilación no lo consigue, el registro lo dirá y se decide entre fijar 24 en `.nvmrc` o en `NODE_VERSION`.
- Si `SKIP_DEPENDENCY_INSTALL` dejara sin PNPM 12 a la compilación, el registro lo mostrará; la alternativa es quitar la variable y dejar la instalación automática.

## Revisión

- **Resultado frente al objetivo:** cumplido en el repositorio; el despliegue y la vista previa esperan la evidencia del desarrollador.
- **Qué aprendimos:** el plugin de Cloudflare cambia el objetivo del CSS sin avisar; conviene comparar la compilación antes y después de cada cambio de herramientas, no solo revisar que compile.
- **Qué cambia para lo que sigue:** la salida ahora vive en `dist/client/` (las búsquedas en `dist/` de las iteraciones siguientes van ahí). Nueva propuesta fuera de alcance: migrar a `@astrojs/cloudflare` 15.

## Commit sugerido

`Épica 2 - Iteración 02-01: agrega el adaptador de Cloudflare, wrangler.jsonc y noindex fuera del dominio oficial`
