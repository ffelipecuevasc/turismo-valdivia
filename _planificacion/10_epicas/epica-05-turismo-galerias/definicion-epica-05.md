# Épica 05 · Turismo y galerías

- **Estado:** Pendiente
- **Objetivo:** crear la sección Turismo con una página por ámbito (ríos, humedales, sitios históricos, cervecerías, deportes acuáticos, parques y santuarios, pueblos cercanos y los que se definan), cada una con su galería de fotografías propias, en los dos idiomas y sin perder el 100 de rendimiento.

## Alcance

1. Lista definitiva de ámbitos y lugares (dato pendiente del desarrollador) y modelo de contenido: colecciones de ámbitos, lugares y fotografías con texto alternativo en los dos idiomas.
2. Especificación `spec-galeria.md`: cuadrícula, vista ampliada accesible (teclado, foco, cierre con Escape), carga diferida y comportamiento sin JavaScript.
3. Flujo de trabajo para que el desarrollador agregue fotos (RDA-006): dónde dejarlas, cómo nombrarlas y qué valida la compilación.
4. Página índice de Turismo y una página por ámbito, cada una con su galería, en español e inglés.
5. Enlace desde los sellos de la página de inicio a la página de su ámbito.

## Fuera de alcance

- Islas de React en las galerías (Épica 07, si se justifica).
- Almacenar fotos fuera del repositorio con Cloudflare Images o R2, salvo que el volumen lo exija (RDA nueva).

## Iteraciones

| Iteración | Nombre |
| :-------- | :----- |
| 05-01 | Modelo de contenido de ámbitos, lugares y fotografías |
| 05-02 | Componente de galería según `spec-galeria.md` |
| 05-03 | Página índice de Turismo |
| 05-04 | Primera página de ámbito completa |
| 05-05 | Resto de los ámbitos (se parte según la cantidad de ámbitos y fotos) |

## Decisiones de la épica

- Ninguna todavía; la especificación de la galería se escribe y aprueba al planificar la épica.

## Criterio de término

- Cada ámbito definido tiene su página en los dos idiomas, con galería navegable con teclado.
- PageSpeed Insights 100 en Rendimiento en la página índice y en una página de ámbito representativa, en móvil y escritorio (evidencia del desarrollador).

## Cierre

Al cerrar la épica se escribe `bitacoras/bitacora-05-cierre.md`, con la revisión al cierre. Aquí solo se enlaza.

- **Bitácora de cierre:** —
