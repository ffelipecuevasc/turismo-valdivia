# Iteración 04-04 · Ajustes de rendimiento

- **Épica:** 04 · SEO y rendimiento 100
- **Estado:** En revisión
- **Rama sugerida:** iteracion/04-04-ajustes-rendimiento
- **Depende de:** 03-04
- **Especificación:** —
- **Reglas de negocio:** —
- **RDA relacionadas:** RDA-006
- **Hallazgos que cierra:** —

## Objetivo

Corregir lo que señaló la primera medición de PageSpeed sin bajar de 100: que las fotos de los sellos de Turismo se descarguen al tamaño en que se muestran en móvil.

## Punto de partida

- En móvil, las fotos de los sellos se muestran a unos 144 px de ancho, pero el atributo `sizes` dice `46vw` (190 px en el teléfono de PageSpeed), así que el navegador elige la variante de 480 px (ahorro estimado de 58 KiB).
- El CSS del layout (8,7 KiB) bloquea el primer pintado: 10 ms en escritorio y 80 ms en móvil, estimados.

## Alcance y entregables

- `sizes` de los sellos ajustado al ancho real de la columna en móvil, para el sello destacado y para los demás.
- Revisión del CSS que bloquea el primer pintado: se documenta si conviene o no insertarlo en línea, con la medición.

## Plan técnico

- El ancho de un sello en móvil es la mitad del contenedor menos su margen, el espacio entre sellos, el borde y el relleno: `calc(50vw - 40px)` se acerca sin pasarse; el destacado ocupa dos columnas: `calc(100vw - 60px)`.
- Insertar el CSS en línea (`build.inlineStylesheets`) se mide comparando el peso del HTML; si pasa de unos 15 KB por página, se descarta, porque el CSS en archivo se guarda en caché entre páginas.

## Tareas

1. Proponer la rama y esperar la aprobación.
2. Ajustar `sizes` en `SelloLugar.astro`.
3. Calcular la variante elegida en los anchos de referencia (360, 412 y 768 px, con densidades 1, 2 y 3).
4. Medir el efecto de insertar el CSS en línea y decidir.
5. Escribir la bitácora.

## Tareas del desarrollador

1. Tras el despliegue, medir PageSpeed de `/` y `/en/` en móvil y escritorio y entregar los informes.

## Criterios de aceptación

- [x] En 412 px con densidad 1,75 (el teléfono de PageSpeed), el navegador elige la variante de 320 px para los sellos no destacados.
- [x] En escritorio, las variantes elegidas no cambian.
- [x] La bitácora registra la decisión sobre el CSS con el peso medido.
- [x] `pnpm build` y `pnpm astro check` sin errores.

## Fuera de alcance

- Cambiar las fotos o sus formatos.

## Datos requeridos

### Del cliente

- Ninguno.

### Del desarrollador

- Informes de PageSpeed después del despliegue.
