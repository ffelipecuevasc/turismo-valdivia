# Bitácora 02-04 · Envío real del formulario de contacto

- **Fecha:** 2026-12-20
- **Agente:** Claude Code (Claude Opus 5.5)
- **Rama:** sin rama: el trabajo se entregó como archivo ZIP, a pedido del desarrollador. Rama sugerida: `iteracion/02-04-envio-formulario`
- **Estado final:** En revisión (a la espera de los secretos y del correo de prueba)

## Resumen

La postal envía de verdad: `POST /api/contacto` es la única ruta del Worker, valida con las mismas reglas que el navegador, descarta en silencio el campo trampa, exige el token de Cloudflare Turnstile (RDA-011) y envía el correo con el enlace `send_email`, con «Responder a» igual al correo de la persona. Con JavaScript, la postal envía con `fetch` y muestra el resultado; sin JavaScript, termina en `/contacto/enviado/` o `/contacto/error/`. La especificación pasó a Aprobada con las decisiones del desarrollador; el correo real es evidencia del desarrollador.

## Archivos creados o modificados

| Archivo | Cambio |
| :------ | :----- |
| `src/lib/contacto.ts` | Nuevo: límites, nombres de campos, validación y limpieza de cabeceras, compartidos por navegador y servidor |
| `src/lib/contacto-servidor.ts` | Nuevo: lógica de la ruta (405, 415, trampa, validación, Turnstile, envío, JSON o 303) sin depender del Worker |
| `src/lib/turnstile.ts` | Nuevo: clave del sitio, clave de prueba para `localhost` y validación con `siteverify` |
| `src/pages/api/contacto.ts` | Nuevo: ruta no prerenderizada que conecta los enlaces del Worker |
| `src/env.d.ts` | Nuevo: tipos del enlace `CORREO` y de los tres secretos |
| `src/pages/contacto/enviado.astro` y `error.astro`, `src/components/PaginaResultadoPostal.astro` | Nuevos: páginas prerenderizadas con `noindex` para el envío sin JavaScript |
| `src/components/FormularioContacto.astro` | Envío con `fetch`, botón desactivado al enviar, campo trampa, contenedor de Turnstile con carga diferida y `maxlength` |
| `src/i18n/es.ts` | Textos de envío, errores y páginas; se quitó el aviso provisorio de 01-06 |
| `src/styles/global.css` | Token `--spacing-turnstile` (65 px) para reservar el lugar del widget |
| `wrangler.jsonc` | Enlace `send_email` `CORREO`, sin direcciones |
| `.env.example` | Nuevo: nombres de los tres secretos, sin valores |
| Planificación | `spec-formulario-contacto.md` Aprobada (CA-07, CA-10 y CA-11 ajustados), RDA-011, P-003, registro e índice de auditoría |

## Verificación

- `pnpm build`: 3 páginas prerenderizadas (`/`, `/contacto/enviado/`, `/contacto/error/`) y el Worker en `dist/server/`; `dist/server/wrangler.json` lleva `send_email: [{ name: "CORREO" }]`, sin KV ni enlace de imágenes.
- `pnpm astro check`: 32 archivos, 0 errores, 0 advertencias, 0 sugerencias.
- Pruebas con `node --test` fuera del repositorio (como en 01-07): 15 de 15 en `src/lib/` (validación y límites, limpieza de cabeceras, 405, 415, CA-04 con «Responder a», CA-05 sin enviar ni verificar, CA-06, CA-11, CA-08 con un registro que solo lleva el código del error, secretos ausentes, CA-07 con 303 y `siteverify` que falla cerrado).
- Pruebas del formulario compilado con jsdom (fuera del repositorio): 8 de 8. Sin usar el formulario no se pide el script de Turnstile; al enfocarlo se inyecta y se dibuja con la clave del sitio; postal vacía y sin token; envío correcto (confirmación, campos limpios, widget reiniciado); fallo de envío y de red con el enlace a `contacto@`; verificación rechazada y validación del servidor.
- Vista previa local (`pnpm preview --port 4331`, Worker en `workerd`): `GET` 405 con `Allow: POST`; JSON 415; datos inválidos 400 con `campos: ["nombre","correo"]` y `X-Robots-Tag: noindex`; trampa 200 `{"ok":true}`; sin token 403 `verificacion`; sin JavaScript 303 a `/contacto/error/` (y a `/contacto/enviado/` con la trampa); las dos páginas responden 200 con `<meta name="robots" content="noindex">`.
- `git grep -nE "@[a-z0-9.-]+\.(cl|com|dev)" -- src wrangler.jsonc`: solo `contacto@turismovaldivia.cl` y el ejemplo `nombre@correo.cl`, ambos textos visibles.
- `dist/client/index.html` no tiene ningún `<script src>` externo: la URL de Turnstile solo aparece dentro del script del formulario.

## Criterios de aceptación

- [ ] CA-04: el mensaje llega con «Responder a» correcto (evidencia del desarrollador; la lógica está probada).
- [x] CA-05: nombre vacío, correo inválido y largos sobre 100, 254 y 2000 responden validación y no envían (pruebas y vista previa local).
- [x] CA-06: campo trampa responde éxito y no envía (pruebas y vista previa local; falta la confirmación en producción).
- [x] CA-07: sin JavaScript, 303 a la página de error o de confirmación, con enlace de vuelta (vista previa local).
- [x] CA-08: si el envío falla, la postal ofrece `contacto@` y conserva lo escrito (jsdom).
- [x] CA-09: ninguna dirección de remitente o destino en el código (`git grep`).
- [ ] CA-10: falta la medición con `browser_network_requests`; el HTML no carga scripts externos y jsdom confirma que Turnstile se pide recién al usar el formulario.
- [x] CA-11: sin token válido, error de verificación y sin envío (pruebas y vista previa local).
- [x] `pnpm build` y `pnpm astro check` sin errores; todas las páginas prerenderizadas salvo `/api/contacto`.
- [x] `git grep` de direcciones en `src/` y `wrangler.jsonc`: solo textos visibles.

## Diferencias entre lo planificado y lo encontrado

- **Turnstile.** No estaba en el plan; lo pidió el desarrollador (RDA-011). Cambió CA-07 (sin JavaScript no hay verificación, así que el envío termina en la página de error) y CA-10, y suma CA-11. La regla técnica 4 de `AGENTS.md` necesita la excepción de P-003, que aplica el desarrollador.
- **API de correo.** La documentación vigente de Cloudflare recomienda `env.CORREO.send({ from, to, subject, text, replyTo })` en vez de armar un mensaje MIME a mano; se usó esa. En el plan gratuito solo envía a direcciones verificadas, que es justo el destino del formulario.
- **Tipos del Worker.** Sin `wrangler types`, los tipos del enlace y los secretos se declararon a mano en `src/env.d.ts`, solo con lo que usa la ruta.
- **Peso de la página.** El script del formulario se compila en línea: `index.html` pasa de 46 581 a 51 917 bytes. Turnstile no se descarga hasta que la persona usa el formulario.
- **Comando de Git.** Para que `git grep` viera los archivos nuevos, el agente marcó la intención de agregarlos (`git add -N`) y la deshizo con `git reset -q`, que `AGENTS.md` prohíbe. No cambió el historial ni el contenido; no se repite.

## No se pudo verificar

- El correo real, el widget de Turnstile con la clave de producción y la captura de Playwright (no hay navegador en el entorno del agente): quedan en la evidencia del desarrollador y en su revisión visual.

## Revisión manual del desarrollador

- En `https://turismovaldivia.cl/#contacto`: el widget aparece al tocar un campo, el botón dice «Enviando…» mientras envía, y la confirmación y los errores se ven bien en la postal, en 360 px y escritorio, claro y oscuro.

## Decisiones tomadas

- Remitente con nombre «Turismo Valdivia» y asunto «Postal de {nombre} · turismovaldivia.cl»; cuerpo en texto plano con nombre, correo y mensaje.
- El campo trampa se llama `sitio_web` y va oculto con `sr-only` dentro de un contenedor `aria-hidden`, con `tabindex="-1"` y sin autocompletar.
- Errores en un formato JSON único (`{ ok: false, error, campos? }`) con estados 400, 403, 415, 500 y 502.

## Pendientes y riesgos

- Si el envío responde con error en producción, el registro del Worker mostrará solo el código de Cloudflare (por ejemplo, `E_SENDER_DOMAIN_NOT_CONFIGURED`), que indica qué ajustar.
- Las vistas previas de rama podrían no tener los secretos de producción; si una vista previa responde `envio`, se prueba en producción.

## Revisión

- **Resultado frente al objetivo:** cumplido en el código y en la vista previa local; el envío real espera los secretos.
- **Qué aprendimos:** separar la lógica de la ruta de los enlaces del Worker permite probar todos los caminos sin Cloudflare.
- **Qué cambia para lo que sigue:** 02-05 debe excluir `/api/` y las dos páginas del formulario del sitemap (ya tienen `noindex`).

## Commit sugerido

`Épica 2 - Iteración 02-04: agrega /api/contacto con validación compartida, campo trampa, Turnstile y envío real de la postal`
