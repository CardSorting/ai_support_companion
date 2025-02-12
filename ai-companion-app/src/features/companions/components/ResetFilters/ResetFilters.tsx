import { memo } from 'react';
import { Button } from '../../../../components/UI/Button';
import { useFiltersContext } from '../../context/FiltersContext';

export const ResetFilters = memo(function ResetFilters() {
  const { filters, resetFilters } = useFiltersContext();
  const hasActiveFilters = filters.categories.length > 0;

  if (!hasActiveFilters) {
    return null;
  }

  return (
    <Button
      variant="outline"
      size="sm"
      onClick={resetFilters}
      className="ml-4"
    >
      Clear Filters
    </Button>
  );
});
