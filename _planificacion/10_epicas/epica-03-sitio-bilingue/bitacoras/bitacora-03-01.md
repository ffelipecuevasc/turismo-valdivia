# Bitácora 03-01 · Infraestructura i18n y diccionario en inglés

- **Fecha:** 2026-12-21
- **Agente:** Claude Code (Claude Opus 5.5)
- **Rama:** sin rama: el trabajo se entregó como archivo ZIP, a pedido del desarrollador. Rama sugerida: `iteracion/03-01-infraestructura-i18n`
- **Estado final:** En revisión

## Resumen

El proyecto quedó listo para dos idiomas sin cambiar el HTML en español. Astro conoce `en` bajo `/en/`; `src/i18n/en.ts` tiene todas las claves de `es.ts` en inglés de Estados Unidos y se declara con `satisfies Diccionario`, así que una clave faltante o sobrante hace fallar `astro check`. `src/i18n/rutas.ts` es la única tabla de rutas traducidas, y los catorce componentes y páginas leen el idioma de la ruta.

## Archivos creados o modificados

| Archivo | Cambio |
| :------ | :----- |
| `astro.config.mjs` | `locales: ['es', 'en']`, con `es` sin prefijo |
| `src/i18n/en.ts` | Nuevo: diccionario en inglés de Estados Unidos (PENDIENTE_DESARROLLADOR: revisar los textos) |
| `src/i18n/rutas.ts` | Nuevo: `IDIOMAS`, tabla `rutas` (`inicio`, `enviado`, `errorPostal`) y `ruta`, `claveDe`, `rutaEquivalente` |
| `src/i18n/index.ts` | Registra `en` (`en-US`), reexporta las rutas y suma `esIdioma` público y `otroIdioma` |
| `src/i18n/es.ts` | Comentario de cabecera actualizado |
| 12 componentes y 2 páginas | `idiomaDe(Astro.currentLocale)` en vez de `idiomaPorDefecto` o `textos()` sin idioma |

## Verificación

- `pnpm build` y `pnpm astro check` (36 archivos): sin errores.
- Se quitó `layout.saltarAlContenido` de `en.ts`: `astro check` falló con `ts(2741)` en `en.ts` y en `index.ts`; se restituyó.
- Se compiló `main` (`a5c4a46`) aparte y se comparó con esta iteración: `index.html`, `contacto/enviado/` y `contacto/error/` son iguales salvo los hashes de `/_astro/` y la píldora del pie, que es la corrección de 01-04 de la misma entrega.
- Pruebas con `node --test` fuera del repositorio: 5 nuevas del ayudante de rutas (las tres rutas en los dos sentidos, `index.html`, barra final y rutas fuera de la tabla).

## Criterios de aceptación

- [x] Compilación y `astro check` sin errores.
- [x] Una clave faltante hace fallar `astro check`.
- [x] HTML en español igual al de `main` (salvo la corrección del pie).
- [x] Ningún componente elige su idioma con `idiomaPorDefecto`; el único uso que queda es el `x-default` de 03-04 en `BaseLayout.astro`.
- [x] Pruebas del ayudante de rutas.

## Diferencias entre lo planificado y lo encontrado

- `Diccionario` ya era `typeof es` con cadenas anchas (el objeto no usa `as const`), así que no hizo falta un tipo utilitario: `satisfies Diccionario` basta.
- Las anclas de las secciones (`#turismo`, `#contacto`…) conservan su `id` en los dos idiomas: son estructura, no texto visible, y así el script de la navegación y los enlaces no cambian.
- **Comandos prohibidos.** Durante 03-04, para revisar si había formateador disponible, el agente ejecutó `npx --version` y `pnpm exec prettier --version`, que `AGENTS.md` prohíbe. Solo imprimieron versiones y no cambiaron nada; no se repite.

## Revisión

- **Resultado frente al objetivo:** cumplido; falta la revisión de los textos en inglés.
- **Qué aprendimos:** tipar el diccionario por su forma da la paridad de textos gratis.
- **Qué cambia para lo que sigue:** 03-02 usa la tabla de rutas para el selector.

## Commit sugerido

`Épica 3 - Iteración 03-01: agrega el idioma en a Astro, el diccionario en inglés con el mismo tipo que es.ts y la tabla de rutas traducidas`
