# Épica 04 · SEO y rendimiento 100

- **Estado:** En curso
- **Objetivo:** que cada página publicada, en los dos idiomas, obtenga 100 en Rendimiento, Accesibilidad, Prácticas recomendadas y SEO de PageSpeed Insights en móvil y escritorio, y que Google indexe todas sus versiones.

## Alcance

1. Línea base de producción: medición real de PageSpeed Insights y Core Web Vitals de cada página e idioma, registrada en la bitácora de 04-01 (decisión del 2026-12-21: no se crea `linea-base-produccion.md`).
2. Open Graph y tarjetas para redes, con imagen por página y por idioma.
3. Datos estructurados (JSON-LD) adecuados a una guía turística, sin declarar al sitio como organismo oficial.
4. Optimizaciones hasta llegar a 100: imagen del hero, fuentes, CSS crítico, scripts y el efecto de Web Analytics.
5. Revisión de cobertura en Search Console y corrección de lo que marque.

## Fuera de alcance

- Páginas nuevas (Épicas 05 y 06) y el presupuesto de rendimiento de las islas de React (Épica 07).

## Iteraciones

| Iteración | Nombre |
| :-------- | :----- |
| 04-01 | [Medición de la línea base de producción](iteracion-04-01-linea-base-produccion.md) |
| 04-02 | [Open Graph y metadatos completos por idioma](iteracion-04-02-open-graph.md) |
| 04-03 | [Datos estructurados](iteracion-04-03-datos-estructurados.md) |
| 04-04 | [Ajustes de rendimiento](iteracion-04-04-ajustes-rendimiento.md) |
| 04-05 | [Cobertura de Search Console y verificación final](iteracion-04-05-search-console-verificacion-final.md) |

Revisión al cierre de la Épica 03 (aprobada el 2026-12-21): la primera medición ya dio 100, así que 04-04 corrige lo que señaló el informe en vez de «optimizar hasta 100», y la línea base va en la bitácora de 04-01 en vez de un documento nuevo.

## Decisiones de la épica

- AUD-01-006 se cierra en esta épica.
- Las mediciones de PageSpeed Insights sobre producción son evidencia del desarrollador, salvo que se acuerde un script que consulte la API de PageSpeed con una RDA.

## Criterio de término

- PageSpeed Insights 100 en las cuatro categorías, en móvil y escritorio, para cada página e idioma publicados (evidencia del desarrollador, registrada en las bitácoras de 04-01 y 04-05).
- Search Console sin errores de cobertura ni de `hreflang`.

## Cierre

Al cerrar la épica se escribe `bitacoras/bitacora-04-cierre.md`, con la revisión al cierre. Aquí solo se enlaza.

- **Bitácora de cierre:** —
