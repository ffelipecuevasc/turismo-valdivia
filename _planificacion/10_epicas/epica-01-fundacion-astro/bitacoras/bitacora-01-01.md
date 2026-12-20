# Bitácora 01-01 · Andamiaje seguro con Astro, Tailwind v4 y PNPM

- **Fecha:** 2026-12-20
- **Agente:** Claude Code (Claude Opus 5.5)
- **Rama:** sin rama: el trabajo se entregó como archivo ZIP, a pedido del desarrollador. Rama sugerida: `iteracion/01-01-andamiaje-seguro`
- **Estado final:** En revisión

## Resumen

Se creó a mano el proyecto Astro con TypeScript estricto y Tailwind CSS v4 (sin el asistente interactivo), con PNPM fijado en `packageManager`, Node fijado en `.nvmrc` y las protecciones de RDA-004 en `pnpm-workspace.yaml`. `pnpm-lock.yaml` dejó de ignorarse. La página provisoria compiló con una clase de Tailwind aplicada. El desarrollador pidió completar la épica de una vez, así que las consultas previas (rama, archivos de configuración, dependencias) se resolvieron con los valores sugeridos en RDA-004 y quedan para su revisión.

## Archivos creados o modificados

| Archivo | Cambio |
| :------ | :----- |
| `package.json` | Nuevo: `packageManager: pnpm@12.29.0`, `"type": "module"`, scripts `dev`, `build`, `preview`, `check` y `astro` |
| `pnpm-lock.yaml` | Nuevo, versionado |
| `pnpm-workspace.yaml` | Nuevo: `minimumReleaseAge: 10080` (7 días) y `allowBuilds` solo para `sharp` |
| `.nvmrc` | Nuevo: `26` (Node LTS activa) |
| `astro.config.mjs` | Nuevo: `site`, plugin `@tailwindcss/vite` e i18n con `es` por defecto y sin prefijo |
| `tsconfig.json` | Nuevo: `astro/tsconfigs/strict` |
| `src/styles/global.css` | Nuevo: `@import "tailwindcss"` |
| `src/pages/index.astro` | Nuevo: página provisoria (reemplazada en las iteraciones siguientes) |
| `.gitignore` | Quita `pnpm-lock.yaml`; agrega `.dev.vars*`, `.wrangler/`, `.astro/` y `.playwright-mcp/` |

## Verificación

- `pnpm add astro tailwindcss @tailwindcss/vite` y `pnpm add -D @astrojs/check typescript@^6`: instaló Astro 7.5.1, Tailwind CSS 4.3.5, `@tailwindcss/vite` 4.3.5, `@astrojs/check` 0.9.12 y TypeScript 6.0.3. PNPM informó «Lockfile passes supply-chain policies».
- `pnpm build`: 1 página, sin errores ni advertencias (búsqueda de `warn` y `error` en la salida: 0 coincidencias).
- `pnpm astro check`: 3 archivos, 0 errores, 0 advertencias, 0 sugerencias.
- `git check-ignore pnpm-lock.yaml`: no devuelve nada (código de salida 1). `git status` muestra `?? pnpm-lock.yaml`.
- Clon limpio (copia de `git ls-files -co --exclude-standard`, sin `node_modules`): `pnpm install --frozen-lockfile` terminó con código 0.
- `pnpm preview --port 4331 --host 127.0.0.1` y `curl http://127.0.0.1:4331/`: respuesta 200 de 327 bytes. El CSS compilado contiene la regla de la clase `text-red-600` de la página provisoria.

## Criterios de aceptación

- [x] `pnpm install --frozen-lockfile` termina sin errores en un clon limpio (código 0).
- [x] `pnpm build` y `pnpm astro check` terminan sin errores ni advertencias.
- [x] `pnpm-lock.yaml` aparece en `git status` como archivo nuevo y `git check-ignore pnpm-lock.yaml` no devuelve nada.
- [x] `pnpm-workspace.yaml` declara la lista de dependencias con scripts permitidos (`sharp`) y la antigüedad mínima sugerida en RDA-004 (7 días). La aceptación de RDA-004 sigue pendiente.
- [ ] La vista previa responde en `http://127.0.0.1:4331` (sí, 200) y la clase de Tailwind se ve en la captura de Playwright: no se pudo tomar la captura (ver «No se pudo verificar»).

## Diferencias entre lo planificado y lo encontrado

- El plan suponía que `esbuild` necesitaría permiso para su script de instalación. Astro 7 compila con Rolldown y no instala `esbuild`: PNPM avisó que el permiso no coincidía con ninguna dependencia, así que `allowBuilds` quedó solo con `sharp`.
- La última versión de Astro (7.5.2, publicada el 2026-12-15) no cumplía la antigüedad mínima de 7 días: se instaló 7.5.1, como prevé el riesgo de la iteración.
- `@astrojs/check` 0.9.12 acepta TypeScript 5 o 6; la versión más reciente de TypeScript es la 7, por eso se fijó `typescript@^6`.
- PNPM 12 usa `allowBuilds` (no `onlyBuiltDependencies`) y bloquea con error, por defecto, los scripts de instalación no revisados (`strictDepBuilds`).

## No se pudo verificar

- La captura de Playwright. El entorno donde trabajó el agente no tiene ningún navegador instalado y no permite descargarlo, así que no se pudo usar Playwright MCP. La respuesta de la vista previa se comprobó con `curl`.

## Revisión manual del desarrollador

- Abrir `pnpm preview --port 4331` con Playwright MCP en 360 px para completar el último criterio.

## Decisiones tomadas

- PNPM 12.29.0: la versión más reciente con más de 7 días de publicada al 2026-12-20 (la 12.30.x es del 2026-12-16 y 17).
- Node 26 en `.nvmrc`: es la LTS activa en diciembre de 2026 (v26.15.1). Astro 7.5.1 exige Node 22.23.4 o superior.
- No se creó rama: el desarrollador pidió la épica completa en un ZIP. Los nombres de rama sugeridos quedan en cada bitácora.

## Pendientes y riesgos

- RDA-004 sigue `Propuesta`: el desarrollador debe aceptar los 7 días y Node 26, o pedir otros valores (registro, sección 5).
- Workers Builds de Cloudflare (02-01) debe usar Node 26 y PNPM 12.29.0; si el panel no ofrece Node 26, se revisa en esa iteración.

## Revisión

- **Resultado frente al objetivo:** cumplido. El proyecto compila con PNPM, el archivo de bloqueo se versiona y las protecciones de RDA-004 están activas con los valores sugeridos.
- **Qué aprendimos:** las claves de PNPM cambiaron entre versiones (`allowBuilds` en PNPM 12) y Astro 7 ya no depende de `esbuild`.
- **Qué cambia para lo que sigue:** nada en el orden de las iteraciones.

## Commit sugerido

`Épica 1 - Iteración 01-01: crea el proyecto Astro con TypeScript, Tailwind v4 y PNPM 12, con lockfile versionado y protecciones de RDA-004`
