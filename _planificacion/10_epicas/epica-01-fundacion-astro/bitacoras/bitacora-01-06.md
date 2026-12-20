# Bitácora 01-06 · Cultura, Gastronomía y postal de contacto

- **Fecha:** 2026-12-20
- **Agente:** Claude Code (Claude Opus 5.5)
- **Rama:** sin rama (entrega en ZIP). Rama sugerida: `iteracion/01-06-cultura-gastronomia-postal`
- **Estado final:** En revisión

## Resumen

Cultura, Gastronomía (con la colección `platos`) y la postal de contacto son componentes con su contenido en el HTML. El formulario valida en el navegador según CA-01 a CA-03 y apunta a `/api/contacto` con `method="post"`, pero mientras no exista el envío (02-04) no sale del navegador y muestra un aviso honesto. Se quitaron los textos de maqueta de AUD-01-009 y la fila de la oficina de turismo no se publica hasta tener sus datos.

## Archivos creados o modificados

| Archivo | Cambio |
| :------ | :----- |
| `src/content.config.ts` | Colección `platos` (nombre, descripción y orden) |
| `src/content/platos/es/*.yaml` | Nuevos: kuchen, crudos, cerveza, mariscos y curanto en olla |
| `src/components/SeccionCultura.astro` | Nuevo, con la estampilla de `bandera.webp` y las cuatro filas |
| `src/components/SeccionGastronomia.astro` y `SelloPlato.astro` | Nuevos |
| `src/components/PostalContacto.astro` y `FormularioContacto.astro` | Nuevos; la estampilla pequeña usa `valdivia.webp` (decorativa, `alt=""`) |
| `src/i18n/es.ts` | Textos de las tres secciones, del formulario y de los errores |
| `src/pages/index.astro` | Agrega las tres secciones |

## Verificación

- `pnpm build` y `pnpm astro check`: sin errores, advertencias ni sugerencias.
- HTML compilado: los cinco platos (nombre y descripción) y las cuatro filas de Cultura.
- Búsqueda en `dist/index.html` de «Ilustraciones de esta vista previa», «Vista previa», «por confirmar», «En el sitio real» y `PENDIENTE`: 0 coincidencias.
- Pruebas con jsdom (datos inventados: «Ana», `ana@`, `ana@correo.cl`):
  - formulario vacío: «Para enviar tu postal, escribe tu nombre y revisa tu correo (ej: nombre@correo.cl).» en la región `role="alert"`, los dos campos con `aria-invalid="true"` y el envío bloqueado;
  - nombre con solo espacios: se rechaza y solo ese campo queda marcado;
  - correo `ana@`: se rechaza con el ejemplo `nombre@correo.cl`;
  - lo escrito no se borra con un error; al corregir y reenviar se quitan las marcas;
  - envío válido: aviso «Gracias, Ana. Tu postal está lista, pero el envío desde el sitio todavía no está habilitado.», el formulario no se envía y los datos siguen en los campos.
- La utilidad `papel` (sellos de Gastronomía, postal y estampillas) fija los tokens del papel y `color-scheme: light`, así que sus colores no cambian en modo oscuro.

## Criterios de aceptación

- [x] CA-01, CA-02 y CA-03 de `spec-formulario-contacto.md` (jsdom).
- [x] Los cinco platos y las cuatro filas de Cultura aparecen en el HTML compilado.
- [x] El sitio no muestra textos de maqueta de AUD-01-009 ni la palabra `PENDIENTE` (búsqueda en `dist/`).
- [ ] Sellos de Gastronomía y postal en papel blanco con tinta roja en modo oscuro: resuelto en CSS; falta la captura en modo oscuro.
- [x] `pnpm build` y `pnpm astro check` sin errores.

## Diferencias entre lo planificado y lo encontrado

- `spec-formulario-contacto.md` sigue en `Borrador` (no aprobada); se implementaron CA-01 a CA-03 a pedido del desarrollador.
- Donde `index.html` difiere, manda `DESIGN.md`: los sellos circulares de Cultura usan `--acc` (blancos en modo oscuro) y la sombra de los sellos de Gastronomía queda visible (en la línea base la recortaba la máscara).
- El texto heredado dentro de un objeto de papel tomaba la tinta ya resuelta del `body` (blanca en modo oscuro). La utilidad `papel` vuelve a declarar `color` para que el texto use la tinta del papel.
- Sin JavaScript, el formulario se envía a `/api/contacto`, que todavía no existe (respuesta 404). La ruta, y las páginas de confirmación y de error, llegan en 02-04.

## No se pudo verificar

- La revisión con Playwright en 360 px y 1440 px, claro y oscuro.

## Revisión manual del desarrollador

- Con Playwright MCP: enviar la postal vacía y con un correo inválido, y revisar en modo oscuro que la postal y los sellos de Gastronomía siguen blancos con tinta roja.

## Decisiones tomadas

- Aviso honesto en un envío válido (texto nuevo, pendiente de aprobación): «Gracias, {nombre}. Tu postal está lista, pero el envío desde el sitio todavía no está habilitado.»
- Los textos de Cultura, de la intro y de la llegada a Valdivia viven en el diccionario, como pide la iteración; solo lugares y platos son colecciones.
- La fila «Oficina de turismo» queda solo como comentario con `PENDIENTE_CLIENTE` en `PostalContacto.astro` y en `es.ts`.
- Los campos tienen `aria-describedby` hacia la región del error.

## Pendientes y riesgos

- Aprobar `spec-formulario-contacto.md` y el texto del aviso.
- Datos de la oficina de turismo (registro, sección 4).

## Revisión

- **Resultado frente al objetivo:** cumplido; la postal valida y no promete un envío que todavía no existe.
- **Qué aprendimos:** `color` se hereda ya resuelto, así que redefinir variables en un contenedor no cambia el color heredado si no se vuelve a declarar.
- **Qué cambia para lo que sigue:** 02-04 debe reemplazar el aviso por el envío real y agregar las páginas para el envío sin JavaScript.

## Commit sugerido

`Épica 1 - Iteración 01-06: agrega Cultura, Gastronomía con la colección platos y la postal con validación en el navegador`
