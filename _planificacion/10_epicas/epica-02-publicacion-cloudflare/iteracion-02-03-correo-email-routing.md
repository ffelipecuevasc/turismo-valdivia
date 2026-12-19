# Iteración 02-03 · Correo `contacto@` con Email Routing

- **Épica:** 02 · Publicación en Cloudflare
- **Estado:** Pendiente
- **Rama sugerida:** iteracion/02-03-correo-email-routing (solo lleva la bitácora y el registro: la configuración vive en Cloudflare)
- **Depende de:** 02-02
- **Especificación:** —
- **Reglas de negocio:** —
- **RDA relacionadas:** RDA-003, RDA-007
- **Hallazgos que cierra:** —

## Objetivo

Que los correos enviados a `contacto@turismovaldivia.cl` lleguen a la bandeja del desarrollador mediante Cloudflare Email Routing, con el dominio protegido contra suplantación.

## Punto de partida

- En `felipecuevas.dev`, el correo lo maneja Email Routing: tres registros MX del servicio (`route1` a `route3`), registros TXT de SPF, DKIM y `_dmarc`, y al menos una dirección de destino verificada. El formulario de ese sitio no pasa por `contacto@`: envía desde una dirección propia con la API de correo del Worker. No está documentada la regla de reenvío de `contacto@` de ese sitio (dirección personalizada o catch-all), así que no se copia: aquí se define explícitamente.

## Alcance y entregables

- Lista de pasos para el desarrollador (abajo).
- Revisión de la evidencia: registros DNS creados y prueba de recepción.
- La dirección de destino verificada queda lista para que 02-04 la use como destino del formulario.

## Decisiones del desarrollador

- 2026-12-14: `contacto@turismovaldivia.cl` es una dirección personalizada con regla propia, no un catch-all. PENDIENTE_DESARROLLADOR: confirmar si además quiere un catch-all.

## Tareas

1. Proponer la rama y esperar la aprobación.
2. Completar con valores exactos la lista de «Tareas del desarrollador» con la documentación vigente de Email Routing.
3. Proponer el valor del registro DMARC inicial (modo de monitoreo) y explicar en la bitácora cuándo endurecerlo.
4. Cuando llegue la evidencia, comprobarla contra los criterios, escribir la bitácora y actualizar el registro.

## Tareas del desarrollador

1. En la zona `turismovaldivia.cl`, activar Email Routing y dejar que agregue sus registros MX y el TXT de SPF.
2. Agregar la dirección de destino (su bandeja personal) y verificarla desde el correo de confirmación.
3. Crear la dirección personalizada `contacto@turismovaldivia.cl` con acción «Enviar a» esa dirección de destino.
4. Agregar el registro DMARC que propone el agente.
5. Enviar un correo de prueba desde una cuenta externa a `contacto@turismovaldivia.cl` y entregar: captura o texto de la regla, la lista de registros MX y TXT de la zona (sin datos privados) y la confirmación de que el correo llegó.

## Criterios de aceptación

- [ ] La zona tiene los tres registros MX de Email Routing y el TXT de SPF que incluye a Cloudflare (evidencia del desarrollador).
- [ ] Existe un registro `_dmarc` (evidencia del desarrollador).
- [ ] Un correo enviado desde una cuenta externa a `contacto@turismovaldivia.cl` llega a la bandeja de destino (evidencia del desarrollador).
- [ ] La bitácora documenta la regla de reenvío (dirección, acción y destino descrito sin escribir la dirección personal).

## Riesgos

- Si al conectar el dominio del Worker en 02-02 Cloudflare creó registros que chocan con los MX, Email Routing avisa del conflicto: se resuelve antes de seguir.

## Fuera de alcance

- Enviar correos desde el sitio (02-04) y responder desde `contacto@` (Email Routing solo recibe y reenvía).

## Datos requeridos

### Del cliente

- Ninguno.

### Del desarrollador

- Dirección de destino verificada y evidencia de la prueba.
