import { z } from 'zod';

/**
 * Schema for PokeAPI Pokemon list response
 * Endpoint: https://pokeapi.co/api/v2/pokemon?limit=1302
 */
export const PokemonListResponseSchema = z.object({
  count: z.number(),
  next: z.string().nullable(),
  previous: z.string().nullable(),
  results: z.array(
    z.object({
      name: z.string(),
      url: z.url(),
    })
  ),
});

/**
 * Schema for individual Pokemon details
 * Endpoint: https://pokeapi.co/api/v2/pokemon/{id}
 */
export const PokemonDetailsSchema = z.object({
  name: z.string(),
  types: z.array(
    z.object({
      slot: z.number(),
      type: z.object({
        name: z.string(),
        url: z.string(),
      }),
    })
  ),
  sprites: z.object({
    front_default: z.url().nullable(),
    other: z.object({
      'official-artwork': z.object({
        front_default: z.url().nullable(),
      }).optional(),
    }).optional(),
  }),
});

/**
 * Schema for our output format
 * This is the format that our API endpoint will return
 */
export const PokemonOutputSchema = z.object({
  name: z.string(),
  types: z.array(z.string()).min(1),
  image: z.url(),
});

/**
 * Schema for Pokemon array (complete endpoint response)
 */
export const PokemonArraySchema = z.array(PokemonOutputSchema);