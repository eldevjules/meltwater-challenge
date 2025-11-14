import { PokemonService } from '../pokemon.service';
import { PokemonRepository } from '../../repositories/pokemon.repository';
import * as cacheUtils from '../../utils/cache';
import * as concurrencyUtils from '../../utils/concurrency';
import { Pokemon } from '@/lib/types/pokemon.types';

// Mock dependencies
jest.mock('../../repositories/pokemon.repository');
jest.mock('../../utils/cache');
jest.mock('../../utils/concurrency');

const mockedCacheUtils = cacheUtils as jest.Mocked<typeof cacheUtils>;
const mockedConcurrencyUtils = concurrencyUtils as jest.Mocked<typeof concurrencyUtils>;

describe('PokemonService', () => {
  let service: PokemonService;
  let mockRepository: jest.Mocked<PokemonRepository>;

  beforeEach(() => {
    jest.clearAllMocks();
    
    mockRepository = new PokemonRepository() as jest.Mocked<PokemonRepository>;
    service = new PokemonService();
  });

  describe('getAllPokemons', () => {
    const mockPokemonList = [
      { name: 'bulbasaur', url: 'https://pokeapi.co/api/v2/pokemon/1/' },
      { name: 'ivysaur', url: 'https://pokeapi.co/api/v2/pokemon/2/' },
    ];

    const mockPokemonDetails = [
      {
        name: 'bulbasaur',
        types: [{ type: { name: 'grass' } }, { type: { name: 'poison' } }],
        sprites: { 
          other: { 
            'official-artwork': { 
              front_default: 'https://example.com/bulbasaur.png' 
            } 
          } 
        },
      },
      {
        name: 'ivysaur',
        types: [{ type: { name: 'grass' } }, { type: { name: 'poison' } }],
        sprites: { 
          other: { 
            'official-artwork': { 
              front_default: 'https://example.com/ivysaur.png' 
            } 
          } 
        },
      },
    ];

    const expectedTransformedData: Pokemon[] = [
      { name: 'bulbasaur', types: ['grass', 'poison'], image: 'https://example.com/bulbasaur.png' },
      { name: 'ivysaur', types: ['grass', 'poison'], image: 'https://example.com/ivysaur.png' },
    ];

    it('should return cached Pokemon if available', async () => {
      mockedCacheUtils.getCache.mockResolvedValueOnce(expectedTransformedData);

      const result = await service.getAllPokemons(mockRepository);

      expect(mockedCacheUtils.getCache).toHaveBeenCalled();
      expect(result).toEqual(expectedTransformedData);
      expect(mockRepository.getAllPokemonList).not.toHaveBeenCalled();
    });

    it('should fetch, process and cache Pokemon when not in cache', async () => {
      mockedCacheUtils.getCache.mockResolvedValueOnce(null);
      mockRepository.getAllPokemonList.mockResolvedValueOnce(mockPokemonList);
      mockedConcurrencyUtils.processInChunks.mockResolvedValueOnce(mockPokemonDetails);

      const result = await service.getAllPokemons(mockRepository);

      expect(mockRepository.getAllPokemonList).toHaveBeenCalled();
      expect(mockedConcurrencyUtils.processInChunks).toHaveBeenCalledWith(
        mockPokemonList,
        expect.any(Function)
      );
      expect(mockedCacheUtils.setCache).toHaveBeenCalledWith(expectedTransformedData);
      expect(result).toEqual(expectedTransformedData);
    });

    it('should handle errors during Pokemon fetching', async () => {
      mockedCacheUtils.getCache.mockResolvedValueOnce(null);
      mockRepository.getAllPokemonList.mockRejectedValueOnce(new Error('API Error'));

      await expect(service.getAllPokemons(mockRepository)).rejects.toThrow('Failed to fetch and process Pokemon data');
      expect(mockedCacheUtils.setCache).not.toHaveBeenCalled();
    });

    it('should use fallback image for Pokemon with missing images', async () => {
      const pokemonWithMissingImage = {
        name: 'missingno',
        types: [{ type: { name: 'normal' } }],
        sprites: { 
          other: { 
            'official-artwork': { 
              front_default: null 
            } 
          } 
        },
      };

      mockedCacheUtils.getCache.mockResolvedValueOnce(null);
      mockRepository.getAllPokemonList.mockResolvedValueOnce([mockPokemonList[0]]);
      mockedConcurrencyUtils.processInChunks.mockResolvedValueOnce([pokemonWithMissingImage]);

      const result = await service.getAllPokemons(mockRepository);

      // Should use fallback image when no proper image is available
      expect(result).toHaveLength(1);
      expect(result[0].image).toBe('https://raw.githubusercontent.com/PokeAPI/sprites/master/sprites/pokemon/0.png');
    });

    it('should prefer official artwork over front_default sprite', async () => {
      const pokemonWithMultipleSprites = {
        name: 'pikachu',
        types: [{ type: { name: 'electric' } }],
        sprites: { 
          front_default: 'https://example.com/pikachu-front.png',
          other: { 
            'official-artwork': { 
              front_default: 'https://example.com/pikachu-artwork.png' 
            }
          } 
        },
      };

      mockedCacheUtils.getCache.mockResolvedValueOnce(null);
      mockRepository.getAllPokemonList.mockResolvedValueOnce([
        { name: 'pikachu', url: 'https://pokeapi.co/api/v2/pokemon/25/' }
      ]);
      mockedConcurrencyUtils.processInChunks.mockResolvedValueOnce([pokemonWithMultipleSprites]);

      const result = await service.getAllPokemons(mockRepository);

      expect(result).toHaveLength(1);
      expect(result[0].image).toBe('https://example.com/pikachu-artwork.png');
    });
  });
});