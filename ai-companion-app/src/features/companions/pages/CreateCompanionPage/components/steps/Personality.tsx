import React from 'react';
import { CompanionFormData, CompanionValidationError } from '../../../../types/companion.types';
import { TraitCategorySection } from '../../../../components/PersonalityTraits/TraitCategorySection';

interface PersonalityProps {
  formData: Pick<CompanionFormData, 'personalityTraits'>;
  errors: CompanionValidationError[];
  onChange: (field: keyof CompanionFormData, value: string[]) => void;
}

export const Personality: React.FC<PersonalityProps> = ({
  formData,
  errors,
  onChange,
}) => {
  const getError = (field: keyof CompanionFormData) =>
    errors.find((error) => error.field === field)?.message;

  const handleTraitToggle = (trait: string) => {
    const currentTraits = formData.personalityTraits;
    const newTraits = currentTraits.includes(trait)
      ? currentTraits.filter((t) => t !== trait)
      : [...currentTraits, trait];
    onChange('personalityTraits', newTraits);
  };

  return (
    <div className="space-y-6">
      <div>
        <h2 className="text-2xl font-bold mb-4">Personality Traits</h2>
        <p className="text-gray-600 mb-6">
          Select traits that define your companion's personality. Choose traits that complement each other to create a well-rounded character.
        </p>
      </div>

      {getError('personalityTraits') && (
        <div className="p-3 bg-red-50 text-red-700 rounded-md mb-6">
          {getError('personalityTraits')}
        </div>
      )}

      <TraitCategorySection
        selectedTraits={formData.personalityTraits}
        onTraitToggle={handleTraitToggle}
      />

      {formData.personalityTraits.length > 0 && (
        <div className="mt-6 p-4 bg-gray-50 rounded-lg">
          <h3 className="text-lg font-semibold text-gray-900 mb-2">
            Selected Traits Summary
          </h3>
          <p className="text-gray-600">
            Your companion will be{' '}
            {formData.personalityTraits
              .map((trait, index, array) => {
                if (index === 0) return trait.toLowerCase();
                if (index === array.length - 1) return `and ${trait.toLowerCase()}`;
                return trait.toLowerCase();
              })
              .join(', ')}
            .
          </p>
        </div>
      )}
    </div>
  );
};
