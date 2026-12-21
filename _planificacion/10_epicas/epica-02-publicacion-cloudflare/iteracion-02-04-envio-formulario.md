# Iteración 02-04 · Envío real del formulario de contacto

- **Épica:** 02 · Publicación en Cloudflare
- **Estado:** En revisión
- **Rama sugerida:** iteracion/02-04-envio-formulario
- **Depende de:** 02-03
- **Especificación:** spec-formulario-contacto.md (CA-04 a CA-10)
- **Reglas de negocio:** —
- **RDA relacionadas:** RDA-007, RDA-011
- **Hallazgos que cierra:** AUD-01-008

## Objetivo

Que la postal de contacto envíe el mensaje a la bandeja del desarrollador a través de `/api/contacto`, con validación en el servidor, campo trampa y respuesta clara con y sin JavaScript.

## Punto de partida

- `FormularioContacto.astro` (01-06) ya valida en el navegador y apunta a `action="/api/contacto"`, pero la ruta no existe.
- Email Routing está activo y la dirección de destino verificada (02-03).

## Alcance y entregables

- `src/pages/api/contacto.ts`: única ruta no prerenderizada, que valida, descarta los envíos con trampa y envía el correo con el enlace `send_email`.
- Enlace de correo en `wrangler.jsonc` **sin direcciones escritas**; remitente y destino como secretos del Worker.
- `src/pages/contacto/enviado.astro` y `src/pages/contacto/error.astro` para el envío sin JavaScript (prerenderizadas, con `noindex`).
- Mejora progresiva en `FormularioContacto.astro`: con JavaScript, envía con `fetch`, desactiva el botón mientras envía y muestra el resultado en la postal.
- `.env.example` con los nombres de las variables, sin valores.

## Plan técnico

- La ruta responde a `POST` y devuelve 405 en otros métodos. Si la petición viene de `fetch` (cabecera `Accept: application/json`), responde JSON; si no, redirige con 303 a la página de confirmación o de error.
- El correo se arma como texto plano, con «Responder a» igual al correo de la persona. Los valores se limpian de saltos de línea antes de ir a las cabeceras, para que nadie pueda inyectar destinatarios.
- Los registros de error del Worker no incluyen nombre, correo ni mensaje.
- Estándares: validación escrita a mano y compartida entre navegador y servidor en un módulo de `src/lib/`; errores con un formato único; sin secretos en el código.

## Tareas

1. Proponer la rama y esperar la aprobación, y confirmar que `spec-formulario-contacto.md` está `Aprobada` con los límites de largo y la decisión sobre spam.
2. Crear `src/lib/contacto.ts` con la validación de la especificación, usada por el formulario y por la ruta.
3. Crear `src/pages/api/contacto.ts` con la validación, el campo trampa y el envío.
4. Agregar el enlace de correo a `wrangler.jsonc` sin direcciones (consulta previa) y los nombres de los secretos a `.env.example`.
5. Crear las páginas de confirmación y de error, con textos del diccionario.
6. Agregar el envío con `fetch` y los estados de envío en `FormularioContacto.astro`.
7. Probar en la vista previa local los caminos de validación, trampa y método no permitido; documentar en la bitácora qué se pudo probar localmente y qué queda para la vista previa de la rama.
8. Escribir la bitácora, actualizar el registro y pasar la especificación a `Vigente` si se cumplen todos sus criterios.

## Decisiones del desarrollador

- 2026-12-20: aprueba los límites de 100, 254 y 2000 caracteres y no quiere catch-all en `contacto@`.
- 2026-12-20: pide Cloudflare Turnstile además del campo trampa y acepta que se cargue al usar el formulario, que sin JavaScript el envío termine en la página de error y que la clave pública viva en el código (RDA-011, P-003).

## Tareas del desarrollador

Valores exactos (completados por el agente). Ningún valor secreto se comparte en el chat ni se escribe en el repositorio.

1. Aplicar en `AGENTS.md` la propuesta P-003 (archivo completo entregado aparte) antes o junto con el commit de esta iteración.
2. En **Workers & Pages › turismo-valdivia › Settings**, en la sección **Variables and secrets** del Worker (la primera del índice de la derecha, **no** la que está dentro de **Builds**, que solo existe durante la compilación), presionar **Add** y crear tres variables de tipo **Secret** (no «Text», para que un despliegue no las borre):
   - `CORREO_REMITENTE`: una dirección del dominio que el sitio usará como remitente (sugerencia: `postal@turismovaldivia.cl`; no necesita regla de reenvío).
   - `CORREO_DESTINO`: la dirección de destino verificada en Email Routing.
   - `TURNSTILE_SECRETO`: la **Secret key** del widget «Formulario de contacto - turismo-valdivia».
3. Hacer commit y push de esta iteración a `main` y, en `https://turismovaldivia.cl/#contacto`, enviar una postal válida con datos de prueba. Entregar el correo recibido con sus cabeceras «De», «Para» y «Responder a» (la dirección personal puede ir tachada).
4. Comprobar el campo trampa: ejecutar `curl -s -H "Accept: application/json" --data "nombre=Prueba&correo=prueba@ejemplo.cl&sitio_web=spam" https://turismovaldivia.cl/api/contacto`, que debe responder `{"ok":true}`, y confirmar que no llegó ningún correo.
5. Comprobar la verificación: el mismo `curl` sin `sitio_web` (`--data "nombre=Prueba&correo=prueba@ejemplo.cl"`) debe responder `{"ok":false,"error":"verificacion"}`.

## Criterios de aceptación

- [ ] CA-04 a CA-10 de `spec-formulario-contacto.md`.
- [ ] `pnpm build` y `pnpm astro check` sin errores; todas las páginas siguen prerenderizadas salvo `/api/contacto`.
- [ ] `git grep -E "@[a-z0-9.-]+\.(cl|com|dev)"` no encuentra direcciones de correo en `src/` ni en `wrangler.jsonc`, salvo `contacto@turismovaldivia.cl` en los textos visibles.

## Riesgos

- El envío de correo no siempre se puede simular en local: lo que no se pruebe aquí se prueba en la vista previa de la rama, como evidencia del desarrollador.
- Si los secretos no persisten entre despliegues desde GitHub, el formulario fallará tras cada push: el desarrollador confirma que están creados como secretos y no como variables de texto que el despliegue sobrescribe.

## Fuera de alcance

- Captcha o desafíos de terceros, guardar mensajes y la versión en inglés de los textos (Épica 03).

## Datos requeridos

### Del cliente

- Ninguno.

### Del desarrollador

- Direcciones remitente y destino como secretos; decisión sobre spam y límites de largo al aprobar la especificación.

## Evidencia del desarrollador

- **Fecha y hora de las pruebas:** 2026-12-20 22:55 UTC, vista previa local (`pnpm preview --port 4331`, Worker en `workerd`).
- **Commit desplegado:** — (lo crea el desarrollador)

### Qué intentó el agente

| Dato | Qué intentó | Por qué no pudo |
| :--- | :---------- | :-------------- |
| Correo recibido (CA-04) | Probó la ruta en la vista previa local: validación, trampa, verificación, 405, 415 y las redirecciones sin JavaScript | El envío real necesita los secretos del Worker y una dirección verificada, que solo existen en la cuenta de Cloudflare |
| Verificación de Turnstile con la clave real | Probó `siteverify` con respuestas simuladas y el widget con un `turnstile` simulado en jsdom | El widget real solo funciona en los hosts autorizados y con la clave secreta |

### Qué necesita del desarrollador

1. **Dato:** el correo de prueba recibido, con «De», «Para» y «Responder a» · **Para qué criterio:** CA-04 · **Cómo obtenerlo:** tarea del desarrollador 3.
   - **Respuesta (2026-12-20, 23:13 UTC):** el envío desde `turismovaldivia.cl` (commit `796732f`) mostró «No pudimos comprobar que no eres un robot» aunque el widget marcaba «¡Operación exitosa!». Causa: los tres secretos se crearon en **Settings › Builds › Variables and secrets**, que solo existen durante la compilación; el Worker no los recibe y la verificación falla cerrada. Se pidió moverlos a las variables del Worker y se agregó un registro de la causa (sin datos personales) en `src/lib/turnstile.ts`. Después de moverlos (23:30 UTC), la postal llegó a la bandeja; ver [bitacora-02-04-produccion](bitacoras/bitacora-02-04-produccion.md).
2. **Dato:** las respuestas de los dos `curl` y la confirmación de que el primero no generó correo · **Para qué criterio:** CA-06 y CA-11 · **Cómo obtenerlo:** tareas del desarrollador 4 y 5.
   - **Respuesta (2026-12-20, 23:13 UTC):** `{"ok":true}` con el campo trampa y `{"ok":false,"error":"verificacion"}` sin token. El desarrollador confirmó que todo quedó comprobado.

