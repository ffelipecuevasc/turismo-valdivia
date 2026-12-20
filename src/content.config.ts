import { defineCollection } from 'astro:content';
import { glob } from 'astro/loaders';
import { z } from 'astro/zod';

/**
 * Colecciones de contenido. Cada entrada vive en la carpeta de su idioma (`es/`, y `en/` desde la Épica 03),
 * y su id empieza por el idioma: `es/costanera`. Un campo faltante hace fallar la compilación.
 */

/** Ilustraciones lineales provisorias para los lugares sin fotografía (DESIGN.md, sección 6). */
export const ilustraciones = ['pez', 'canon', 'jarra', 'cisne'] as const;

const texto = z.string().trim().min(1);

const lugares = defineCollection({
  loader: glob({ pattern: '**/*.yaml', base: './src/content/lugares' }),
  schema: ({ image }) =>
    z
      .object({
        nombre: texto,
        /** Valor facial del sello («RÍO», «MERCADO»…); se escribe en tipo oración y se pasa a mayúsculas con CSS. */
        valor: texto,
        /** Categoría que encabeza la ficha. */
        etiqueta: texto,
        descripcion: texto,
        consejo: texto,
        /** Posición en la hoja de sellos (1 = primero). */
        orden: z.number().int().positive(),
        /** Sello grande con fotografía. */
        destacado: z.boolean().default(false),
        imagen: z.object({ src: image(), alt: texto }).optional(),
        ilustracion: z.enum(ilustraciones).optional(),
      })
      .refine((lugar) => Boolean(lugar.imagen) !== Boolean(lugar.ilustracion), {
        message: 'Cada lugar lleva una imagen o una ilustración, y no las dos.',
      }),
});

const platos = defineCollection({
  loader: glob({ pattern: '**/*.yaml', base: './src/content/platos' }),
  schema: z.object({
    nombre: texto,
    descripcion: texto,
    /** Posición en la «Serie sabores» (1 = primero). */
    orden: z.number().int().positive(),
  }),
});

export const collections = { lugares, platos };
