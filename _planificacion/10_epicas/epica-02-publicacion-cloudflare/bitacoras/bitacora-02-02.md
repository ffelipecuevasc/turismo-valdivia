# Bitácora 02-02 · Dominio oficial y redirección de `www`

- **Fecha:** 2026-12-20
- **Agente:** Claude Code (Claude Opus 5.5)
- **Rama:** sin rama: el trabajo se entregó como archivo ZIP, a pedido del desarrollador. Rama sugerida: `iteracion/02-02-dominio-y-www`
- **Estado final:** En revisión (a la espera de la zona activa y la evidencia de `curl`)

## Resumen

El dominio oficial quedó declarado en `wrangler.jsonc` como dominio personalizado del Worker, de modo que cada despliegue lo mantiene conectado. Se comprobó que el sitio no tiene enlaces absolutos a `www.turismovaldivia.cl` ni a `workers.dev`, y que la marca `noindex` deja indexable solo `turismovaldivia.cl`. La lista de pasos del panel y de NIC Chile quedó con valores exactos en la iteración; las respuestas reales del dominio son evidencia del desarrollador.

## Archivos creados o modificados

| Archivo | Cambio |
| :------ | :----- |
| `wrangler.jsonc` | `routes` con `turismovaldivia.cl` como `custom_domain`; `workers_dev` y `preview_urls` explícitos en `true` |
| `iteracion-02-02-dominio-y-www.md` | Tareas del desarrollador con valores exactos y sección de evidencia |

## Verificación

- `git grep -n -e "www.turismovaldivia.cl" -e "workers.dev" -- src public astro.config.mjs wrangler.jsonc`: en `src/` y `public/` solo aparecen en la lógica de `noindex` (comentario de `src/lib/indexacion.ts` y regla de `public/_headers`); en `wrangler.jsonc`, en los comentarios y en la clave `workers_dev`.
- En `dist/client/`, `workers.dev` aparece solo en `_headers`; las únicas URL absolutas de `index.html` son `https://turismovaldivia.cl/` (canonical) y `https://felipecuevas.dev` (crédito del pie).
- `dist/client/wrangler.json` (la configuración que despliega `wrangler`) lleva `routes: [{ pattern: "turismovaldivia.cl", custom_domain: true }]`, `workers_dev: true` y `preview_urls: true`.
- Lógica de `noindex`: `esHostIndexable` acepta solo `turismovaldivia.cl` (también en mayúsculas o con punto final) y rechaza `www.`, subdominios, `workers.dev` y hosts que solo lo contienen (pruebas de 02-01, 3 de 3). La regla de `_headers` exige `.workers.dev`, así que no alcanza al dominio oficial.
- `pnpm build` y `pnpm astro check`: sin errores (24 archivos, 0 errores, 0 advertencias, 0 sugerencias).

## Criterios de aceptación

- [ ] `https://turismovaldivia.cl/` responde 200, sin `X-Robots-Tag: noindex` (evidencia del desarrollador).
- [ ] `http://turismovaldivia.cl/` redirige a `https://turismovaldivia.cl/` (evidencia del desarrollador).
- [ ] `https://www.turismovaldivia.cl/turismo/?x=1` responde 301 con `Location: https://turismovaldivia.cl/turismo/?x=1` (evidencia del desarrollador).
- [ ] `http://www.turismovaldivia.cl/` termina en `https://turismovaldivia.cl/` en una o dos redirecciones (evidencia del desarrollador).
- [x] `git grep` no encuentra `www.turismovaldivia.cl` ni `workers.dev` en `src/` salvo en la lógica de `noindex`.

## Diferencias entre lo planificado y lo encontrado

- **Dominio personalizado en el código.** La iteración preveía agregarlo en el panel. Se declaró en `wrangler.jsonc`, que es lo que Cloudflare documenta para Wrangler: así un despliegue desde GitHub no puede dejarlo fuera, y la configuración queda versionada. A cambio, el commit de esta iteración tiene que esperar a que la zona esté activa: con la zona pendiente, el despliegue fallaría al no poder crear el dominio.
- **Avisos del despliegue de 02-01.** El registro de producción avisó que `workers_dev` y `preview_urls` se activaban «por defecto». Ahora están explícitos, para que un despliegue no los apague (Cloudflare tiene un caso abierto en que `wrangler deploy` desactiva las URL de vista previa que no están en la configuración).
- **Registros previos del dominio.** El PDF de NIC Chile que entregó el desarrollador muestra **Servidores DNS** marcado y los campos de servidor vacíos: el dominio no resuelve hoy, así que no hay correo que se corte al cambiar los servidores de nombres (riesgo de la iteración descartado).
- **Registro de `www`.** Se usa `AAAA` hacia `100::` con proxy, el valor que documenta Cloudflare para un host que solo redirige.

## No se pudo verificar

- Todo lo que depende de que el dominio apunte a Cloudflare: queda en la sección «Evidencia del desarrollador» de la iteración.

## Decisiones tomadas

- `workers.dev` de producción sigue activo después de conectar el dominio, con `noindex`: sirve para comparar y no compite en los buscadores.
- La redirección de `www` usa una sola regla de la zona (301, ruta y parámetros conservados), sin un segundo Worker, como pide el plan técnico.

## Pendientes y riesgos

- El desarrollador conectó `turismovaldivia.cl` al Worker desde el panel antes de este commit. El despliegue con `routes` debería reconocer el dominio como ya conectado al mismo Worker; si el registro de la compilación muestra un error de dominio, se quita desde el panel y se deja que lo cree el despliegue.

- La propagación de los servidores de nombres puede tardar horas; mientras tanto la iteración sigue En revisión.
- Si una compilación de vista previa (`npx wrangler preview`) fallara por el dominio declarado en `routes`, el registro lo dirá y se ajusta la configuración de las vistas previas.

## Revisión

- **Resultado frente al objetivo:** cumplido en el repositorio; las respuestas del dominio esperan la evidencia del desarrollador.
- **Qué aprendimos:** lo que se configura en el panel y no en `wrangler.jsonc` puede volver a su valor por defecto en el siguiente despliegue; conviene declarar en el código todo lo que el despliegue controla.
- **Qué cambia para lo que sigue:** 02-03 parte con la zona sin registros de correo, así que Email Routing no debería encontrar conflictos.

## Commit sugerido

`Épica 2 - Iteración 02-02: declara turismovaldivia.cl como dominio del Worker y deja explícitos workers.dev y las vistas previas`
