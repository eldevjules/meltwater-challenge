import { logger } from '../logger';
import { Pokemon } from '../types/pokemon.types';
import { PokemonRepository } from '../repositories/pokemon.repository';
import { getCache, setCache } from '../utils/cache';
import { processInChunks } from '../utils/concurrency';
import { PokemonOutputSchema } from '../schemas/pokemon.schema';
import { FALLBACK_POKEMON_IMAGE } from '../constants';

/**
 * Service for Pokemon-related business logic
 * Responsibility: orchestrate repository calls, transform data, handle cache
 */
export class PokemonService {
  /**
   * Gets all Pokemon in the required format
   * Uses cache if available, otherwise fetches fresh data
   */
  async getAllPokemons(repository: PokemonRepository): Promise<Pokemon[]> {
    // 1. Try to get from cache
    const cached = await getCache();
    if (cached) {
      logger.info('Returning cached Pokemon data');
      return cached;
    }

    // 2. If no cache, fetch fresh data
    logger.info('Cache miss, fetching fresh Pokemon data');
    const startTime = Date.now();

    try {
      // 3. Get complete Pokemon list
      const pokemonList = await repository.getAllPokemonList();
      logger.info(
        { count: pokemonList.length },
        'Fetched Pokemon list, now fetching details'
      );

      // 4. Get details for each Pokemon with concurrency control
      const pokemonDetails = await processInChunks(
        pokemonList,
        async (item) => await repository.getPokemonDetails(item.url)
      );

      // 5. Transform to required format
      const transformedPokemons = pokemonDetails.map((details) => {
        // Extract types
        const types = details.types.map((t) => t.type.name);

        // Select best available image
        const image =
          details.sprites.other?.['official-artwork']?.front_default ||
          details.sprites.front_default ||
          FALLBACK_POKEMON_IMAGE;

        const pokemon = {
          name: details.name,
          types,
          image,
        };

        // Validate with Zod
        return PokemonOutputSchema.parse(pokemon);
      });

      // 6. Save to cache
      await setCache(transformedPokemons);

      const duration = Date.now() - startTime;
      logger.info(
        { count: transformedPokemons.length, durationMs: duration },
        'Successfully processed all Pokemon'
      );

      return transformedPokemons;
    } catch (error) {
      logger.error({ error }, 'Failed to get all Pokemon');
      throw new Error('Failed to fetch and process Pokemon data');
    }
  }
}

// Export singleton instance
export const pokemonService = new PokemonService();