# Bitácora 03-03 · Formulario de contacto en inglés

- **Fecha:** 2026-12-21
- **Agente:** Claude Code (Claude Opus 5.5)
- **Rama:** sin rama: el trabajo se entregó como archivo ZIP, a pedido del desarrollador. Rama sugerida: `iteracion/03-03-formulario-ingles`
- **Estado final:** En revisión

## Resumen

La postal funciona en inglés en `/en/`: textos, validación, espera de Turnstile, éxito y errores salen del diccionario en inglés, y el widget de Turnstile se dibuja en inglés. La postal envía un campo oculto `idioma`; `/api/contacto` lo valida y, sin JavaScript, redirige a `/en/contact/sent/` o `/en/contact/error/`. El correo al desarrollador sigue en español y agrega la línea «Idioma».

## Archivos creados o modificados

| Archivo | Cambio |
| :------ | :----- |
| `src/lib/contacto.ts` | Campo `CAMPOS.idioma` |
| `src/lib/contacto-servidor.ts` | `idiomaDelEnvio` (desconocido o ausente → español), rutas de resultado desde `src/i18n/rutas.ts` y línea «Idioma» en el correo; se quitaron `RUTA_ENVIADO` y `RUTA_ERROR` |
| `src/components/FormularioContacto.astro` | Campo oculto `idioma`, `data-idioma` y `language` de Turnstile según la página |
| `src/components/ResultadoEnviado.astro`, `ResultadoError.astro` | Nuevos: páginas de resultado comunes, con enlace de vuelta al inicio del idioma |
| `src/pages/contacto/*.astro`, `src/pages/en/contact/*.astro` | Usan esos componentes |
| `astro.config.mjs` | El filtro del sitemap también excluye `/en/contact/…` |

## Verificación

- Pruebas con `node --test`: 5 nuevas (303 a `/en/contact/error/` y `/en/contact/sent/`, campo trampa en inglés, idiomas `fr`, vacío, `../en` y `EN` tratados como español, correo con «Idioma: inglés» o «Idioma: español»). Las 13 anteriores siguen pasando.
- jsdom sobre `/en/`: 2 pruebas nuevas (validación, espera, éxito, error de envío y de verificación en inglés; Turnstile con `language: 'en'`; el envío lleva `idioma=en`). Las 8 del formulario en español siguen pasando.
- Vista previa local: sin token desde `en` → 303 a `/en/contact/error/`; desde `es` → `/contacto/error/`; campo trampa en `en` → `/en/contact/sent/`; `idioma=fr` → `/contacto/error/`. Las cuatro páginas responden 200 con `noindex`.

## Criterios de aceptación

- [x] Redirecciones sin JavaScript al idioma correcto.
- [x] Un idioma desconocido responde como español.
- [x] Páginas en inglés con `noindex` y fuera del sitemap.
- [x] Mensajes en inglés (jsdom).
- [x] Compilación, `astro check` y pruebas anteriores.

## No se pudo verificar

- El envío real desde `/en/` y el widget de Turnstile en inglés en producción (tarea del desarrollador).

## Revisión

- **Resultado frente al objetivo:** cumplido; falta el correo de prueba desde `/en/`.
- **Qué aprendimos:** validar el idioma contra la lista evita que un valor arbitrario arme una redirección.
- **Qué cambia para lo que sigue:** 03-04 ya no tiene que excluir más rutas del sitemap.

## Commit sugerido

`Épica 3 - Iteración 03-03: postal en inglés con páginas /en/contact/, campo idioma validado en /api/contacto y Turnstile en inglés`
