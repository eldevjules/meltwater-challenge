import { z } from 'zod';
import {
  PokemonListResponseSchema,
  PokemonDetailsSchema,
  PokemonOutputSchema,
} from '../schemas/pokemon.schema';

/**
 * Types inferred from Zod schemas
 */
export type PokemonListResponse = z.infer<typeof PokemonListResponseSchema>;
export type PokemonDetails = z.infer<typeof PokemonDetailsSchema>;
export type Pokemon = z.infer<typeof PokemonOutputSchema>;

/**
 * Type for a list item (name + url)
 */
export type PokemonListItem = PokemonListResponse['results'][0];