# Iteración 04-01 · Medición de la línea base de producción

- **Épica:** 04 · SEO y rendimiento 100
- **Estado:** En revisión
- **Rama sugerida:** sin rama (solo documentación)
- **Depende de:** 03-04 desplegada en producción
- **Especificación:** —
- **Reglas de negocio:** —
- **RDA relacionadas:** RDA-003, RDA-008
- **Hallazgos que cierra:** —

## Objetivo

Registrar la línea base de producción de `/` y `/en/` (PageSpeed Insights en móvil y escritorio, Core Web Vitals de Web Analytics y cobertura de Search Console) antes de cambiar nada en la Épica 04.

## Decisiones del desarrollador

- 2026-12-21: la línea base se registra en la bitácora de esta iteración y en el registro, no en un documento nuevo (`linea-base-produccion.md` no se crea).

## Tareas

1. Completar la lista de «Tareas del desarrollador».
2. Registrar en la bitácora las cuatro puntuaciones y FCP, LCP, TBT, CLS y Speed Index de cada página y dispositivo, y las observaciones del informe que no restan puntos.
3. Actualizar el registro y la definición de la épica.

## Tareas del desarrollador

1. Con la Épica 03 desplegada, medir en `https://pagespeed.web.dev/` las URL `https://turismovaldivia.cl/` y `https://turismovaldivia.cl/en/`, en móvil y escritorio, y entregar los cuatro informes en PDF.
2. Entregar la captura de **Web Analytics › Core web vitals** de los últimos 7 días.
3. Entregar las capturas de Search Console **Páginas** y **Sitemaps**.

## Criterios de aceptación

- [x] La bitácora tiene una tabla con las cuatro puntuaciones y las cinco métricas para `/` y `/en/`, en móvil y escritorio, con la fecha y la versión de Lighthouse.
- [x] La bitácora anota el estado del sitemap y de la cobertura en Search Console.

## Fuera de alcance

- Cualquier cambio de código.

## Datos requeridos

### Del cliente

- Ninguno.

### Del desarrollador

- Informes de PageSpeed, captura de Web Analytics y capturas de Search Console.
