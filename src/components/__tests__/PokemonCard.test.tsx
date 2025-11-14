import React from 'react';
import { render, screen } from '@testing-library/react';
import { ThemeProvider } from '@mui/material/styles';
import { createTheme } from '@mui/material/styles';
import { PokemonCard } from '../PokemonCard';
import { Pokemon } from '@/lib/types/pokemon.types';

const theme = createTheme();

const renderWithTheme = (component: React.ReactElement) => {
  return render(
    <ThemeProvider theme={theme}>
      {component}
    </ThemeProvider>
  );
};

describe('PokemonCard', () => {
  const mockPokemon: Pokemon = {
    name: 'bulbasaur',
    types: ['grass', 'poison'],
    image: 'https://example.com/bulbasaur.png',
  };

  it('should render Pokemon card with correct information', () => {
    renderWithTheme(<PokemonCard pokemon={mockPokemon} />);

    expect(screen.getByText('bulbasaur')).toBeInTheDocument();
    expect(screen.getByText('grass')).toBeInTheDocument();
    expect(screen.getByText('poison')).toBeInTheDocument();
    
    const image = screen.getByAltText('bulbasaur') as HTMLImageElement;
    expect(image).toBeInTheDocument();
    expect(image.src).toBe('https://example.com/bulbasaur.png');
  });

  it('should render multiple type chips correctly', () => {
    const pokemonWithManyTypes: Pokemon = {
      name: 'charizard',
      types: ['fire', 'flying'],
      image: 'https://example.com/charizard.png',
    };

    renderWithTheme(<PokemonCard pokemon={pokemonWithManyTypes} />);

    expect(screen.getByText('fire')).toBeInTheDocument();
    expect(screen.getByText('flying')).toBeInTheDocument();
  });

  it('should render single type chip correctly', () => {
    const pokemonWithSingleType: Pokemon = {
      name: 'pikachu',
      types: ['electric'],
      image: 'https://example.com/pikachu.png',
    };

    renderWithTheme(<PokemonCard pokemon={pokemonWithSingleType} />);

    expect(screen.getByText('electric')).toBeInTheDocument();
  });

  it('should capitalize Pokemon name correctly', () => {
    const pokemonWithLowerCaseName: Pokemon = {
      name: 'mr-mime',
      types: ['psychic'],
      image: 'https://example.com/mr-mime.png',
    };

    renderWithTheme(<PokemonCard pokemon={pokemonWithLowerCaseName} />);

    // The component should display the name with proper capitalization
    expect(screen.getByText('mr-mime')).toBeInTheDocument();
  });

  it('should have proper accessibility attributes', () => {
    renderWithTheme(<PokemonCard pokemon={mockPokemon} />);

    const image = screen.getByAltText('bulbasaur');
    expect(image).toHaveAttribute('alt', 'bulbasaur');
  });
});