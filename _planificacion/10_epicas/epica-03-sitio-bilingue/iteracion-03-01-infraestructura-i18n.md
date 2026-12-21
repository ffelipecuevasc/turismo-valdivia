# Iteración 03-01 · Infraestructura i18n y diccionario en inglés

- **Épica:** 03 · Sitio bilingüe
- **Estado:** En revisión
- **Rama sugerida:** iteracion/03-01-infraestructura-i18n
- **Depende de:** 02-05
- **Especificación:** —
- **Reglas de negocio:** —
- **RDA relacionadas:** RDA-005
- **Hallazgos que cierra:** —

## Objetivo

Dejar el proyecto listo para dos idiomas: `en` en el enrutamiento de Astro, el diccionario `en.ts` completo y con el mismo tipo que `es.ts`, y los componentes leyendo el idioma de la página. No se publica ninguna página nueva.

## Punto de partida

- `src/i18n/index.ts` ya registra los idiomas en un objeto (`es: { codigo: 'es-CL', textos: es }`) y expone `idiomaDe`, `textos` y `codigoIdioma`.
- `Diccionario` es `typeof es`: hoy sus tipos son las cadenas de `es`, así que `en` debe tiparse con una forma que solo exija las mismas claves.
- Catorce archivos de `src/components`, `src/pages` y `src/layouts` usan `idiomaPorDefecto` en vez del idioma de la página.
- Las colecciones ya separan las entradas por carpeta de idioma (`src/content/lugares/es/`, `src/content/platos/es/`).

## Alcance y entregables

- `astro.config.mjs`: `locales: ['es', 'en']`, con `es` por defecto sin prefijo y `en` bajo `/en/`.
- `src/i18n/en.ts` en inglés de Estados Unidos, con todas las claves de `es.ts`, redactado por el agente para la revisión del desarrollador.
- Tipo `Diccionario` que exige las mismas claves y formas en los dos idiomas: si falta una clave en inglés, `pnpm astro check` falla.
- Ayudante `rutaEn(idioma, ruta)` (o equivalente) con la tabla de rutas traducidas: `/` ↔ `/en/`, `/contacto/enviado/` ↔ `/en/contact/sent/`, `/contacto/error/` ↔ `/en/contact/error/`.
- Los componentes toman el idioma de `Astro.currentLocale` (con `idiomaDe`) en vez de `idiomaPorDefecto`.

## Decisiones del desarrollador

- 2026-12-21: RDA-005 aceptada: rutas en inglés `/en/`, `/en/contact/sent/` y `/en/contact/error/`; el agente redacta el inglés de Estados Unidos y el desarrollador lo revisa.

## Plan técnico

- El tipo del diccionario se deriva de `es` cambiando cada cadena literal por `string` (un tipo utilitario de pocas líneas); `en` se declara con `satisfies Diccionario`. Sin bibliotecas de i18n.
- Los meses cortos, las etiquetas `aria-*`, los textos alternativos que viven en el diccionario y los mensajes de error del formulario también se traducen aquí.
- El ayudante de rutas vive en `src/i18n/` y es la única fuente de las rutas traducidas: el selector (03-02), las páginas del formulario (03-03) y `hreflang` (03-04) lo usan.
- Sin páginas en `src/pages/en/` todavía: el HTML en español compilado debe quedar idéntico al de hoy.
- Pruebas fuera del repositorio con `node --test` para el ayudante de rutas, como en 02-04.

## Tareas

1. Proponer la rama y esperar la aprobación.
2. Agregar `en` al enrutamiento i18n de `astro.config.mjs`.
3. Ajustar el tipo `Diccionario` y registrar `en` en `src/i18n/index.ts` con el código `en-US`.
4. Redactar `src/i18n/en.ts` con todas las claves.
5. Crear el ayudante de rutas traducidas con sus pruebas.
6. Cambiar los componentes, el layout y las páginas para que lean el idioma de la página.
7. Compilar, comparar el HTML en español con el de `main` y escribir la bitácora.

## Criterios de aceptación

- [x] `pnpm build` y `pnpm astro check` sin errores.
- [x] Quitar una clave de `en.ts` hace fallar `pnpm astro check` (se prueba y se revierte).
- [x] `dist/client/index.html` y las dos páginas del formulario en español son iguales a las de `main`, salvo los hashes de los recursos (`diff` documentado en la bitácora).
- [x] `git grep -n idiomaPorDefecto -- src/components src/pages src/layouts` solo devuelve el `x-default` de `BaseLayout.astro` (03-04); ningún componente elige su idioma con él.
- [x] Las pruebas del ayudante de rutas pasan en los dos sentidos para las tres rutas.

## Riesgos

- Un texto en inglés mal redactado llega a producción en 03-02: por eso el diccionario se revisa en esta iteración, antes de publicarse.

## Fuera de alcance

- Publicar páginas en inglés y el selector de idioma (03-02).
- Las entradas en inglés de las colecciones (03-02).

## Datos requeridos

### Del cliente

- Ninguno.

### Del desarrollador

- Revisión de los textos de `en.ts`.
