/**
 * Rutas traducidas (RDA-005). Única fuente de las rutas de cada página en los dos idiomas:
 * la usan el selector de idioma, las páginas del formulario, `hreflang` y el control de paridad.
 * El español va sin prefijo y el inglés bajo `/en/`. Las secciones de la página de inicio son anclas
 * con el mismo `id` en los dos idiomas.
 */
export const IDIOMAS = ['es', 'en'] as const;
export type Idioma = (typeof IDIOMAS)[number];

export const rutas = {
  inicio: { es: '/', en: '/en/' },
  enviado: { es: '/contacto/enviado/', en: '/en/contact/sent/' },
  errorPostal: { es: '/contacto/error/', en: '/en/contact/error/' },
} as const satisfies Record<string, Record<Idioma, string>>;

export type ClaveRuta = keyof typeof rutas;

/** Ruta de una página en un idioma. */
export function ruta(clave: ClaveRuta, idioma: Idioma): string {
  return rutas[clave][idioma];
}

/** Normaliza una ruta para compararla: con barra final y sin `index.html`. */
function normalizar(pathname: string): string {
  const sinIndice = pathname.replace(/index\.html$/, '');
  return sinIndice.endsWith('/') ? sinIndice : `${sinIndice}/`;
}

/** Clave de la página que corresponde a una ruta, en cualquier idioma; `undefined` si no está en la tabla. */
export function claveDe(pathname: string): ClaveRuta | undefined {
  const buscada = normalizar(pathname);
  return (Object.keys(rutas) as ClaveRuta[]).find((clave) =>
    IDIOMAS.some((idioma) => rutas[clave][idioma] === buscada),
  );
}

/** Ruta equivalente en otro idioma; `undefined` si la página no está en la tabla. */
export function rutaEquivalente(pathname: string, idioma: Idioma): string | undefined {
  const clave = claveDe(pathname);
  return clave ? rutas[clave][idioma] : undefined;
}
