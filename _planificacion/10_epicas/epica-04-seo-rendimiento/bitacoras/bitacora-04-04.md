# Bitácora 04-04 · Ajustes de rendimiento

- **Fecha:** 2026-12-21
- **Agente:** Claude Code (Claude Opus 5.5)
- **Rama:** sin rama: el trabajo se entregó como archivo ZIP, a pedido del desarrollador. Rama sugerida: `iteracion/04-04-ajustes-rendimiento`
- **Estado final:** En revisión

## Resumen

Las fotos de los sellos de Turismo declaran en móvil el ancho real de su columna, así que el teléfono de PageSpeed baja la variante de 320 px en vez de la de 480 px. El CSS del layout se queda en un archivo aparte: insertarlo en línea agregaría 36,7 KB a cada página y perdería la caché entre `/` y `/en/`.

## Archivos creados o modificados

| Archivo | Cambio |
| :------ | :----- |
| `src/components/turismo/SelloLugar.astro` | `sizes`: `calc(50vw - 40px)` para los sellos y `calc(100vw - 60px)` para el destacado bajo 901 px; en escritorio sigue igual |

## Verificación

Variante que elige el navegador (la menor que cubre `sizes` × densidad; variantes de 320, 480, 640 y 960 px):

| Pantalla | Sello, antes | Sello, ahora | Destacado, antes | Destacado, ahora |
| :------- | :----------- | :----------- | :--------------- | :--------------- |
| 412 px × 1,75 (PageSpeed) | 480 | 320 | 960 | 640 |
| 360 px × 3 | 640 | 480 | 960 | 960 |
| 768 px × 2 | 960 | 960 | 960 | 960 |
| Escritorio (≥ 901 px) | sin cambio | sin cambio | sin cambio | sin cambio |

- El ancho declarado nunca queda bajo el que se muestra: en 360 px la foto mide unos 133 px y `sizes` da 140 px; en 412 px, 159 y 166 px; en 900 px, 384 y 410 px.
- CSS en línea: el archivo pesa 36 730 bytes (8 110 comprimido). Insertarlo pasaría `index.html` de 55 244 a unos 92 000 bytes y se repetiría en cada página; el ahorro estimado era de 10 ms en escritorio y 80 ms en móvil, con la puntuación ya en 100. Se descarta.
- `pnpm build` y `pnpm astro check`: sin errores.

## No se pudo verificar

- La nueva medición de PageSpeed (evidencia del desarrollador después del despliegue).

## Revisión

- **Resultado frente al objetivo:** cumplido en el código.
- **Qué aprendimos:** `sizes` en `vw` sin restar márgenes sobreestima mucho en columnas angostas.
- **Qué cambia para lo que sigue:** las galerías de la Épica 05 calculan `sizes` con la misma fórmula.

## Commit sugerido

`Épica 4 - Iteración 04-04: sizes de las fotos de los sellos según el ancho real de la columna en móvil`
