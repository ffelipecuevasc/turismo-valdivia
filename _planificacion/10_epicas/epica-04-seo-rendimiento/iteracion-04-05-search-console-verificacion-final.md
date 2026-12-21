# Iteración 04-05 · Cobertura de Search Console y verificación final

- **Épica:** 04 · SEO y rendimiento 100
- **Estado:** Pendiente
- **Rama sugerida:** sin rama (solo documentación, salvo que Search Console marque algo que corregir)
- **Depende de:** 04-02, 04-03, 04-04 desplegadas
- **Especificación:** —
- **Reglas de negocio:** —
- **RDA relacionadas:** RDA-005
- **Hallazgos que cierra:** AUD-01-006

## Objetivo

Confirmar que Google indexa `/` y `/en/` sin errores de cobertura ni de `hreflang`, y que las dos páginas mantienen 100 en las cuatro categorías.

## Tareas

1. Completar la lista de «Tareas del desarrollador».
2. Corregir lo que Search Console marque, si es código, en esta misma iteración.
3. Revisar el CLS de `#cultura` en Web Analytics (una visita con 0,156 en la línea base). Si se repite, ajustar las métricas de la fuente de respaldo (`size-adjust`) para que el cambio de fuente no mueva el contenido.
4. Registrar las mediciones finales y cerrar la Épica 04 con la propuesta de la 05.

## Tareas del desarrollador

1. En Search Console, inspeccionar `https://turismovaldivia.cl/` y `https://turismovaldivia.cl/en/` y pedir la indexación si no están indexadas; entregar las capturas de **Páginas**, **Sitemaps** y de cada inspección.
2. Medir PageSpeed de las dos páginas en móvil y escritorio y entregar los informes.

## Criterios de aceptación

- [ ] Search Console muestra el sitemap «Correcto» con 2 páginas descubiertas.
- [ ] Las dos páginas están indexadas, o en cola sin errores.
- [ ] Web Analytics sin visitas con CLS «Poor» y con el 90 % o más en «Good».
- [ ] PageSpeed 100 en las cuatro categorías, en móvil y escritorio, en las dos páginas.

## Fuera de alcance

- Páginas nuevas.

## Datos requeridos

### Del cliente

- Ninguno.

### Del desarrollador

- Capturas de Search Console e informes de PageSpeed.
