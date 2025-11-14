import { logger } from '../logger';
import { CONCURRENT_REQUESTS_CHUNK_SIZE, REQUEST_DELAY_MS } from '../constants';

/**
 * Processes an array of items in chunks to control concurrency
 * 
 * @param items - Array of items to process
 * @param processor - Async function that processes each item
 * @param chunkSize - Size of each chunk (default: value from constants)
 * @returns Array of processed results
 */
export async function processInChunks<T, R>(
  items: T[],
  processor: (item: T) => Promise<R>,
  chunkSize: number = CONCURRENT_REQUESTS_CHUNK_SIZE
): Promise<R[]> {
  const results: R[] = [];
  const totalChunks = Math.ceil(items.length / chunkSize);
  
  logger.info(
    { totalItems: items.length, chunkSize, totalChunks },
    'Starting to process items in chunks'
  );
  
  for (let i = 0; i < items.length; i += chunkSize) {
    const chunkNumber = Math.floor(i / chunkSize) + 1;
    const chunk = items.slice(i, i + chunkSize);
    
    logger.debug(
      { chunkNumber, totalChunks, chunkSize: chunk.length },
      `Processing chunk ${chunkNumber}/${totalChunks}`
    );
    
    const chunkResults = await Promise.all(
      chunk.map(item => processor(item))
    );
    
    results.push(...chunkResults);
    
    logger.info(
      { processed: Math.min(i + chunkSize, items.length), total: items.length },
      `Progress: ${Math.min(i + chunkSize, items.length)}/${items.length} items`
    );
    
    // Add delay if configured (for rate limiting)
    if (REQUEST_DELAY_MS > 0 && i + chunkSize < items.length) {
      await new Promise(resolve => setTimeout(resolve, REQUEST_DELAY_MS));
    }
  }
  
  logger.info({ totalResults: results.length }, 'Finished processing all items');
  
  return results;
}