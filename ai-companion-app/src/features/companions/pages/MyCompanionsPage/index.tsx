import { memo } from 'react';
import { useCurrentUser } from '../../../../hooks/useCurrentUser';
import { CompanionList } from '../../components/CompanionList/CompanionList';
import { FiltersProvider } from '../../context/FiltersContext';

export const MyCompanionsPage = memo(function MyCompanionsPage() {
  const { user } = useCurrentUser();

  return (
    <div className="container mx-auto px-4 py-8">
      <h1 className="text-3xl font-bold mb-6">My AI Companions</h1>
      <FiltersProvider>
        <CompanionList creatorId={user?.id} />
      </FiltersProvider>
    </div>
  );
});
