import axios from 'axios';
import { logger } from '../logger';
import {
  PokemonListResponse,
  PokemonDetails,
  PokemonListItem,
} from '../types/pokemon.types';
import {
  PokemonListResponseSchema,
  PokemonDetailsSchema,
} from '../schemas/pokemon.schema';
import { POKEAPI_BASE_URL, TOTAL_POKEMON_COUNT } from '../constants';

/**
 * Repository for accessing PokeAPI data
 * Responsibility: communicate with external API and return validated raw data
 */
export class PokemonRepository {
  /**
   * Gets the complete Pokemon list (names and URLs only)
   */
  async getAllPokemonList(): Promise<PokemonListItem[]> {
    logger.info('Fetching complete Pokemon list from PokeAPI');
    
    try {
      const response = await axios.get<PokemonListResponse>(
        `${POKEAPI_BASE_URL}/pokemon?limit=${TOTAL_POKEMON_COUNT}&offset=0`
      );
      
      // Validate response with Zod
      const validatedData = PokemonListResponseSchema.parse(response.data);
      
      logger.info(
        { count: validatedData.results.length },
        'Successfully fetched Pokemon list'
      );
      
      return validatedData.results;
    } catch (error) {
      logger.error({ error }, 'Failed to fetch Pokemon list from PokeAPI');
      throw new Error('Failed to fetch Pokemon list');
    }
  }

  /**
   * Gets details for a specific Pokemon
   */
  async getPokemonDetails(url: string): Promise<PokemonDetails> {
    logger.debug({ url }, 'Fetching Pokemon details');
    
    try {
      const response = await axios.get<PokemonDetails>(url);
      
      // Validate response with Zod
      const validatedData = PokemonDetailsSchema.parse(response.data);
      
      return validatedData;
    } catch (error) {
      logger.error({ error, url }, 'Failed to fetch Pokemon details');
      throw new Error(`Failed to fetch Pokemon details from ${url}`);
    }
  }
}

// Export singleton instance to use throughout the app
export const pokemonRepository = new PokemonRepository();