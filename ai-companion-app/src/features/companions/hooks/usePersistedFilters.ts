import { useCallback, useEffect } from 'react';
import { FilterState, DEFAULT_FILTERS } from '../types/filters';
import { useFilters } from './useFilters';

const FILTERS_STORAGE_KEY = 'companion_filters';

export function usePersistedFilters() {
  const filters = useFilters();

  // Load filters from localStorage on mount
  useEffect(() => {
    const savedFilters = localStorage.getItem(FILTERS_STORAGE_KEY);
    if (savedFilters) {
      try {
        const parsedFilters = JSON.parse(savedFilters);
        filters.updateFilters(parsedFilters);
      } catch (error) {
        console.error('Error parsing saved filters:', error);
        localStorage.removeItem(FILTERS_STORAGE_KEY);
      }
    }
  }, []);

  // Save filters to localStorage whenever they change
  useEffect(() => {
    localStorage.setItem(FILTERS_STORAGE_KEY, JSON.stringify(filters.filters));
  }, [filters.filters]);

  const resetFilters = useCallback(() => {
    localStorage.removeItem(FILTERS_STORAGE_KEY);
    filters.resetFilters();
  }, [filters.resetFilters]);

  return {
    ...filters,
    resetFilters
  };
}
