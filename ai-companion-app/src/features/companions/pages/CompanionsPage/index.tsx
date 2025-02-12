import { memo } from 'react';
import { CompanionList } from '../../components/CompanionList/CompanionList';
import { FiltersProvider } from '../../context/FiltersContext';

export const CompanionsPage = memo(function CompanionsPage() {
  return (
    <div className="container mx-auto px-4 py-8">
      <FiltersProvider>
        <CompanionList />
      </FiltersProvider>
    </div>
  );
});
