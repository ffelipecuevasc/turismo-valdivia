/** Lectura de colecciones por idioma, con el control de paridad de la Épica 03. */
import { getCollection, type CollectionEntry } from 'astro:content';
import type { Idioma } from '../i18n';
import { exigirParidad } from './paridad';

type Coleccion = 'lugares' | 'platos';

/** Entradas de un idioma ordenadas por `orden`; la compilación falla si a algún idioma le falta una entrada. */
export async function entradasDe<C extends Coleccion>(coleccion: C, idioma: Idioma): Promise<CollectionEntry<C>[]> {
  const todas = await getCollection(coleccion);
  exigirParidad(coleccion, todas.map((entrada) => entrada.id));
  return todas
    .filter((entrada) => entrada.id.startsWith(`${idioma}/`))
    .sort((a, b) => a.data.orden - b.data.orden);
}
