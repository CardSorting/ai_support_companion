import { createContext, useContext, ReactNode } from 'react';
import { FilterState, DEFAULT_FILTERS, SortField, SortOrder } from '../types/filters';
import { usePersistedFilters } from '../hooks/usePersistedFilters';

interface FiltersContextValue {
  filters: FilterState;
  toggleCategory: (category: string) => void;
  updateSort: (field: SortField, order: SortOrder) => void;
  updatePage: (page: number) => void;
  resetFilters: () => void;
}

const FiltersContext = createContext<FiltersContextValue | undefined>(undefined);

export function FiltersProvider({ children }: { children: ReactNode }) {
  const filters = usePersistedFilters();

  return (
    <FiltersContext.Provider value={filters}>
      {children}
    </FiltersContext.Provider>
  );
}

export function useFiltersContext() {
  const context = useContext(FiltersContext);
  if (context === undefined) {
    throw new Error('useFiltersContext must be used within a FiltersProvider');
  }
  return context;
}
