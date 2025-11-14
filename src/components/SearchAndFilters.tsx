'use client';

import React from 'react';
import {
  Box,
  TextField,
  FormControl,
  InputLabel,
  Select,
  MenuItem,
  SelectChangeEvent,
  InputAdornment,
} from '@mui/material';
import SearchIcon from '@mui/icons-material/Search';

interface SearchAndFiltersProps {
  searchTerm: string;
  onSearchChange: (value: string) => void;
  selectedType: string;
  onTypeChange: (value: string) => void;
  availableTypes: string[];
}

export const SearchAndFilters = React.memo(({
  searchTerm,
  onSearchChange,
  selectedType,
  onTypeChange,
  availableTypes,
}: SearchAndFiltersProps) => {
  const handleTypeChange = (event: SelectChangeEvent) => {
    onTypeChange(event.target.value);
  };

  return (
    <Box
      sx={{
        display: 'flex',
        gap: 2,
        mb: 4,
        flexDirection: { xs: 'column', sm: 'row' },
      }}
    >
      <TextField
        fullWidth
        label="Search Pokemon"
        variant="outlined"
        value={searchTerm}
        onChange={(e) => onSearchChange(e.target.value)}
        InputProps={{
          startAdornment: (
            <InputAdornment position="start">
              <SearchIcon />
            </InputAdornment>
          ),
        }}
      />
      <FormControl sx={{ minWidth: 200 }}>
        <InputLabel>Filter by Type</InputLabel>
        <Select
          value={selectedType}
          label="Filter by Type"
          onChange={handleTypeChange}
        >
          <MenuItem value="all">All Types</MenuItem>
          {availableTypes.map((type) => (
            <MenuItem key={type} value={type} sx={{ textTransform: 'capitalize' }}>
              {type}
            </MenuItem>
          ))}
        </Select>
      </FormControl>
    </Box>
  );
});

SearchAndFilters.displayName = 'SearchAndFilters';