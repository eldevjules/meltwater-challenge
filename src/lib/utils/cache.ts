import fs from 'fs/promises';
import path from 'path';
import { logger } from '../logger';
import { Pokemon } from '../types/pokemon.types';
import { PokemonArraySchema } from '../schemas/pokemon.schema';
import { CACHE_FILE_PATH, CACHE_DIRECTORY } from '../constants';

const CACHE_PATH = path.join(process.cwd(), CACHE_FILE_PATH);

// In-memory cache
let memoryCache: Pokemon[] | null = null;

/**
 * Gets data from memory cache
 */
export function getMemoryCache(): Pokemon[] | null {
  if (memoryCache) {
    logger.debug({ count: memoryCache.length }, 'Cache hit (memory)');
  }
  return memoryCache;
}

/**
 * Saves data to memory cache
 */
export function setMemoryCache(data: Pokemon[]): void {
  memoryCache = data;
  logger.debug({ count: data.length }, 'Saved to memory cache');
}

/**
 * Clears memory cache (for testing purposes)
 */
export function clearMemoryCache(): void {
  memoryCache = null;
  logger.debug('Memory cache cleared');
}

/**
 * Gets data from filesystem cache
 */
export async function getFileCache(): Promise<Pokemon[] | null> {
  try {
    const fileContent = await fs.readFile(CACHE_PATH, 'utf-8');
    const data = JSON.parse(fileContent);
    
    // Validate data with Zod
    const validatedData = PokemonArraySchema.parse(data);
    
    logger.info(
      { count: validatedData.length, path: CACHE_PATH },
      'Cache hit (file)'
    );
    
    return validatedData;
  } catch (error) {
    if ((error as NodeJS.ErrnoException).code === 'ENOENT') {
      logger.debug('Cache file not found');
    } else {
      logger.warn({ error }, 'Failed to read cache file');
    }
    return null;
  }
}

/**
 * Saves data to filesystem cache
 */
export async function setFileCache(data: Pokemon[]): Promise<void> {
  try {
    // Ensure directory exists
    await fs.mkdir(path.join(process.cwd(), CACHE_DIRECTORY), { recursive: true });
    
    // Write file with pretty formatting
    await fs.writeFile(
      CACHE_PATH,
      JSON.stringify(data, null, 2),
      'utf-8'
    );
    
    logger.info(
      { count: data.length, path: CACHE_PATH },
      'Saved to file cache'
    );
  } catch (error) {
    logger.error({ error }, 'Failed to write cache file');
    throw error;
  }
}

/**
 * Gets data from cache (tries memory first, then file)
 */
export async function getCache(): Promise<Pokemon[] | null> {
  // Try memory first
  const memCache = getMemoryCache();
  if (memCache) return memCache;
  
  // If not in memory, try file
  const fileCache = await getFileCache();
  if (fileCache) {
    // Save to memory for next time
    setMemoryCache(fileCache);
    return fileCache;
  }
  
  logger.debug('Cache miss (memory and file)');
  return null;
}

/**
 * Saves data to all cache levels
 */
export async function setCache(data: Pokemon[]): Promise<void> {
  setMemoryCache(data);
  await setFileCache(data);
}