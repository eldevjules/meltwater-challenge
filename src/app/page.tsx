'use client';

import React, { useState, useEffect, useMemo, useCallback } from 'react';
import {
  Container,
  Typography,
  Box,
  Grid,
  CircularProgress,
  Alert,
  Pagination,
} from '@mui/material';
import { Pokemon } from '@/lib/types/pokemon.types';
import { PokemonCard } from '@/components/PokemonCard';
import { SearchAndFilters } from '@/components/SearchAndFilters';
import { ITEMS_PER_PAGE } from '@/lib/constants';

export default function Home() {
  // State
  const [pokemons, setPokemons] = useState<Pokemon[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);
  const [searchTerm, setSearchTerm] = useState('');
  const [selectedType, setSelectedType] = useState('all');
  const [page, setPage] = useState(1);

  // Fetch data
  useEffect(() => {
    const fetchPokemons = async () => {
      try {
        const response = await fetch('/api/pokemons');
        
        if (!response.ok) {
          throw new Error('Failed to fetch Pokemon');
        }
        
        const data: Pokemon[] = await response.json();
        setPokemons(data);
      } catch (err) {
        setError(err instanceof Error ? err.message : 'An error occurred');
      } finally {
        setLoading(false);
      }
    };

    fetchPokemons();
  }, []);

  // Get unique types for filter
  const availableTypes = useMemo(() => {
    const types = new Set<string>();
    pokemons.forEach((pokemon) => {
      pokemon.types.forEach((type) => types.add(type));
    });
    return Array.from(types).sort();
  }, [pokemons]);

  // Filter Pokemon
  const filteredPokemons = useMemo(() => {
    return pokemons.filter((pokemon) => {
      const matchesSearch = pokemon.name
        .toLowerCase()
        .includes(searchTerm.toLowerCase());
      const matchesType =
        selectedType === 'all' || pokemon.types.includes(selectedType);
      return matchesSearch && matchesType;
    });
  }, [pokemons, searchTerm, selectedType]);

  // Calculate Pokemon to display on current page
  const displayedPokemons = useMemo(() => {
    const startIndex = (page - 1) * ITEMS_PER_PAGE;
    const endIndex = startIndex + ITEMS_PER_PAGE;
    return filteredPokemons.slice(startIndex, endIndex);
  }, [filteredPokemons, page]);

  // Calculate total pages
  const totalPages = Math.ceil(filteredPokemons.length / ITEMS_PER_PAGE);

  // Handlers
  const handleSearchChange = useCallback((value: string) => {
    setSearchTerm(value);
    setPage(1); // Reset to first page when searching
  }, []);

  const handleTypeChange = useCallback((value: string) => {
    setSelectedType(value);
    setPage(1); // Reset to first page when filtering
  }, []);

  const handlePageChange = useCallback(
    (_event: React.ChangeEvent<unknown>, value: number) => {
      setPage(value);
      window.scrollTo({ top: 0, behavior: 'smooth' });
    },
    []
  );

  // Loading state
  if (loading) {
    return (
      <Container maxWidth="lg">
        <Box
          sx={{
            display: 'flex',
            justifyContent: 'center',
            alignItems: 'center',
            minHeight: '100vh',
          }}
        >
          <CircularProgress size={60} />
        </Box>
      </Container>
    );
  }

  // Error state
  if (error) {
    return (
      <Container maxWidth="lg">
        <Box sx={{ mt: 4 }}>
          <Alert severity="error">
            <Typography variant="h6">Error loading Pokemon</Typography>
            <Typography>{error}</Typography>
          </Alert>
        </Box>
      </Container>
    );
  }

  // Main render
  return (
    <Container maxWidth="lg" sx={{ py: 4 }}>
      {/* Header */}
      <Box sx={{ mb: 4, textAlign: 'center' }}>
        <Typography variant="h3" component="h1" gutterBottom>
          Pokemon Database
        </Typography>
        <Typography variant="subtitle1" color="text.secondary">
          Browse all {pokemons.length} Pokemon
        </Typography>
      </Box>

      {/* Search and Filters */}
      <SearchAndFilters
        searchTerm={searchTerm}
        onSearchChange={handleSearchChange}
        selectedType={selectedType}
        onTypeChange={handleTypeChange}
        availableTypes={availableTypes}
      />

      {/* Results info */}
      <Typography variant="body2" color="text.secondary" sx={{ mb: 2 }}>
        Showing {displayedPokemons.length} of {filteredPokemons.length} Pokemon
      </Typography>

      {/* Pokemon Grid */}
      <Grid container spacing={3}>
        {displayedPokemons.map((pokemon) => (
          <Grid item xs={12} sm={6} md={4} lg={3} key={pokemon.name}>
            <PokemonCard pokemon={pokemon} />
          </Grid>
        ))}
      </Grid>

      {/* Pagination */}
      {totalPages > 1 && (
        <Box sx={{ display: 'flex', justifyContent: 'center', mt: 4 }}>
          <Pagination
            count={totalPages}
            page={page}
            onChange={handlePageChange}
            color="primary"
            size="large"
            showFirstButton
            showLastButton
          />
        </Box>
      )}
    </Container>
  );
}