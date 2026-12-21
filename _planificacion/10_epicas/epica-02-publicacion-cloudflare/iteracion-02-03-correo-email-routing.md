# Iteración 02-03 · Correo `contacto@` con Email Routing

- **Épica:** 02 · Publicación en Cloudflare
- **Estado:** En revisión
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

- 2026-12-14: `contacto@turismovaldivia.cl` es una dirección personalizada con regla propia, no un catch-all. PENDIENTE_DESARROLLADOR: confirmar si además quiere un catch-all. Recomendación del agente (2026-12-20): no, porque un catch-all reenvía también el spam dirigido a direcciones inventadas del dominio.

## Tareas

1. Proponer la rama y esperar la aprobación.
2. Completar con valores exactos la lista de «Tareas del desarrollador» con la documentación vigente de Email Routing.
3. Proponer el valor del registro DMARC inicial (modo de monitoreo) y explicar en la bitácora cuándo endurecerlo.
4. Cuando llegue la evidencia, comprobarla contra los criterios, escribir la bitácora y actualizar el registro.

## Tareas del desarrollador

Valores exactos según la documentación vigente de Cloudflare (Email Service, diciembre de 2026); si un nombre del panel no coincide, anota el real en la evidencia.

1. En **Compute › Email Service › Email Routing**, presionar **Onboard Domain**, elegir `turismovaldivia.cl`, revisar los registros que agregará (MX, TXT de SPF y TXT de DKIM en la raíz) y presionar **Done**.
2. En **Email Routing › Destination Addresses**, agregar la dirección de destino (la bandeja personal del desarrollador) y abrir el correo de Cloudflare para presionar **Verify email address**.
3. En **Email Routing › turismovaldivia.cl › Routing Rules › Create routing rule**: **Email pattern** `contacto` @ `turismovaldivia.cl`, **Action** «Send to an email», **Destination** la dirección verificada, y **Save**. No crear un catch-all (ver la decisión abajo).
4. Agregar el registro DMARC propuesto (sección «DMARC propuesto»).
5. Enviar un correo de prueba desde una cuenta externa (de otro dominio que la de destino) a `contacto@turismovaldivia.cl` y entregar: captura de la regla, captura de **DNS › Records** (MX y TXT; la dirección personal puede ir tachada) y la confirmación de que el correo llegó (captura de la bandeja con «Para: contacto@turismovaldivia.cl»).

## DMARC propuesto

Registro `TXT`, nombre `_dmarc`, contenido:

`v=DMARC1; p=none; adkim=r; aspf=r`

- **Modo de monitoreo (`p=none`):** no bloquea nada mientras se comprueba que el reenvío de Email Routing y los envíos del formulario (02-04) pasan SPF o DKIM alineados con el dominio.
- **Informes:** si el desarrollador quiere recibirlos sin publicar una dirección propia, puede activar **DMARC Management** de Cloudflare para la zona, que agrega su propia dirección de informes (`rua`) al registro. Es opcional.
- **Cuándo endurecerlo:** después de unas cuatro semanas con 02-04 en producción y sin fallos de alineación en los informes (o, sin informes, con los correos del formulario llegando con `dmarc=pass` en sus cabeceras), pasar a `p=quarantine`, y un mes después a `p=reject`.
- Si más adelante se activa el envío de Email Service para el dominio, Cloudflare no reemplaza un DMARC existente: este registro se mantiene.

## Criterios de aceptación

- [x] La zona tiene los tres registros MX de Email Routing y el TXT de SPF que incluye a Cloudflare (evidencia del desarrollador).
- [x] Existe un registro `_dmarc` (evidencia del desarrollador).
- [x] Un correo enviado desde una cuenta externa a `contacto@turismovaldivia.cl` llega a la bandeja de destino (evidencia del desarrollador).
- [x] La bitácora documenta la regla de reenvío (dirección, acción y destino descrito sin escribir la dirección personal).

## Riesgos

- Si al conectar el dominio del Worker en 02-02 Cloudflare creó registros que chocan con los MX, Email Routing avisa del conflicto: se resuelve antes de seguir.

## Fuera de alcance

- Enviar correos desde el sitio (02-04) y responder desde `contacto@` (Email Routing solo recibe y reenvía).

## Datos requeridos

### Del cliente

- Ninguno.

### Del desarrollador

- Dirección de destino verificada y evidencia de la prueba.

## Evidencia del desarrollador

- **Fecha y hora de las pruebas:** 2026-12-20 22:37 UTC (capturas del desarrollador).
- **Commit desplegado:** `a5e53a4` (esta iteración no cambia código).

### Qué intentó el agente

| Dato | Qué intentó | Por qué no pudo |
| :--- | :---------- | :-------------- |
| Registros de correo y regla de reenvío | Preparó los pasos y el DMARC con la documentación vigente de Email Service | La configuración vive en el panel de Cloudflare y el agente no lo consulta (reglas de la épica) |

### Qué necesita del desarrollador

1. **Dato:** registros MX, SPF, DKIM y DMARC de la zona · **Para qué criterio:** tres MX, SPF con Cloudflare y `_dmarc` · **Cómo obtenerlo:** captura de **DNS › Records**.
   - **Respuesta (2026-12-20):** `route1`, `route2` y `route3.mx.cloudflare.net` (prioridades 5, 67 y 77), `v=spf1 include:_spf.mx.cloudflare.net ~all`, DKIM en `cf2024-1._domainkey` y `_dmarc` con `v=DMARC1; p=none; adkim=r; aspf=r` (capturas y PDF de **Settings**). Dirección de destino verificada (captura, dirección tachada). Estado de Email Routing «Syncing» al momento de la captura.
2. **Dato:** la regla de `contacto@` · **Para qué criterio:** la bitácora documenta la regla de reenvío · **Cómo obtenerlo:** captura de **Routing rules** con la regla creada.
   - **Respuesta (2026-12-20):** solo existe el catch-all («Drop», desactivado); falta crear la regla de `contacto@` con el botón **Create routing rule** de esa misma pestaña.
   - **Respuesta (2026-12-21):** captura de **Routing rules** con la regla `contacto@turismovaldivia.cl` → la dirección de destino verificada (tachada), estado **Active**, y el catch-all «Drop» **Disabled**.
3. **Dato:** prueba de recepción · **Para qué criterio:** un correo externo llega a la bandeja de destino · **Cómo obtenerlo:** captura del correo recibido.
   - **Respuesta (2026-12-21):** el desarrollador confirma que el correo de prueba a `contacto@` llegó a su bandeja y que la captura se entregó en un mensaje anterior.

