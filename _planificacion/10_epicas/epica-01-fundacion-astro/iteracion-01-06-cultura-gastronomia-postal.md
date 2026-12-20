# Iteración 01-06 · Cultura, Gastronomía y postal de contacto

- **Épica:** 01 · Fundación en Astro
- **Estado:** En revisión
- **Rama sugerida:** iteracion/01-06-cultura-gastronomia-postal
- **Depende de:** 01-04
- **Especificación:** spec-formulario-contacto.md (CA-01, CA-02, CA-03)
- **Reglas de negocio:** —
- **RDA relacionadas:** RDA-002, RDA-007
- **Hallazgos que cierra:** AUD-01-005 (parte de Gastronomía), AUD-01-009

## Objetivo

Reconstruir Cultura, Gastronomía y la postal de contacto como componentes con su contenido en el HTML, con el formulario validando en el navegador pero todavía sin enviar.

## Punto de partida

- Cultura está escrita en el HTML de `index.html`; los cinco platos de Gastronomía están en el arreglo `dishes` del `<script>`.
- La postal valida nombre y correo, muestra «En el sitio real llegará a la oficina de turismo» y la nota «Vista previa: el formulario no envía mensajes». La oficina de turismo figura con «Dirección, teléfono y correo por confirmar» (AUD-01-009).

## Alcance y entregables

- Colección `platos` en `src/content/platos/es/` con los cinco platos.
- `src/components/SeccionCultura.astro`, `SeccionGastronomia.astro`, `SelloPlato.astro`, `PostalContacto.astro` y `FormularioContacto.astro`.
- El formulario con `method="post"` y `action="/api/contacto"`, validación en el navegador según la especificación, y un aviso honesto mientras el envío no exista.

## Contenido aprobado (copiar tal cual)

- Los textos de Cultura, los cinco platos y el encabezado de Gastronomía, y el encabezado y los datos de llegada de la postal («En avión», «En bus»), tal como están en `index.html`.

## Decisiones del desarrollador

- 2026-12-14: el envío real se implementa en 02-04 con un Worker (RDA-007). En esta iteración el botón no envía y la postal no promete lo contrario.

## Tareas

1. Proponer la rama y esperar la aprobación, y confirmar que `spec-formulario-contacto.md` está `Aprobada`.
2. Crear la colección `platos` y `SelloPlato.astro`.
3. Crear `SeccionGastronomia.astro` con la franja dentada y la rotación alterna de los sellos.
4. Crear `SeccionCultura.astro` con la estampilla fotográfica (`bandera.webp`) y las cuatro filas.
5. Crear `PostalContacto.astro` (con `valdivia.webp` en la estampilla pequeña) y `FormularioContacto.astro` con la validación de CA-01 a CA-03; la oficina de turismo se muestra con `PENDIENTE_CLIENTE` solo en el código fuente y se oculta del sitio hasta tener los datos.
6. Pasar los textos a `src/i18n/es.ts` y agregar las tres secciones a `src/pages/index.astro`.
7. Revisar con Playwright en 360 px y 1440 px, claro y oscuro, incluido el envío con campos vacíos y con correo inválido (datos inventados).
8. Escribir la bitácora y actualizar el registro y el índice de auditoría.

## Criterios de aceptación

- [ ] CA-01, CA-02 y CA-03 de `spec-formulario-contacto.md`.
- [ ] Los cinco platos y las cuatro filas de Cultura aparecen en el HTML compilado.
- [ ] El sitio no muestra ninguno de los textos de maqueta de AUD-01-009 ni la palabra `PENDIENTE` (búsqueda en `dist/`).
- [ ] Los sellos de Gastronomía y la postal mantienen papel blanco con tinta roja en modo oscuro (`DESIGN.md`, sección 3.2).
- [ ] `pnpm build` y `pnpm astro check` sin errores.

## Fuera de alcance

- El envío real, la ruta `/api/contacto` y el correo (02-04).
- Páginas propias de Cultura, Gastronomía y Contacto (Épica 06).

## Datos requeridos

### Del cliente

- Datos de la oficina de turismo de Valdivia (registro, sección 4). Sin ellos, el bloque no se publica.

### Del desarrollador

- Aprobar `spec-formulario-contacto.md`.
