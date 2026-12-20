# Iteración 02-01 · Despliegue en Cloudflare Workers con vistas previas

- **Épica:** 02 · Publicación en Cloudflare
- **Estado:** En revisión
- **Rama sugerida:** iteracion/02-01-despliegue-workers
- **Depende de:** 01-07
- **Especificación:** —
- **Reglas de negocio:** —
- **RDA relacionadas:** RDA-003, RDA-004
- **Hallazgos que cierra:** —

## Objetivo

Que cada push a GitHub compile el sitio en Cloudflare: `main` publica en la dirección `workers.dev` de producción y cada otra rama genera una vista previa que los buscadores no indexan.

## Alcance y entregables

- Adaptador de Cloudflare para Astro instalado, con todas las páginas prerenderizadas y las imágenes optimizadas en la compilación (servicio de imágenes en modo de compilación), porque el Worker no transforma imágenes.
- `wrangler.jsonc` con el nombre del Worker, la fecha de compatibilidad, los recursos estáticos y, por ahora, sin enlaces de correo ni variables.
- Una cabecera `X-Robots-Tag: noindex` en toda respuesta que no venga del dominio oficial (vistas previas y `workers.dev`), implementada en el Worker según el host de la solicitud.
- Lista de pasos para el desarrollador (abajo).

## Plan técnico

- Con el adaptador, `pnpm build` produce el Worker y los recursos estáticos en `dist/`. El Worker solo atiende lo que no es un archivo estático (en esta iteración, nada; en 02-04, `/api/contacto`).
- La cabecera `noindex` se decide por host y no por variable de entorno, para que no dependa de configurar cada vista previa: solo `turismovaldivia.cl` queda indexable. Los archivos estáticos que no pasan por el Worker reciben la misma cabecera con un archivo `_headers` limitado a los hosts que no son el oficial, si la plataforma lo permite; si no, se registra como riesgo aceptado y se cubre con `<meta name="robots">` en el layout según el mismo criterio.
- El comando de instalación en Cloudflare debe usar el archivo de bloqueo congelado (`pnpm install --frozen-lockfile`) y la versión de PNPM de `packageManager` (RDA-004).
- Estándares: sin dependencias aparte del adaptador; `wrangler` no se agrega como dependencia ni se ejecuta.

## Tareas

1. Proponer la rama y esperar la aprobación.
2. Instalar el adaptador de Cloudflare con `pnpm add` (consulta previa) y configurarlo en `astro.config.mjs` con salida estática y servicio de imágenes en compilación.
3. Crear `wrangler.jsonc` (consulta previa) con el nombre `turismo-valdivia` y los recursos estáticos.
4. Implementar la cabecera `noindex` para los hosts que no son `turismovaldivia.cl`.
5. Compilar y comprobar que `dist/` contiene las páginas, las imágenes optimizadas y el Worker, y que la vista previa local funciona igual.
6. Escribir en la sección «Tareas del desarrollador» los valores exactos que debe poner en el panel (comando de instalación, de compilación y directorio).
7. Escribir la bitácora y actualizar el registro.

## Tareas del desarrollador

Valores exactos para el panel (completados por el agente en la tarea 6). Si un campo tiene otro nombre en el panel, anota el real en la evidencia.

1. Hacer commit y push de esta iteración a `main` (sin ella, Cloudflare no encuentra `wrangler.jsonc`).
2. En Cloudflare, en **Compute › Workers & Pages › Create application › Import a repository**, elegir `ffelipecuevasc/turismo-valdivia` y crear el Worker con estos valores:
   - **Project name / Worker name:** `turismo-valdivia` (debe ser igual al `name` de `wrangler.jsonc`).
   - **Production branch:** `main`.
   - **Root directory:** vacío (la raíz del repositorio).
   - **Build variables:** `SKIP_DEPENDENCY_INSTALL` = `true` (desactiva la instalación automática para usar la del comando de compilación).
   - **Build command:** `pnpm install --frozen-lockfile && pnpm run build`
   - **Deploy command:** `npx wrangler deploy` (el valor por defecto; usa el `wrangler` que fija `pnpm-lock.yaml`).
3. En **Settings › Build**, activar **Builds for non-production branches** y dejar su comando por defecto (`npx wrangler versions upload` o `npx wrangler preview`, según lo que muestre el panel).
4. Crear y publicar una rama de prueba desde `main` (por ejemplo, `prueba/vista-previa`) para que genere su vista previa.
5. Entregar la evidencia de la sección «Evidencia del desarrollador».

## Criterios de aceptación

- [ ] `pnpm build` y `pnpm astro check` sin errores con el adaptador instalado.
- [ ] `pnpm preview --port 4331` muestra la página igual que antes del adaptador (captura de Playwright en 360 px).
- [ ] La URL `workers.dev` de producción responde 200 con la página de inicio (evidencia del desarrollador).
- [ ] La vista previa de una rama de prueba responde 200 y su `curl -I` muestra `X-Robots-Tag: noindex` (evidencia del desarrollador).
- [ ] El registro de la compilación en Cloudflare muestra la instalación con el archivo de bloqueo congelado (evidencia del desarrollador).

## Riesgos

- El adaptador puede cambiar la forma en que `pnpm preview` sirve el sitio: si deja de funcionar en el puerto 4331, se detiene la iteración y se consulta, porque Playwright depende de ese origen.
- La configuración del panel de Cloudflare puede tener nombres distintos a los de esta lista: el desarrollador anota los reales en la evidencia.

## Fuera de alcance

- El dominio propio (02-02), el correo (02-03 y 02-04) y la analítica (02-05).

## Datos requeridos

### Del cliente

- Ninguno.

### Del desarrollador

- Acceso a su cuenta de Cloudflare y la evidencia de las tareas del desarrollador.

## Evidencia del desarrollador

- **Fecha y hora de las pruebas:** 2026-12-20 21:10 UTC, compilación y vista previa local.
- **Commit desplegado:** — (lo crea el desarrollador al hacer commit de esta iteración)

### Qué intentó el agente

| Dato | Qué intentó | Por qué no pudo |
| :--- | :---------- | :-------------- |
| Respuesta de producción en `workers.dev` y de la vista previa | Compiló y sirvió el sitio con `pnpm preview --port 4331` (200 en `/`) | El Worker aún no existe y el agente no ejecuta `wrangler` ni consulta producción (reglas de la épica) |
| Cabecera `X-Robots-Tag` en `workers.dev` | Comprobó que `dist/client/_headers` lleva la regla `https://:version.:subdomain.workers.dev/*` | La regla por host solo se puede comprobar en Cloudflare |
| Registro de la compilación | Comprobó `pnpm install --frozen-lockfile` en un clon limpio (código 0) | El registro vive en el panel de Cloudflare |

### Qué necesita del desarrollador

1. **Dato:** URL `workers.dev` de producción y la salida de `curl -sI` sobre ella · **Para qué criterio:** producción responde 200 · **Cómo obtenerlo:** copiar la URL que muestra el Worker en **Overview** y ejecutar `curl -sI <url>/`.
   - **Respuesta (2026-12-20):** `https://turismo-valdivia.felipe-cuevas.workers.dev`, según la captura del Worker y el registro de despliegue (commit `f2689a9`). `curl -sI` (21:53 UTC): `HTTP/1.1 200 OK` y `x-robots-tag: noindex`. Consolidado en [bitacora-02-01-produccion](bitacoras/bitacora-02-01-produccion.md).
2. **Dato:** URL de la vista previa de la rama de prueba y la salida de `curl -sI` sobre ella · **Para qué criterio:** la vista previa responde 200 con `X-Robots-Tag: noindex` · **Cómo obtenerlo:** copiar la URL de la compilación de la rama en **Deployments** (o **Previews**) y ejecutar `curl -sI <url>/`.
   - **Respuesta (2026-12-20):** `https://prueba-vista-previa-turismo-valdivia.felipe-cuevas.workers.dev`, de la rama `prueba/vista-previa` (captura). `curl -sI` (21:53 UTC): `HTTP/1.1 200 OK` y `x-robots-tag: noindex`.
3. **Dato:** las líneas del registro de la compilación de `main` donde se ve la versión de Node y de PNPM y el comando `pnpm install --frozen-lockfile` · **Para qué criterio:** instalación con el archivo de bloqueo congelado · **Cómo obtenerlo:** abrir la compilación en **Deployments › View build** y copiar esas líneas (o una captura).
   - **Respuesta (2026-12-20):** el registro de la compilación de `main` muestra «Installing nodejs 26.15.1», «SKIP_DEPENDENCY_INSTALL is present in environment», «Executing user build command: pnpm install --frozen-lockfile && pnpm run build», «Downloading the pnpm 12.29.0 binary», «Lockfile passes supply-chain policies» y el despliegue con `wrangler` 4.173.1 desde `dist/client/wrangler.json`.

