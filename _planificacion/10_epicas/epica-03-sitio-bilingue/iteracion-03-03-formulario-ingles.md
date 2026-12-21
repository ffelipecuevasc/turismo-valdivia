# Iteración 03-03 · Formulario de contacto en inglés

- **Épica:** 03 · Sitio bilingüe
- **Estado:** En revisión
- **Rama sugerida:** iteracion/03-03-formulario-ingles
- **Depende de:** 03-02
- **Especificación:** spec-formulario-contacto.md (CA-05, CA-07, CA-08, CA-11 en inglés)
- **Reglas de negocio:** —
- **RDA relacionadas:** RDA-005, RDA-007, RDA-011
- **Hallazgos que cierra:** —

## Objetivo

Que una persona en `/en/` escriba y envíe la postal en inglés, vea los errores y las confirmaciones en inglés, y que sin JavaScript termine en las páginas en inglés.

## Alcance y entregables

- `src/pages/en/contact/sent.astro` y `src/pages/en/contact/error.astro`, prerenderizadas y con `noindex`, como sus pares en español.
- Campo oculto `idioma` en la postal. `/api/contacto` lo valida contra la lista de idiomas (si no es válido, usa español) y redirige a la página del idioma correcto.
- Turnstile con `language` según la página.
- El correo al desarrollador sigue en español e indica el idioma en que escribió la persona.
- Sitemap: las páginas `/en/contact/…` quedan fuera, como las de español.

## Plan técnico

- `procesarContacto` recibe las rutas de resultado desde el ayudante de rutas de 03-01, en vez de las constantes `RUTA_ENVIADO` y `RUTA_ERROR`.
- Los textos del formulario ya salen del diccionario por atributos `data-*`; solo cambia el idioma de la página.
- Se amplían las pruebas de `contacto-servidor` (idioma válido, inválido y ausente) y las de jsdom del formulario en `/en/`.

## Tareas

1. Proponer la rama y esperar la aprobación.
2. Agregar el campo `idioma` y la lectura en el servidor, con sus pruebas.
3. Crear las dos páginas en inglés.
4. Pasar el idioma a Turnstile.
5. Ajustar el filtro del sitemap.
6. Probar en la vista previa local los envíos sin JavaScript en los dos idiomas.
7. Escribir la bitácora.

## Tareas del desarrollador

1. Tras el despliegue, enviar una postal desde `https://turismovaldivia.cl/en/#contacto` (las anclas conservan su `id` en los dos idiomas) y entregar el correo recibido.

## Criterios de aceptación

- [x] Vista previa local: sin JavaScript, un envío desde `/en/` sin token termina en 303 a `/en/contact/error/`; desde `/`, en `/contacto/error/`.
- [x] Un `idioma` desconocido no rompe la ruta: responde como español (prueba).
- [x] Las dos páginas en inglés tienen `noindex` y no aparecen en el sitemap.
- [x] jsdom: en `/en/` los mensajes de validación, espera, éxito y error están en inglés.
- [x] `pnpm build` y `pnpm astro check` sin errores; todas las pruebas anteriores siguen pasando.

## Fuera de alcance

- Traducir el correo que recibe el desarrollador.

## Datos requeridos

### Del cliente

- Ninguno.

### Del desarrollador

- El correo de prueba enviado desde `/en/`.
