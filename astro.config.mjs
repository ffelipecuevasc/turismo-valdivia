// @ts-check
import { defineConfig } from 'astro/config';
import cloudflare from '@astrojs/cloudflare';
import sitemap from '@astrojs/sitemap';
import { problemasDePaginas } from './src/lib/paridad.ts';

/**
 * Control de paridad entre idiomas (03-04, RDA-005): la compilación falla si una página publicada
 * no tiene su par en el otro idioma o no está en la tabla de rutas traducidas.
 */
/** @type {import('astro').AstroIntegration} */
const paridadDeIdiomas = {
  name: 'paridad-de-idiomas',
  hooks: {
    'astro:build:done': ({ pages }) => {
      const problemas = problemasDePaginas(pages.map((pagina) => pagina.pathname));
      if (problemas.length > 0) {
        throw new Error(`Páginas sin su par en el otro idioma:\n- ${problemas.join('\n- ')}`);
      }
    },
  },
};
import tailwindcss from '@tailwindcss/vite';

// https://docs.astro.build/en/reference/configuration-reference/
export default defineConfig({
  site: 'https://turismovaldivia.cl',
  integrations: [
    // Sitemap (iteración 02-05). Solo lista páginas públicas: fuera la API y las páginas
    // de resultado del formulario en los dos idiomas, que además llevan `noindex`.
    sitemap({
      // Alternativas `hreflang` en cada URL (03-04): `/` y `/en/` se emparejan por su ruta sin prefijo.
      i18n: { defaultLocale: 'es', locales: { es: 'es-CL', en: 'en-US' } },
      filter: (pagina) => !/\/(api|contacto\/(enviado|error)|en\/contact\/(sent|error))(\/|$)/.test(new URL(pagina).pathname),
    }),
    paridadDeIdiomas,
  ],
  // Salida estática: todas las páginas se prerenderizan. El adaptador de Cloudflare
  // agrega el Worker para las rutas que se marquen con `prerender = false` (RDA-003).
  output: 'static',
  adapter: cloudflare({
    // El Worker no transforma imágenes: `astro:assets` las optimiza en la compilación.
    imageService: 'compile',
  }),
  // El sitio no usa sesiones: así el adaptador no crea un espacio de KV en Cloudflare.
  session: false,
  // Español de Chile por defecto y sin prefijo en la URL (RDA-005).
  // Inglés de Estados Unidos bajo /en/ (Épica 03).
  i18n: {
    defaultLocale: 'es',
    locales: ['es', 'en'],
    routing: {
      prefixDefaultLocale: false,
    },
  },
  vite: {
    plugins: [tailwindcss()],
    build: {
      // El plugin de Cloudflare baja por defecto el CSS a `es2024`, y eso reemplaza `light-dark()`
      // (base de los colores de DESIGN.md) por variables de respaldo. Se fijan los navegadores que ya
      // soportan `light-dark()`, para que el CSS quede igual que antes del adaptador.
      cssTarget: ['chrome123', 'edge123', 'firefox120', 'safari17.5', 'ios17.5'],
    },
  },
});
