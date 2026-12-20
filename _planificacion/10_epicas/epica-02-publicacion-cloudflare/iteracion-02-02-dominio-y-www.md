# Iteración 02-02 · Dominio oficial y redirección de `www`

- **Épica:** 02 · Publicación en Cloudflare
- **Estado:** En revisión
- **Rama sugerida:** iteracion/02-02-dominio-y-www
- **Depende de:** 02-01
- **Especificación:** —
- **Reglas de negocio:** —
- **RDA relacionadas:** RDA-003
- **Hallazgos que cierra:** —

## Objetivo

Que el sitio responda en `https://turismovaldivia.cl` y que cualquier dirección con `www` redirija con 301 a la misma ruta en el dominio oficial, con HTTPS obligatorio.

## Alcance y entregables

- Lista de pasos verificada para el desarrollador (abajo), con los valores exactos.
- Comprobación de que el sitio no tiene enlaces internos absolutos con `www` ni con `workers.dev` (búsqueda en `src/` y `dist/`).
- Comprobación de que la cabecera `noindex` de 02-01 no se aplica al dominio oficial.
- Registro en la bitácora de la evidencia recibida.

## Plan técnico

- El dominio oficial se conecta como dominio personalizado del Worker. Para `www` basta un registro DNS con proxy de Cloudflare y una regla de redirección única (301, conserva ruta y parámetros) hacia `https://turismovaldivia.cl`; no hace falta un segundo Worker.
- Si el dominio ya tiene registros de correo creados por otro proveedor, se anotan antes de cambiar los servidores de nombres, para no perderlos (en 02-03 se reemplazan por los de Email Routing).

## Tareas

1. Proponer la rama y esperar la aprobación.
2. Buscar en `src/` y en `dist/` direcciones absolutas con `www.turismovaldivia.cl` o `workers.dev` y corregirlas.
3. Revisar que la lógica de `noindex` de 02-01 deje indexable exactamente el host `turismovaldivia.cl`.
4. Completar con valores exactos la lista de «Tareas del desarrollador».
5. Cuando llegue la evidencia, comprobarla contra los criterios y escribir la bitácora; actualizar el registro.

## Tareas del desarrollador

Valores exactos (completados por el agente en la tarea 4). El dominio personalizado se declara en `wrangler.jsonc` (`routes` con `custom_domain`), así que lo crea el propio despliegue y ningún despliegue lo quita; por eso el commit de esta iteración va **después** de que la zona quede activa.

1. En Cloudflare, **Add a domain** › `turismovaldivia.cl` › plan **Free**. Anotar los registros DNS que Cloudflare importe (según NIC Chile, el dominio no tiene servidores DNS configurados, así que se espera que no importe ninguno, ni de correo).
2. En NIC Chile (**Mis dominios › turismovaldivia.cl › Configuración Técnica**), dejar marcado **Servidores DNS**, escribir en los dos campos **Nombre de Servidor** los dos servidores que indique Cloudflare (sin punto final) y presionar **Actualizar datos de dominio**. Esperar a que la zona aparezca como **Active** en Cloudflare.
3. Con la zona activa, hacer commit y push de esta iteración a `main`. El despliegue conecta `turismovaldivia.cl` al Worker; comprobarlo en **Workers & Pages › turismo-valdivia › Settings › Domains & Routes**.
4. En **DNS › Records**, crear el registro de `www`: tipo `AAAA`, nombre `www`, contenido `100::`, **Proxied** activo (no tiene destino propio: solo existe para que la regla lo atienda).
5. En **Rules › Redirect Rules**, con la plantilla «Redirect from WWW to root» (Single Redirect):
   - **Rule name:** `Redirect from WWW to root`
   - **If incoming requests match:** Wildcard pattern
   - **Request URL:** `http*://www.turismovaldivia.cl/*` (cubre `http` y `https` y solo este host)
   - **Target URL:** `https://turismovaldivia.cl/${2}`, **Status code** `301 - Permanent Redirect`
   - **Preserve query string:** activo
   - Alternativa equivalente con Custom filter expression: `(http.host eq "www.turismovaldivia.cl")` y destino dinámico `concat("https://turismovaldivia.cl", http.request.uri.path)`, con 301 y la cadena de consulta conservada.
6. En **SSL/TLS › Edge Certificates**, activar **Always Use HTTPS**.
7. Entregar la salida de `curl -sI` de: `https://turismovaldivia.cl/`, `http://turismovaldivia.cl/`, `https://www.turismovaldivia.cl/turismo/?x=1` y `http://www.turismovaldivia.cl/`.

## Criterios de aceptación

- [ ] `https://turismovaldivia.cl/` responde 200, sin `X-Robots-Tag: noindex` (evidencia del desarrollador).
- [ ] `http://turismovaldivia.cl/` redirige a `https://turismovaldivia.cl/` (evidencia del desarrollador).
- [ ] `https://www.turismovaldivia.cl/turismo/?x=1` responde 301 con `Location: https://turismovaldivia.cl/turismo/?x=1` (evidencia del desarrollador).
- [ ] `http://www.turismovaldivia.cl/` termina en `https://turismovaldivia.cl/` en una o dos redirecciones (evidencia del desarrollador).
- [ ] `git grep` no encuentra `www.turismovaldivia.cl` ni `workers.dev` en `src/` salvo en la lógica de `noindex`.

## Riesgos

- La propagación de los servidores de nombres puede tardar horas: la iteración queda `Bloqueada` mientras tanto, no se fuerza.
- Si el dominio tenía correo activo con otro proveedor, cambiar los servidores de nombres lo corta hasta 02-03: el desarrollador lo confirma antes del paso 2.

## Fuera de alcance

- Email Routing (02-03) y Search Console (02-05).

## Datos requeridos

### Del cliente

- Ninguno.

### Del desarrollador

- Acceso al registrador del dominio y a Cloudflare; la evidencia de `curl`.

## Evidencia del desarrollador

- **Fecha y hora de las pruebas:** 2026-12-20 21:30 UTC, compilación local.
- **Commit desplegado:** — (lo crea el desarrollador cuando la zona esté activa)

### Qué intentó el agente

| Dato | Qué intentó | Por qué no pudo |
| :--- | :---------- | :-------------- |
| Respuestas de `turismovaldivia.cl` y `www` | Comprobó que la compilación declara el dominio (`dist/client/wrangler.json`) y que el sitio no tiene enlaces absolutos a `www` ni a `workers.dev` | El dominio aún no apunta a Cloudflare, y el agente no consulta producción ni los paneles (reglas de la épica) |

### Qué necesita del desarrollador

1. **Dato:** los registros DNS que importó Cloudflare al agregar la zona (o «ninguno») · **Para qué criterio:** no perder registros previos · **Cómo obtenerlo:** captura de **DNS › Records** justo después del paso 1.
   - **Respuesta (2026-12-20):** «0 DNS records in this zone» al agregar la zona (captura). NIC Chile quedó con `rihana.ns.cloudflare.com` y `huxley.ns.cloudflare.com` (captura); según el desarrollador, la zona está **Active** y `turismovaldivia.cl` ya está conectado al Worker desde el panel. **Always Use HTTPS** activo (captura). La regla de `www` quedó creada después (captura en la bitácora de producción).
2. **Dato:** salida de `curl -sI https://turismovaldivia.cl/` y `curl -sI http://turismovaldivia.cl/` · **Para qué criterio:** 200 sin `noindex` y redirección a HTTPS · **Cómo obtenerlo:** ejecutar los dos comandos tras el paso 6.
   - **Respuesta (2026-12-20, 22:21 UTC):** `HTTP/1.1 200 OK` sin `x-robots-tag`, y `301` con `Location: https://turismovaldivia.cl/`. Consolidado en [bitacora-02-02-produccion](bitacoras/bitacora-02-02-produccion.md).
3. **Dato:** salida de `curl -sI "https://www.turismovaldivia.cl/turismo/?x=1"` y `curl -sIL http://www.turismovaldivia.cl/` · **Para qué criterio:** 301 con `Location` correcta y llegada a `https://turismovaldivia.cl/` en una o dos redirecciones · **Cómo obtenerlo:** ejecutar los dos comandos tras el paso 6.
   - **Respuesta (2026-12-20, 22:21 UTC):** `301` con `Location: https://turismovaldivia.cl/turismo/?x=1`, y `http://www.turismovaldivia.cl/` llega en un 301 a `https://turismovaldivia.cl/`, que responde 200.

