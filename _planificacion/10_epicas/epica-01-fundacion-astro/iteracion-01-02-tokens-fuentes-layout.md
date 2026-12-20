# Iteración 01-02 · Tokens de diseño, fuentes autoalojadas y layout base

- **Épica:** 01 · Fundación en Astro
- **Estado:** En revisión
- **Rama sugerida:** iteracion/01-02-tokens-fuentes-layout
- **Depende de:** 01-01
- **Especificación:** —
- **Reglas de negocio:** —
- **RDA relacionadas:** RDA-005, RDA-010
- **Hallazgos que cierra:** AUD-01-002, AUD-01-007; parte de AUD-01-003 (fuentes) y de AUD-01-006 (metadatos básicos)

## Objetivo

Que toda página del sitio herede los colores y la tipografía de `DESIGN.md` en ambos modos, con fuentes servidas desde el propio dominio y un layout semántico con sus metadatos básicos.

## Punto de partida

- `index.html` declara siete `@font-face` con WOFF2 en base64 (Big Shoulders Display 600, 800 y 900; Schibsted Grotesk 400, 500, 600 y 700). Cada archivo pesa entre 14 y 26 KB y cubre el alfabeto latino con tildes, ñ, ¿ ¡ y comillas tipográficas: sirven tanto para español como para inglés.
- El modo oscuro de `index.html` no es el oficial: los valores correctos están en `DESIGN.md`, sección 3 (RDA-010).

## Alcance y entregables

- Siete archivos WOFF2 en `public/fonts/`, extraídos de `index.html` sin volver a descargarlos.
- `src/styles/global.css` con `@font-face`, los tokens de `DESIGN.md` (sección 3.1, con `light-dark()`), los valores fijos de los objetos de papel (sección 3.2), la curva `--ease` y las reglas globales (selección de texto, foco con `--acc`, movimiento reducido), expuestos en `@theme` para usarlos como utilidades.
- `src/layouts/BaseLayout.astro` con `lang`, `<title>`, meta descripción, `<link rel="canonical">`, ícono SVG de la bandera, precarga de las dos fuentes del primer pantallazo, enlace «Saltar al contenido», `<main id="contenido">` y el atributo `data-theme`.
- `src/i18n/es.ts` con los textos de interfaz del layout y una función para leerlos; el inglés se agrega en la Épica 03.

## Plan técnico

- Las fuentes se extraen con un script de un solo uso que decodifica los base64 de `index.html`; el script no queda en el repositorio.
- Solo se precargan Schibsted Grotesk 400 y Big Shoulders Display 900 (texto base y titular del hero). Las demás cargan con `font-display: swap`.
- El cambio de modo conserva el comportamiento de la línea base (no se recuerda entre páginas) mientras el desarrollador no decida lo contrario (AUD-01-012).
- El ícono del sitio se arma a partir de `static/img/bandera_valdivia.svg`, en rojo `#dc0000`.
- Estándares: tokens solo en `@theme`, nunca valores sueltos; un solo `h1` por página (lo pone cada página, no el layout).

## Tareas

1. Proponer la rama y esperar la aprobación.
2. Extraer los siete WOFF2 a `public/fonts/` con nombres ASCII (`big-shoulders-display-900.woff2`…).
3. Escribir `@font-face` y los tokens de color, tipografía y movimiento en `src/styles/global.css`, con los valores de `DESIGN.md`.
4. Crear `src/i18n/es.ts` con los textos del layout.
5. Crear `src/layouts/BaseLayout.astro` con los metadatos, el enlace de salto y `<main>`.
6. Crear `public/favicon.svg` a partir de la bandera.
7. Usar el layout en `src/pages/index.astro` con un texto de prueba, compilar y revisar con Playwright en claro y oscuro (`browser_emulate_media`).
8. Escribir la bitácora y actualizar el registro y el índice de auditoría.

## Criterios de aceptación

- [ ] `pnpm build` y `pnpm astro check` sin errores.
- [ ] En la vista previa, `getComputedStyle(document.body).backgroundColor` es `rgb(255, 255, 255)` en modo claro y `rgb(69, 0, 0)` en oscuro.
- [ ] La pestaña de red de Playwright no muestra solicitudes a dominios externos; las fuentes salen de `/fonts/`.
- [ ] El HTML compilado tiene un solo `<main>`, el enlace de salto como primer elemento enfocable, `lang="es-CL"`, canonical `https://turismovaldivia.cl/` y una meta descripción.
- [ ] Ningún archivo de `src/` contiene un color hexadecimal fuera de `src/styles/global.css` (`git grep` sobre `src/`).

## Fuera de alcance

- Componentes de las secciones (01-04 en adelante).
- Open Graph, datos estructurados y sitemap (Épicas 02 y 04).
- Recordar la elección de modo (decisión pendiente).

## Datos requeridos

### Del cliente

- Ninguno.

### Del desarrollador

- Aprobar el texto de la meta descripción de la página de inicio, que el agente propone a partir de la bajada del hero.
