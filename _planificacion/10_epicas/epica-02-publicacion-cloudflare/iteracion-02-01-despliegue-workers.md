# Iteración 02-01 · Despliegue en Cloudflare Workers con vistas previas

- **Épica:** 02 · Publicación en Cloudflare
- **Estado:** Pendiente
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

1. En Cloudflare, crear el Worker `turismo-valdivia` conectado al repositorio `ffelipecuevasc/turismo-valdivia` (Workers Builds), con rama de producción `main`.
2. Poner los comandos de instalación y compilación que deja el agente en esta iteración.
3. Activar las compilaciones de ramas que no son de producción, para que cada rama publicada genere su vista previa.
4. Hacer merge de esta rama y entregar: la URL `workers.dev` de producción, la URL de la vista previa de una rama de prueba y la salida de `curl -I` de ambas.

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
