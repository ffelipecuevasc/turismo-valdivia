# Especificación · Formulario de contacto

- **Estado:** Aprobada
- **Última revisión:** 2026-12-20 (aprobada por el desarrollador, con Turnstile según RDA-011)
- **Iteraciones:** 01-06 (CA-01 a CA-03), 02-04 (CA-04 a CA-10)

## Problema o necesidad

La postal de contacto es la forma en que un turista pregunta algo sobre su viaje. En la línea base solo valida los campos y no envía nada. Debe llegar al correo del desarrollador sin depender de servicios ni scripts de terceros (RDA-007).

## Comportamiento esperado

La persona escribe su nombre, su correo y, si quiere, un mensaje, y presiona «Enviar postal». Si falta algo o el correo está mal escrito, la postal le dice qué corregir sin perder lo que escribió. Si todo está bien, el mensaje llega al correo del desarrollador, con la dirección de la persona lista para responderle, y la postal confirma el envío. Si el envío falla, se lo dice con claridad y le ofrece escribir directo a `contacto@turismovaldivia.cl`. Antes de enviar, la verificación de Cloudflare Turnstile comprueba que no es un robot. Sin JavaScript, la verificación no puede ejecutarse: el envío termina en una página de error que ofrece escribir directo a `contacto@turismovaldivia.cl` (RDA-011).

## Requisitos funcionales

1. Campos: nombre (obligatorio), correo (obligatorio) y mensaje (opcional), como en la línea base.
2. La validación ocurre en el navegador para dar respuesta inmediata y se repite siempre en el servidor, que es la que vale.
3. El servidor envía el mensaje con el enlace de correo de Cloudflare Workers, desde una dirección del dominio hacia la dirección de destino verificada, ambas configuradas fuera del código (RDA-007).
4. El correo enviado lleva como «Responder a» la dirección de la persona y como asunto el nombre de quien escribe y el sitio.
5. Un campo trampa oculto para personas (y visible para bots) descarta el envío en silencio si viene lleno.
6. El proyecto no guarda los mensajes: solo los reenvía. Los registros del Worker no incluyen nombre, correo ni mensaje.
7. La verificación de Cloudflare Turnstile (modo «Managed») se carga cuando la persona empieza a usar el formulario, y el servidor valida su token antes de enviar (RDA-011).

## Escenarios

- **Dado** el formulario vacío, **cuando** la persona presiona «Enviar postal», **entonces** ve «Para enviar tu postal, escribe tu nombre y revisa tu correo (ej: nombre@correo.cl).» y los dos campos quedan marcados.
- **Dado** un nombre y un correo válidos, **cuando** la persona envía, **entonces** el botón se desactiva mientras se envía y luego aparece la confirmación.
- **Dado** que el servicio de correo falla, **cuando** la persona envía, **entonces** ve un mensaje de error con el enlace a `contacto@turismovaldivia.cl` y lo que escribió sigue en los campos.
- **Dado** que JavaScript no se ejecuta, **cuando** la persona envía el formulario, **entonces** el navegador llega a una página de error con el enlace a `contacto@turismovaldivia.cl` y un enlace de vuelta al inicio.
- **Dado** un envío sin token de Turnstile o con un token inválido, **cuando** llega al servidor, **entonces** responde con error de verificación y no envía nada.
- **Dado** un envío con el campo trampa lleno, **cuando** llega al servidor, **entonces** responde como si hubiera funcionado y no envía nada.

## Criterios de aceptación

- **CA-01:** Con nombre vacío o solo espacios, el envío se bloquea en el navegador, el campo queda con `aria-invalid="true"` y el error aparece en una región con `role="alert"`.
- **CA-02:** Con correo vacío o inválido según el navegador, el envío se bloquea igual que en CA-01, con el ejemplo `nombre@correo.cl` en el mensaje.
- **CA-03:** Corregir un campo y volver a enviar quita su marca de error; lo escrito nunca se borra por un error.
- **CA-04:** `POST /api/contacto` con datos válidos responde con éxito y el mensaje llega a la dirección de destino, con «Responder a» igual al correo de la persona (evidencia del desarrollador: el correo recibido).
- **CA-05:** `POST /api/contacto` con nombre vacío, correo inválido, nombre de más de 100 caracteres, correo de más de 254 o mensaje de más de 2000 responde con error de validación y no envía nada.
- **CA-06:** Un envío con el campo trampa lleno responde con éxito y no envía correo.
- **CA-07:** Sin JavaScript, un envío termina en la página de error, con el enlace a `contacto@turismovaldivia.cl` y otro de vuelta al inicio. Un envío sin `fetch` que sí trae un token válido termina en la página de confirmación (RDA-011).
- **CA-08:** Si el envío de correo falla, la persona ve el mensaje de error con el enlace a `contacto@turismovaldivia.cl` y conserva lo escrito.
- **CA-09:** Ninguna dirección de correo de destino o remitente aparece en el código del repositorio (`git grep`).
- **CA-10:** La página de inicio no carga ningún script externo por el formulario hasta que la persona lo usa; después, solo el de `challenges.cloudflare.com` (`browser_network_requests`).
- **CA-11:** `POST /api/contacto` sin token de Turnstile, o con uno que `siteverify` rechaza, responde con error de verificación y no envía nada.

## Restricciones técnicas

- La ruta `/api/contacto` es la única que no se prerenderiza; el resto del sitio sigue estático.
- Solo acepta `POST` con `application/x-www-form-urlencoded` o `multipart/form-data`; otros métodos responden 405.
- Los textos de la postal salen del diccionario de idioma; en la Épica 03 se agregan en inglés.
- Sin dependencias nuevas para validar: las reglas son pocas y se escriben a mano.

## Fuera de alcance

- Guardar los mensajes, responderlos desde el sitio o mostrar un historial.
- Otros desafíos de terceros distintos de Turnstile.

## Preguntas abiertas

- Resueltas el 2026-12-20: las direcciones remitente y de destino son secretos del Worker (no se escriben en el repositorio); el desarrollador aprobó los límites de 100, 254 y 2000 caracteres y pidió Turnstile además del campo trampa (RDA-011). Un límite de envíos por visitante queda para cuando aparezca spam.
