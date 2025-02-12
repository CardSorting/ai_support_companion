import React from 'react';
import { getTraitDescription, getTraitCategory } from '../../data/personalityTraits';

interface TraitCardProps {
  trait: string;
  isSelected: boolean;
  onClick: () => void;
}

export const TraitCard: React.FC<TraitCardProps> = ({
  trait,
  isSelected,
  onClick,
}) => {
  const description = getTraitDescription(trait);
  const category = getTraitCategory(trait);

  return (
    <div
      onClick={onClick}
      className={`
        relative p-4 rounded-lg border cursor-pointer transition-all
        ${
          isSelected
            ? 'border-blue-500 bg-blue-50 shadow-md'
            : 'border-gray-200 hover:border-blue-300 hover:bg-gray-50'
        }
      `}
    >
      <div className="flex flex-col gap-2">
        <div className="flex items-center justify-between">
          <span className="font-medium text-gray-900">{trait}</span>
          {category && (
            <span className="text-xs text-gray-500">{category}</span>
          )}
        </div>
        <p className="text-sm text-gray-600">{description}</p>
      </div>
      {isSelected && (
        <div className="absolute top-2 right-2">
          <div className="w-2 h-2 rounded-full bg-blue-500" />
        </div>
      )}
    </div>
  );
};
