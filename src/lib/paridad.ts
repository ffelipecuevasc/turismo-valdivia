/**
 * Paridad entre idiomas (Épica 03, RDA-005): cada entrada de una colección existe en los dos idiomas,
 * con el mismo nombre de archivo (`es/kuchen`, `en/kuchen`). Sin dependencias de Astro, para probarla aparte.
 */
import { IDIOMAS, claveDe, rutas } from '../i18n/rutas';

/** Devuelve los faltantes como `en/kuchen`; vacío si todos los identificadores tienen su par. */
export function faltantesPorIdioma(ids: readonly string[]): string[] {
  const porIdioma = new Map<string, Set<string>>(IDIOMAS.map((idioma) => [idioma, new Set<string>()]));
  for (const id of ids) {
    const [idioma, ...resto] = id.split('/');
    porIdioma.get(idioma)?.add(resto.join('/'));
  }
  const todos = new Set([...porIdioma.values()].flatMap((nombres) => [...nombres]));
  return IDIOMAS.flatMap((idioma) =>
    [...todos].filter((nombre) => !porIdioma.get(idioma)?.has(nombre)).map((nombre) => `${idioma}/${nombre}`),
  ).sort();
}

/** Lanza un error que nombra la colección y las entradas faltantes. */
export function exigirParidad(coleccion: string, ids: readonly string[]): void {
  const faltan = faltantesPorIdioma(ids);
  if (faltan.length > 0) {
    throw new Error(`La colección «${coleccion}» no tiene estas entradas: ${faltan.join(', ')} (RDA-005).`);
  }
}

/**
 * Control de páginas (03-04): cada página prerenderizada está en la tabla de rutas y cada ruta de la tabla
 * existe en los dos idiomas. Recibe las rutas compiladas (`/`, `/en/`, …) y devuelve los problemas.
 */
export function problemasDePaginas(compiladas: readonly string[]): string[] {
  const normalizar = (ruta: string) => (`/${ruta}`.replace(/\/{2,}/g, '/').replace(/\/?$/, '/'));
  const existentes = new Set(compiladas.map(normalizar));
  const problemas: string[] = [];
  for (const ruta of existentes) {
    if (!claveDe(ruta)) problemas.push(`${ruta} no está en la tabla de rutas de src/i18n/rutas.ts`);
  }
  for (const [clave, porIdioma] of Object.entries(rutas)) {
    for (const idioma of IDIOMAS) {
      if (!existentes.has(porIdioma[idioma])) problemas.push(`falta ${porIdioma[idioma]} (${clave}, ${idioma})`);
    }
  }
  return problemas;
}
