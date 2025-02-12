import React, { useState, KeyboardEvent, ChangeEvent } from 'react';
import { CompanionFormData, CompanionValidationError } from '../../../../types/companion.types';
import { Input } from '../../../../../../components/UI/Input';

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
  const [traitInput, setTraitInput] = useState('');

  const getError = (field: keyof CompanionFormData) =>
    errors.find((error) => error.field === field)?.message;

  const handleAddTrait = () => {
    if (traitInput.trim() && !formData.personalityTraits.includes(traitInput.trim())) {
      onChange('personalityTraits', [...formData.personalityTraits, traitInput.trim()]);
      setTraitInput('');
    }
  };

  const handleKeyPress = (e: KeyboardEvent<HTMLInputElement>) => {
    if (e.key === 'Enter') {
      e.preventDefault();
      handleAddTrait();
    }
  };

  const handleRemoveTrait = (trait: string) => {
    onChange(
      'personalityTraits',
      formData.personalityTraits.filter((t) => t !== trait)
    );
  };

  return (
    <div className="space-y-6">
      <div>
        <h2 className="text-2xl font-bold mb-4">Personality Traits</h2>
        <p className="text-gray-600 mb-6">
          Define your companion's personality by adding traits.
        </p>
      </div>

      <div className="space-y-4">
        <div className="flex gap-2">
          <Input
            label="Add Trait"
            id="trait-input"
            value={traitInput}
            onChange={(e: ChangeEvent<HTMLInputElement>) => setTraitInput(e.target.value)}
            onKeyPress={handleKeyPress}
            placeholder="Enter a personality trait"
            className="flex-1"
          />
          <button
            type="button"
            onClick={handleAddTrait}
            className="mt-6 px-4 py-2 bg-blue-500 text-white rounded-md hover:bg-blue-600 focus:outline-none focus:ring-2 focus:ring-blue-500 focus:ring-offset-2"
          >
            Add
          </button>
        </div>

        {getError('personalityTraits') && (
          <p className="text-sm text-red-600">{getError('personalityTraits')}</p>
        )}

        <div className="flex flex-wrap gap-2 mt-4">
          {formData.personalityTraits.map((trait) => (
            <div
              key={trait}
              className="flex items-center gap-2 px-3 py-1 bg-gray-100 rounded-full"
            >
              <span>{trait}</span>
              <button
                type="button"
                onClick={() => handleRemoveTrait(trait)}
                className="text-gray-500 hover:text-red-500 focus:outline-none"
              >
                ×
              </button>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};
