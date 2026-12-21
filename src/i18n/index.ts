import { es, type Diccionario } from './es';
import { en } from './en';
import { IDIOMAS, type Idioma } from './rutas';

export type { Idioma } from './rutas';
export { ruta, rutaEquivalente, claveDe, IDIOMAS } from './rutas';

/** Idiomas publicados (RDA-005): español de Chile sin prefijo e inglés de Estados Unidos bajo /en/. */
const idiomas = {
  es: { codigo: 'es-CL', textos: es },
  en: { codigo: 'en-US', textos: en },
} as const satisfies Record<Idioma, { codigo: string; textos: Diccionario }>;

export const idiomaPorDefecto: Idioma = 'es';

export function esIdioma(valor: string | undefined | null): valor is Idioma {
  return typeof valor === 'string' && (IDIOMAS as readonly string[]).includes(valor);
}

/** Normaliza el idioma de la ruta (`Astro.currentLocale`) y vuelve al idioma por defecto si no existe. */
export function idiomaDe(valor: string | undefined): Idioma {
  return esIdioma(valor) ? valor : idiomaPorDefecto;
}

/** El otro idioma publicado (el sitio tiene dos). */
export function otroIdioma(idioma: Idioma): Idioma {
  return idioma === 'es' ? 'en' : 'es';
}

/** Textos de interfaz del idioma. */
export function textos(idioma: Idioma = idiomaPorDefecto): Diccionario {
  return idiomas[idioma].textos;
}

/** Código BCP 47 para `lang` y `hreflang` (`es-CL`, `en-US`). */
export function codigoIdioma(idioma: Idioma = idiomaPorDefecto): string {
  return idiomas[idioma].codigo;
}

/** Reemplaza marcadores `{nombre}` de un texto del diccionario. */
export function completar(texto: string, valores: Record<string, string | number>): string {
  return texto.replace(/\{(\w+)\}/g, (marcador, clave: string) =>
    clave in valores ? String(valores[clave]) : marcador,
  );
}
