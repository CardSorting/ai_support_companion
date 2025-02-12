import { memo } from 'react';
import { Link } from 'react-router-dom';
import { Button } from '../../../../components/UI/Button';
import { CompanionCard } from './CompanionCard';
import { useCompanionList } from './hooks/useCompanionList';
import { FilterSidebar } from '../FilterSidebar/FilterSidebar';
import { SortControls } from '../SortControls/SortControls';
import { PaginationControls } from '../PaginationControls/PaginationControls';
import { ResetFilters } from '../ResetFilters/ResetFilters';
import { useFiltersContext } from '../../context/FiltersContext';
import { CompanionVisibility } from '../../types/companion.types';

interface CompanionListProps {
  creatorId?: string;
  visibility?: CompanionVisibility;
}

export const CompanionList = memo(function CompanionList({ creatorId, visibility }: CompanionListProps) {
  const {
    filters,
    toggleCategory,
    updateSort,
    updatePage
  } = useFiltersContext();

  const {
    companions,
    isLoading,
    error,
    pagination,
    deleteInProgress,
    handleEdit,
    handleDelete
  } = useCompanionList({
    filters: {
      ...filters,
      ...(creatorId ? { creatorId } : {}),
      visibility: visibility ?? (creatorId ? undefined : 'public')
    }
  });

  if (isLoading) {
    return (
      <div className="flex items-center justify-center min-h-[400px]">
        <div className="w-8 h-8 border-t-2 border-b-2 border-gray-900 rounded-full animate-spin" />
      </div>
    );
  }

  if (error) {
    return (
      <div className="text-center py-12">
        <div className="text-red-600 mb-4">{error}</div>
        <Button onClick={() => window.location.reload()}>
          Try Again
        </Button>
      </div>
    );
  }

  if (companions.length === 0 && filters.categories.length === 0) {
    return (
      <div className="text-center py-12">
        <h3 className="text-lg font-medium text-gray-900 mb-2">
          No companions yet
        </h3>
        <p className="text-gray-500 mb-6">
          Create your first AI companion to get started
        </p>
        <Link to="/companions/new">
          <Button>Create Companion</Button>
        </Link>
      </div>
    );
  }

  return (
    <div className="flex">
      <FilterSidebar
        selectedCategories={filters.categories}
        onCategoryToggle={toggleCategory}
      />

      <div className="flex-1 pl-8">
        <div className="flex justify-between items-center mb-6">
          <ResetFilters />
          <SortControls
            sortBy={filters.sortBy}
            sortOrder={filters.sortOrder}
            onSortChange={updateSort}
          />
        </div>

        {companions.length === 0 ? (
          <div className="text-center py-12">
            <p className="text-gray-500">
              No companions found matching the selected filters
            </p>
          </div>
        ) : (
          <>
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
              {companions.map((companion) => (
                <CompanionCard
                  key={companion.id}
                  companion={companion}
                  onEdit={handleEdit}
                  onDelete={handleDelete}
                  isDeleting={deleteInProgress === companion.id}
                />
              ))}
            </div>

            <PaginationControls
              pagination={pagination}
              onPageChange={updatePage}
            />
          </>
        )}
      </div>
    </div>
  );
});
