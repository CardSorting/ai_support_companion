import React from 'react';
import { TraitCard } from './TraitCard';
import { traitCategories, getComplementaryTraits } from '../../data/personalityTraits';

interface TraitCategorySectionProps {
  selectedTraits: string[];
  onTraitToggle: (trait: string) => void;
}

export const TraitCategorySection: React.FC<TraitCategorySectionProps> = ({
  selectedTraits,
  onTraitToggle,
}) => {
  const complementaryTraits = getComplementaryTraits(selectedTraits);

  return (
    <div className="space-y-8">
      {selectedTraits.length > 0 && (
        <div className="bg-blue-50 p-4 rounded-lg">
          <h3 className="text-lg font-semibold text-blue-900 mb-2">
            Selected Traits
          </h3>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            {selectedTraits.map((trait) => (
              <TraitCard
                key={trait}
                trait={trait}
                isSelected={true}
                onClick={() => onTraitToggle(trait)}
              />
            ))}
          </div>
        </div>
      )}

      {complementaryTraits.length > 0 && (
        <div className="bg-green-50 p-4 rounded-lg">
          <h3 className="text-lg font-semibold text-green-900 mb-2">
            Suggested Complementary Traits
          </h3>
          <p className="text-sm text-green-700 mb-4">
            These traits would add balance to your companion's personality
          </p>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            {complementaryTraits.map((trait) => (
              <TraitCard
                key={trait}
                trait={trait}
                isSelected={false}
                onClick={() => onTraitToggle(trait)}
              />
            ))}
          </div>
        </div>
      )}

      {traitCategories.map((category) => (
        <div key={category.name} className="space-y-4">
          <div>
            <h3 className="text-lg font-semibold text-gray-900">
              {category.name}
            </h3>
            <p className="text-sm text-gray-600">{category.description}</p>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            {category.traits.map((trait) => (
              <TraitCard
                key={trait}
                trait={trait}
                isSelected={selectedTraits.includes(trait)}
                onClick={() => onTraitToggle(trait)}
              />
            ))}
          </div>
        </div>
      ))}
    </div>
  );
};
