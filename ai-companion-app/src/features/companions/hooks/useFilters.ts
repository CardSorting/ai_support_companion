import { useCallback, useState } from 'react';
import { DEFAULT_FILTERS, FilterState, SortField, SortOrder } from '../types/filters';

export const useFilters = () => {
  const [filters, setFilters] = useState<FilterState>(DEFAULT_FILTERS);

  const updateFilters = useCallback((updates: Partial<FilterState>) => {
    setFilters(current => ({
      ...current,
      ...updates,
      // Reset to page 1 when filters change
      ...(updates.categories || updates.sortBy || updates.sortOrder ? { page: 1 } : {})
    }));
  }, []);

  const resetFilters = useCallback(() => {
    setFilters(DEFAULT_FILTERS);
  }, []);

  const toggleCategory = useCallback((category: string) => {
    setFilters(current => {
      const categories = current.categories.includes(category)
        ? current.categories.filter(c => c !== category)
        : [...current.categories, category];
      
      return {
        ...current,
        categories,
        page: 1 // Reset page when changing categories
      };
    });
  }, []);

  const updateSort = useCallback((sortBy: FilterState['sortBy'], sortOrder: FilterState['sortOrder']) => {
    setFilters(current => ({
      ...current,
      sortBy,
      sortOrder,
      page: 1 // Reset page when changing sort
    }));
  }, []);

  const updatePage = useCallback((page: number) => {
    setFilters(current => ({
      ...current,
      page
    }));
  }, []);

  return {
    filters,
    updateFilters,
    resetFilters,
    toggleCategory,
    updateSort,
    updatePage
  };
};
