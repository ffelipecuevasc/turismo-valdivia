// @ts-check
import { defineConfig } from 'astro/config';
import tailwindcss from '@tailwindcss/vite';

// https://docs.astro.build/en/reference/configuration-reference/
export default defineConfig({
  site: 'https://turismovaldivia.cl',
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
  },
});
