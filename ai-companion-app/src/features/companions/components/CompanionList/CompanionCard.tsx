import { memo } from 'react';
import { CompanionCardProps } from './CompanionCard.types';
import { CompanionCardActions } from '../CompanionList/CompanionCardActions';
import { useCurrentUser } from '../../../../hooks/useCurrentUser';

export const CompanionCard = memo(function CompanionCard({ 
  companion,
  onEdit,
  onDelete,
  isDeleting
}: CompanionCardProps) {
  const { user } = useCurrentUser();
  const isCreator = user?.id === companion.creatorId;

  return (
    <div className="bg-white rounded-lg shadow-sm border border-gray-200 p-4 hover:shadow-md transition-shadow">
      <div className="flex justify-between items-start mb-4">
        <div className="flex items-start gap-4">
          <div className="w-16 h-16 rounded-lg overflow-hidden flex-shrink-0">
            <img
              src={companion.imageUrl || '/placeholder-companion.svg'}
              alt={companion.name}
              className="w-full h-full object-cover"
            />
          </div>
          <div>
            <h3 className="text-lg font-semibold text-gray-900">{companion.name}</h3>
            <div className="flex items-center gap-2 text-sm text-gray-500">
              <span>{companion.visibility === 'public' ? 'Public' : 'Private'}</span>
              <span>•</span>
              <span>By {companion.creatorName || 'Unknown'}</span>
            </div>
          </div>
        </div>
        {isCreator && (
          <CompanionCardActions
            onEdit={() => onEdit(companion.id)}
            onDelete={async () => await onDelete(companion.id)}
            isDeleting={isDeleting}
          />
        )}
      </div>

      {companion.description && (
        <p className="text-gray-700 text-sm mb-4">{companion.description}</p>
      )}

      <div className="space-y-3">
        <div>
          <h4 className="text-sm font-medium text-gray-700 mb-1">Personality Traits</h4>
          <div className="flex flex-wrap gap-2">
            {companion.personalityTraits.map((trait) => (
              <span
                key={trait}
                className="inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-medium bg-blue-100 text-blue-800"
              >
                {trait}
              </span>
            ))}
          </div>
        </div>

        <div>
          <h4 className="text-sm font-medium text-gray-700 mb-1">Instructions</h4>
          <p className="text-sm text-gray-600 line-clamp-3">{companion.instructions}</p>
        </div>

        <div className="flex justify-between items-center text-xs text-gray-500 pt-2 border-t">
          <span>Created: {new Date(companion.createdAt).toLocaleDateString()}</span>
          <span>Updated: {new Date(companion.updatedAt).toLocaleDateString()}</span>
        </div>
      </div>
    </div>
  );
});
