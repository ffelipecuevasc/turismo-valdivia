import { es, type Diccionario } from './es';

/** Idiomas publicados. El inglés (`en`, código `en-US`) se agrega en la Épica 03 (RDA-005). */
const idiomas = {
  es: { codigo: 'es-CL', textos: es },
} as const satisfies Record<string, { codigo: string; textos: Diccionario }>;

export type Idioma = keyof typeof idiomas;

export const idiomaPorDefecto: Idioma = 'es';

function esIdioma(valor: string | undefined): valor is Idioma {
  return valor !== undefined && valor in idiomas;
}

/** Normaliza el idioma de la ruta (`Astro.currentLocale`) y vuelve al idioma por defecto si no existe. */
export function idiomaDe(valor: string | undefined): Idioma {
  return esIdioma(valor) ? valor : idiomaPorDefecto;
}

/** Textos de interfaz del idioma. */
export function textos(idioma: Idioma = idiomaPorDefecto): Diccionario {
  return idiomas[idioma].textos;
}

/** Código BCP 47 para `lang` y `hreflang` (`es-CL`). */
export function codigoIdioma(idioma: Idioma = idiomaPorDefecto): string {
  return idiomas[idioma].codigo;
}

/** Reemplaza marcadores `{nombre}` de un texto del diccionario. */
export function completar(texto: string, valores: Record<string, string | number>): string {
  return texto.replace(/\{(\w+)\}/g, (marcador, clave: string) =>
    clave in valores ? String(valores[clave]) : marcador,
  );
}
