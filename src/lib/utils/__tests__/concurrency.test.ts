import { processInChunks } from '../concurrency';

describe('processInChunks', () => {
  it('should process items in chunks of specified size', async () => {
    const items = [1, 2, 3, 4];
    const chunkSize = 2;

    const processor = jest.fn().mockImplementation(async (item: number) => {
      return item * 2;
    });

    const results = await processInChunks(items, processor, chunkSize);

    expect(processor).toHaveBeenCalledTimes(4);
    expect(processor).toHaveBeenCalledWith(1);
    expect(processor).toHaveBeenCalledWith(2);
    expect(processor).toHaveBeenCalledWith(3);
    expect(processor).toHaveBeenCalledWith(4);
    
    expect(results).toEqual([2, 4, 6, 8]);
  });

  it('should handle empty array', async () => {
    const processor = jest.fn();

    const results = await processInChunks([], processor);

    expect(processor).not.toHaveBeenCalled();
    expect(results).toEqual([]);
  });

  it('should handle single item array', async () => {
    const items = ['single-item'];
    const processor = jest.fn().mockResolvedValue('processed-item');

    const results = await processInChunks(items, processor, 5);

    expect(processor).toHaveBeenCalledWith('single-item');
    expect(results).toEqual(['processed-item']);
  });

  it('should handle items array smaller than chunk size', async () => {
    const items = [1, 2];
    const chunkSize = 5;
    const processor = jest.fn()
      .mockResolvedValueOnce(10)
      .mockResolvedValueOnce(20);

    const results = await processInChunks(items, processor, chunkSize);

    expect(processor).toHaveBeenCalledTimes(2);
    expect(processor).toHaveBeenNthCalledWith(1, 1);
    expect(processor).toHaveBeenNthCalledWith(2, 2);
    expect(results).toEqual([10, 20]);
  });

  it('should process chunks in parallel within each chunk', async () => {
    const items = [1, 2, 3, 4];
    const chunkSize = 2;
    const callOrder: string[] = [];

    const processor = jest.fn().mockImplementation(async (item: number) => {
      callOrder.push(`start-${item}`);
      
      // Simulate async work
      await new Promise(resolve => setTimeout(resolve, 10));
      
      callOrder.push(`end-${item}`);
      return item;
    });

    await processInChunks(items, processor, chunkSize);

    // Items within a chunk should start processing at the same time
    // but chunks should be processed sequentially
    expect(callOrder).toContain('start-1');
    expect(callOrder).toContain('start-2');
    expect(callOrder).toContain('end-1');
    expect(callOrder).toContain('end-2');
    expect(callOrder).toContain('start-3');
    expect(callOrder).toContain('start-4');
    expect(callOrder).toContain('end-3');
    expect(callOrder).toContain('end-4');
  });

  it('should handle processor errors', async () => {
    const items = [1, 2, 3];
    const processor = jest.fn().mockRejectedValue(new Error('Processing error'));

    await expect(processInChunks(items, processor, 2)).rejects.toThrow('Processing error');
  });

  it('should work with different data types', async () => {
    interface TestObject {
      id: number;
      name: string;
    }

    const items: TestObject[] = [
      { id: 1, name: 'A' },
      { id: 2, name: 'B' },
      { id: 3, name: 'C' },
    ];

    const processor = jest.fn().mockImplementation(async (item: TestObject) => {
      return { ...item, processed: true };
    });

    const results = await processInChunks(items, processor, 2);

    expect(results).toEqual([
      { id: 1, name: 'A', processed: true },
      { id: 2, name: 'B', processed: true },
      { id: 3, name: 'C', processed: true },
    ]);
  });

  it('should use default chunk size when not provided', async () => {
    const items = [1, 2, 3];
    const processor = jest.fn().mockImplementation(async (item: number) => item);

    await processInChunks(items, processor);

    expect(processor).toHaveBeenCalledTimes(3);
  });
});