# Iteración 04-03 · Datos estructurados

- **Épica:** 04 · SEO y rendimiento 100
- **Estado:** En revisión
- **Rama sugerida:** iteracion/04-03-datos-estructurados
- **Depende de:** 03-04
- **Especificación:** —
- **Reglas de negocio:** —
- **RDA relacionadas:** RDA-005
- **Hallazgos que cierra:** parte de AUD-01-006 (datos estructurados)

## Objetivo

Describir a los buscadores, en cada idioma, el sitio (`WebSite`) y la ciudad como destino (`TouristDestination`) con sus cinco atracciones, sin presentar el sitio como organismo oficial.

## Alcance y entregables

- Un bloque JSON-LD en `/` y `/en/` con un `@graph`: `WebSite` (nombre, URL, idioma y descripción) y `TouristDestination` (nombre, descripción, coordenadas, región y `includesAttraction` con los cinco lugares de la colección).
- Textos tomados del diccionario y de las colecciones de cada idioma, sin duplicarlos.

## Plan técnico

- Un componente `DatosEstructurados.astro` en la página de inicio, con `JSON.stringify` y los `<` escapados.
- Las coordenadas son las del hero (39°49′ S, 73°14′ O): −39,8167 y −73,2333.
- Sin `Organization`, `GovernmentOrganization`, valoraciones ni precios.

## Tareas

1. Proponer la rama y esperar la aprobación.
2. Agregar el nombre del sitio al diccionario.
3. Crear el componente y ubicarlo en la página de inicio.
4. Compilar, validar que el JSON se lea y probarlo fuera del repositorio.
5. Escribir la bitácora.

## Tareas del desarrollador

1. Tras el despliegue, pasar `/` y `/en/` por el validador de schema.org (`https://validator.schema.org/`, pestaña «Obtener URL») y entregar las capturas. La prueba de resultados enriquecidos de Google no sirve aquí: no lista `WebSite` ni `TouristDestination` porque no generan resultados enriquecidos.
   - **Respuesta (2026-12-21):** la prueba de resultados enriquecidos rastreó las dos páginas y dijo «No se ha detectado ningún elemento», como se esperaba. Falta el validador de schema.org.

## Criterios de aceptación

- [x] `/` y `/en/` tienen un único `<script type="application/ld+json">` que se puede leer como JSON, con `WebSite` y `TouristDestination` en el idioma de la página.
- [x] `includesAttraction` lista los cinco lugares con su nombre y descripción del idioma.
- [x] Ningún tipo presenta el sitio como organismo oficial.
- [x] `pnpm build` y `pnpm astro check` sin errores.

## Fuera de alcance

- Datos estructurados de las páginas futuras (Épicas 05 y 06).

## Datos requeridos

### Del cliente

- Ninguno.

### Del desarrollador

- Capturas del validador después del despliegue.
