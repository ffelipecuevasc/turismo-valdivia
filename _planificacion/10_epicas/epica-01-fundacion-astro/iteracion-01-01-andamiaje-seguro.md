# Iteración 01-01 · Andamiaje seguro con Astro, Tailwind v4 y PNPM

- **Épica:** 01 · Fundación en Astro
- **Estado:** En revisión
- **Rama sugerida:** iteracion/01-01-andamiaje-seguro
- **Depende de:** —
- **Especificación:** —
- **Reglas de negocio:** —
- **RDA relacionadas:** RDA-002, RDA-004
- **Hallazgos que cierra:** AUD-01-001

## Objetivo

Dejar un proyecto Astro con TypeScript y Tailwind CSS v4 que compila con PNPM, con el archivo de bloqueo versionado y las protecciones de la cadena de suministro de RDA-004 activas.

## Punto de partida

- El repositorio solo tiene `index.html`, `DESIGN.md`, `.gitignore` y `static/img/`. No hay `package.json`.
- `.gitignore` ignora `pnpm-lock.yaml`, `package-lock.json` y `yarn.lock` (AUD-01-001).
- `index.html` sigue en la raíz durante toda la épica como referencia; no se mueve ni se borra en esta iteración.

## Alcance y entregables

- `package.json` con `packageManager` (PNPM fijado), `"type": "module"` y los scripts `dev`, `build`, `preview` y `astro`.
- `pnpm-lock.yaml` versionado.
- `pnpm-workspace.yaml` con la lista de dependencias que pueden ejecutar scripts de instalación y la antigüedad mínima de las versiones.
- `.nvmrc` con la versión LTS de Node.
- `astro.config.mjs` con `site: 'https://turismovaldivia.cl'`, el plugin `@tailwindcss/vite` y la configuración i18n con `es` por defecto, sin prefijo (el inglés se activa en la Épica 03).
- `tsconfig.json` estricto de Astro, `src/styles/global.css` con `@import "tailwindcss";` y una página `src/pages/index.astro` provisoria que compila.
- `.gitignore` corregido.

## Decisiones del desarrollador

- 2026-12-14: PNPM es el único gestor; `npm`, `yarn`, `npx`, `pnpm dlx` y `pnpm exec` no se usan (RDA-004).
- 2026-12-14: Tailwind v4 sin `tailwind.config.js`; los tokens van en `@theme` (RDA-002).

## Plan técnico

- El proyecto se crea a mano, sin el asistente interactivo de Astro (que se ejecuta con `pnpm create`, equivalente a `pnpm dlx`): se escriben los archivos y se instalan `astro`, `tailwindcss`, `@tailwindcss/vite` y `@astrojs/check` con `pnpm add` (requiere consulta).
- En `pnpm-workspace.yaml`, solo se permiten scripts de instalación a las dependencias que los necesitan para compilar (típicamente `esbuild` y `sharp`); el resto queda bloqueado. La antigüedad mínima se configura con la clave que corresponda a la versión de PNPM fijada, con el valor que acepte el desarrollador en RDA-004.
- `.gitignore`: se quita `pnpm-lock.yaml`; se mantienen ignorados `package-lock.json` y `yarn.lock` para que un archivo de bloqueo ajeno no llegue al repositorio; se agregan `.astro/`, `.wrangler/`, `.dev.vars*` y `.playwright-mcp/`.
- Estándares que aplican: TypeScript estricto, sin dependencias que no se usen en esta iteración.

## Tareas

1. Proponer la rama y esperar la aprobación.
2. Crear `package.json`, `.nvmrc` y `pnpm-workspace.yaml` con la configuración de RDA-004 (consulta previa: son archivos de configuración de la raíz).
3. Instalar las dependencias del alcance con `pnpm add` (consulta previa) y aprobar solo los scripts de instalación necesarios.
4. Crear `astro.config.mjs`, `tsconfig.json`, `src/styles/global.css` y `src/pages/index.astro` provisoria.
5. Corregir `.gitignore` (consulta previa).
6. Ejecutar `pnpm build`, `pnpm astro check` y `pnpm preview --port 4331`, y abrir la vista previa con Playwright.
7. Escribir la bitácora y actualizar el registro y el índice de auditoría.

## Tareas del desarrollador

1. Aceptar RDA-004 y fijar el número de días de antigüedad mínima.
2. Confirmar la versión LTS de Node para `.nvmrc`.

## Criterios de aceptación

- [ ] `pnpm install --frozen-lockfile` termina sin errores en un clon limpio.
- [ ] `pnpm build` y `pnpm astro check` terminan sin errores ni advertencias.
- [ ] `pnpm-lock.yaml` aparece en `git status` como archivo nuevo para versionar, y `git check-ignore pnpm-lock.yaml` no devuelve nada.
- [ ] `pnpm-workspace.yaml` declara la lista de dependencias con scripts permitidos y la antigüedad mínima acordada.
- [ ] La vista previa responde en `http://127.0.0.1:4331` y una clase de Tailwind aplicada en la página provisoria se ve en la captura de Playwright.

## Riesgos

- Una dependencia que necesita compilar algo al instalarse queda bloqueada y el error aparece recién al compilar imágenes: se detecta con `pnpm build` y se aprueba de forma explícita.
- Una antigüedad mínima alta puede impedir instalar la última versión de Astro: se registra en la bitácora la versión instalada.

## Fuera de alcance

- Tokens, fuentes, componentes e imágenes (01-02 en adelante).
- El adaptador de Cloudflare y `wrangler.jsonc` (02-01).
- Prettier u otras herramientas de formato (decisión pendiente).

## Datos requeridos

### Del cliente

- Ninguno.

### Del desarrollador

- Antigüedad mínima de las versiones (RDA-004) y versión de Node.
