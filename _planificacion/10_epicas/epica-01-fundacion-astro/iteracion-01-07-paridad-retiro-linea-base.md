# Iteración 01-07 · Paridad con `DESIGN.md` y retiro de la línea base

- **Épica:** 01 · Fundación en Astro
- **Estado:** En revisión
- **Rama sugerida:** iteracion/01-07-paridad-retiro-linea-base
- **Depende de:** 01-05, 01-06
- **Especificación:** —
- **Reglas de negocio:** —
- **RDA relacionadas:** RDA-002, RDA-010
- **Hallazgos que cierra:** AUD-01-003 (verificación final)

## Objetivo

Comprobar que la página de inicio en Astro cumple `DESIGN.md` en todos sus anchos y modos, medir su peso frente a la línea base y retirar el `index.html` monolítico.

## Alcance y entregables

- Un informe en la bitácora con capturas de Playwright en 360, 820, 1000 y 1440 px, en claro y oscuro, y la lista de diferencias con `DESIGN.md` (corregidas o registradas).
- El peso del HTML, el CSS, el JavaScript y las imágenes del primer pantallazo, comparado con los 958 KB de la línea base.
- `index.html` de la raíz eliminado.

## Tareas

1. Proponer la rama y esperar la aprobación.
2. Recorrer `DESIGN.md` sección por sección (color, tipografía, layout, componentes, responsive, movimiento y accesibilidad) contra la vista previa, con capturas y `getComputedStyle`.
3. Corregir las diferencias que sean errores de implementación; registrar como propuesta las que parezcan mejoras al diseño.
4. Medir con `browser_network_requests` el peso transferido en 360 px y en 1440 px.
5. Comprobar con Playwright la navegación completa con teclado y que la página no tenga desbordes horizontales en 360 px (`scrollWidth` igual al ancho de la ventana).
6. Eliminar `index.html` de la raíz (consulta previa).
7. Escribir la bitácora con el informe y actualizar el registro y el índice de auditoría.

## Criterios de aceptación

- [ ] Cada sección de `DESIGN.md` tiene en la bitácora su resultado: cumple, corregido o diferencia registrada.
- [ ] En 360 px, la página de inicio transfiere menos de 400 KB hasta el primer pantallazo (HTML, CSS, fuentes precargadas y la imagen del hero).
- [ ] La consola de Playwright no muestra errores ni advertencias en la carga ni al usar los sellos, el menú y el formulario.
- [ ] `index.html` ya no está en el árbol de trabajo y `pnpm build` sigue sin errores.

## Fuera de alcance

- La medición con PageSpeed Insights sobre producción (Épica 04): aquí solo se mide el peso en la vista previa local.

## Datos requeridos

### Del cliente

- Ninguno.

### Del desarrollador

- Revisar el informe de paridad y decidir sobre las diferencias registradas.
