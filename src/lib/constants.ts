/**
 * Application configuration constants
 * Centralizing constants facilitates maintenance and modifications
 */

// ============ API Configuration ============
export const POKEAPI_BASE_URL = 'https://pokeapi.co/api/v2';
export const TOTAL_POKEMON_COUNT = 1302;

// ============ Performance & Concurrency ============
/**
 * Number of API calls that will be processed in parallel
 * A very high value can saturate the API or your connection
 * A very low value will make the process slow
 */
export const CONCURRENT_REQUESTS_CHUNK_SIZE = 50;

/**
 * Delay in milliseconds between chunks (if needed for rate limiting)
 * Leave at 0 for maximum speed
 */
export const REQUEST_DELAY_MS = 0;

// ============ UI Configuration ============
/**
 * Number of Pokemon to display per page
 * Use multiple of 3 or 4 for better grid appearance
 */
export const ITEMS_PER_PAGE = 24;

/**
 * Height of Pokemon image in cards (in px)
 */
export const POKEMON_CARD_IMAGE_HEIGHT = 200;

// ============ Cache Configuration ============
export const CACHE_FILE_PATH = 'data/pokemon-cache.json';
export const CACHE_DIRECTORY = 'data';

// ============ Fallback Values ============
/**
 * Default image if a Pokemon doesn't have an available sprite
 */
export const FALLBACK_POKEMON_IMAGE = 
  'https://raw.githubusercontent.com/PokeAPI/sprites/master/sprites/pokemon/0.png';

// ============ Pokemon Type Colors ============
/**
 * Hexadecimal colors for each Pokemon type
 * Used in type chips on cards
 */
export const POKEMON_TYPE_COLORS: Record<string, string> = {
  normal: '#A8A878',
  fire: '#F08030',
  water: '#6890F0',
  electric: '#F8D030',
  grass: '#78C850',
  ice: '#98D8D8',
  fighting: '#C03028',
  poison: '#A040A0',
  ground: '#E0C068',
  flying: '#A890F0',
  psychic: '#F85888',
  bug: '#A8B820',
  rock: '#B8A038',
  ghost: '#705898',
  dragon: '#7038F8',
  dark: '#705848',
  steel: '#B8B8D0',
  fairy: '#EE99AC',
};