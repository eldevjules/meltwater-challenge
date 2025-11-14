'use client';

import React from 'react';
import {
  Card,
  CardContent,
  CardMedia,
  Typography,
  Chip,
  Box,
} from '@mui/material';
import { Pokemon } from '@/lib/types/pokemon.types';
import { POKEMON_TYPE_COLORS, POKEMON_CARD_IMAGE_HEIGHT } from '@/lib/constants';

interface PokemonCardProps {
  pokemon: Pokemon;
}

export const PokemonCard = React.memo(({ pokemon }: PokemonCardProps) => {
  return (
    <Card 
      sx={{
        height: '100%',
        display: 'flex',
        flexDirection: 'column',
        transition: 'transform 0.2s ease-in-out, box-shadow 0.2s ease-in-out',
        '&:hover': {
          transform: 'translateY(-4px)',
          boxShadow: 4,
        },
      }}
    >
      <CardMedia
        component="img"
        sx={{
          height: POKEMON_CARD_IMAGE_HEIGHT,
          objectFit: 'contain',
          backgroundColor: '#f5f5f5',
          p: 2,
        }}
        image={pokemon.image}
        alt={pokemon.name}
      />
      <CardContent sx={{ flexGrow: 1 }}>
        <Typography
          gutterBottom
          variant="h6"
          component="h2"
          sx={{ textTransform: 'capitalize' }}
        >
          {pokemon.name}
        </Typography>
        <Box sx={{ display: 'flex', gap: 0.5, flexWrap: 'wrap' }}>
          {pokemon.types.map((type) => (
            <Chip
              key={type}
              label={type}
              size="small"
              sx={{
                backgroundColor: POKEMON_TYPE_COLORS[type] || '#777',
                color: 'white',
                fontWeight: 'bold',
                textTransform: 'capitalize',
              }}
            />
          ))}
        </Box>
      </CardContent>
    </Card>
  );
});

PokemonCard.displayName = 'PokemonCard';