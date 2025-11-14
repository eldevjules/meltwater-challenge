import { NextResponse } from 'next/server';
import { logger } from '@/lib/logger';
import { pokemonService } from '@/lib/services/pokemon.service';
import { pokemonRepository } from '@/lib/repositories/pokemon.repository';

/**
 * GET /api/pokemons
 * Returns all Pokemon in the specified format
 */
export async function GET() {
  try {
    logger.info('Received request for /api/pokemons');
    
    const pokemons = await pokemonService.getAllPokemons(pokemonRepository);
    
    logger.info({ count: pokemons.length }, 'Sending Pokemon data');
    
    return NextResponse.json(pokemons);
  } catch (error) {
    logger.error({ error }, 'Error in GET /api/pokemons');
    
    return NextResponse.json(
      { error: 'Internal Server Error' },
      { status: 500 }
    );
  }
}