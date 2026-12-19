# Iteración 02-04 · Envío real del formulario de contacto

- **Épica:** 02 · Publicación en Cloudflare
- **Estado:** Pendiente
- **Rama sugerida:** iteracion/02-04-envio-formulario
- **Depende de:** 02-03
- **Especificación:** spec-formulario-contacto.md (CA-04 a CA-10)
- **Reglas de negocio:** —
- **RDA relacionadas:** RDA-007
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

## Tareas del desarrollador

1. En el Worker `turismo-valdivia`, crear como secretos las direcciones remitente (del dominio) y destino (la verificada en 02-03), con los nombres que deja el agente en `.env.example`.
2. Publicar la rama y, en su vista previa, enviar una postal válida con datos de prueba; entregar el correo recibido (cabeceras «De», «Para» y «Responder a», con su dirección personal tachada).
3. Enviar una postal con el campo trampa lleno (el agente indica cómo) y confirmar que no llegó nada.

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
