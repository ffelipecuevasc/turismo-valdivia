// @ts-check
import { defineConfig } from 'astro/config';
import cloudflare from '@astrojs/cloudflare';
import sitemap from '@astrojs/sitemap';
import tailwindcss from '@tailwindcss/vite';

// https://docs.astro.build/en/reference/configuration-reference/
export default defineConfig({
  site: 'https://turismovaldivia.cl',
  integrations: [
    // Sitemap (iteración 02-05). Solo lista páginas públicas: fuera la API y las páginas
    // de resultado del formulario, que además llevan `noindex`.
    sitemap({
      filter: (pagina) => !/\/(api|contacto\/(enviado|error))(\/|$)/.test(new URL(pagina).pathname),
    }),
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
  // El inglés de Estados Unidos (`en`, bajo /en/) se agrega en la Épica 03.
  i18n: {
    defaultLocale: 'es',
    locales: ['es'],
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
