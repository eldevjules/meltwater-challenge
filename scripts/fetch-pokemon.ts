import { pokemonService } from '../src/lib/services/pokemon.service';
import { pokemonRepository } from '../src/lib/repositories/pokemon.repository';
import { logger } from '../src/lib/logger';

async function main() {
  logger.info('=== Starting Pokemon data fetch ===');
  const startTime = Date.now();

  try {
    const pokemons = await pokemonService.getAllPokemons(pokemonRepository);

    const duration = ((Date.now() - startTime) / 1000).toFixed(2);
    logger.info(
      { count: pokemons.length, durationSeconds: duration },
      '✓ Successfully fetched and cached all Pokemon'
    );

    process.exit(0);
  } catch (error) {
    logger.error({ error }, '✗ Failed to fetch Pokemon');
    process.exit(1);
  }
}

main();