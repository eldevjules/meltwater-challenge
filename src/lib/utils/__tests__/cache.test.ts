import { getCache, setCache, getMemoryCache, setMemoryCache, clearMemoryCache, getFileCache, setFileCache } from '../cache';
import fs from 'fs/promises';
import { Pokemon } from '@/lib/types/pokemon.types';

// Mock fs/promises
jest.mock('fs/promises');
const mockedFs = fs as jest.Mocked<typeof fs>;

// Mock process.cwd()
const mockCwd = jest.fn().mockReturnValue('/mock/path');
Object.defineProperty(process, 'cwd', {
  value: mockCwd,
});

describe('Cache Utils', () => {
  const mockPokemon: Pokemon[] = [
    { name: 'pikachu', types: ['electric'], image: 'https://example.com/pikachu.png' },
    { name: 'charizard', types: ['fire', 'flying'], image: 'https://example.com/charizard.png' },
  ];

  beforeEach(() => {
    jest.clearAllMocks();
    // Clear memory cache between tests
    clearMemoryCache();
  });

  describe('Memory Cache', () => {
    it('should store and retrieve data from memory', () => {
      setMemoryCache(mockPokemon);
      const result = getMemoryCache();
      
      expect(result).toEqual(mockPokemon);
    });

    it('should return null when memory cache is empty', () => {
      const result = getMemoryCache();
      expect(result).toBeNull();
    });
  });

  describe('File Cache', () => {
    it('should read and parse valid JSON from file', async () => {
      const mockFileContent = JSON.stringify(mockPokemon);
      mockedFs.readFile.mockResolvedValueOnce(mockFileContent);

      const result = await getFileCache();

      expect(result).toEqual(mockPokemon);
      expect(mockedFs.readFile).toHaveBeenCalledWith(
        expect.stringContaining('pokemon-cache.json'),
        'utf-8'
      );
    });

    it('should return null when file does not exist', async () => {
      const error = new Error('File not found') as NodeJS.ErrnoException;
      error.code = 'ENOENT';
      mockedFs.readFile.mockRejectedValueOnce(error);

      const result = await getFileCache();

      expect(result).toBeNull();
    });

    it('should return null when JSON is invalid', async () => {
      mockedFs.readFile.mockResolvedValueOnce('invalid json');

      const result = await getFileCache();

      expect(result).toBeNull();
    });

    it('should write data to file with proper formatting', async () => {
      mockedFs.mkdir.mockResolvedValueOnce(undefined);
      mockedFs.writeFile.mockResolvedValueOnce();

      await setFileCache(mockPokemon);

      expect(mockedFs.mkdir).toHaveBeenCalledWith(
        expect.stringContaining('data'),
        { recursive: true }
      );
      expect(mockedFs.writeFile).toHaveBeenCalledWith(
        expect.stringContaining('pokemon-cache.json'),
        JSON.stringify(mockPokemon, null, 2),
        'utf-8'
      );
    });
  });

  describe('Unified Cache', () => {
    it('should return memory cache when available', async () => {
      setMemoryCache(mockPokemon);

      const result = await getCache();

      expect(result).toEqual(mockPokemon);
      expect(mockedFs.readFile).not.toHaveBeenCalled();
    });

    it('should fall back to file cache when memory is empty', async () => {
      // Ensure memory cache is null
      clearMemoryCache();
      mockedFs.readFile.mockResolvedValueOnce(JSON.stringify(mockPokemon));

      const result = await getCache();

      expect(result).toEqual(mockPokemon);
      expect(mockedFs.readFile).toHaveBeenCalled();
    });

    it('should return null when both caches are empty', async () => {
      // Ensure memory cache is null
      clearMemoryCache();
      const error = new Error('File not found') as NodeJS.ErrnoException;
      error.code = 'ENOENT';
      mockedFs.readFile.mockRejectedValueOnce(error);

      const result = await getCache();

      expect(result).toBeNull();
    });

    it('should save to both memory and file cache', async () => {
      mockedFs.mkdir.mockResolvedValueOnce(undefined);
      mockedFs.writeFile.mockResolvedValueOnce();

      await setCache(mockPokemon);

      // Check memory cache
      expect(getMemoryCache()).toEqual(mockPokemon);
      
      // Check file cache was called
      expect(mockedFs.writeFile).toHaveBeenCalled();
    });
  });
});