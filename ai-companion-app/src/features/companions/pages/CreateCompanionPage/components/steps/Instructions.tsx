import React, { ChangeEvent } from 'react';
import { CompanionFormData, CompanionValidationError } from '../../../../types/companion.types';

interface InstructionsProps {
  formData: Pick<CompanionFormData, 'instructions' | 'model'>;
  errors: CompanionValidationError[];
  onChange: (field: keyof CompanionFormData, value: string) => void;
}

const AVAILABLE_MODELS = [
  { value: 'gpt-3.5-turbo', label: 'GPT-3.5 Turbo' },
  { value: 'gpt-4', label: 'GPT-4' },
  { value: 'claude-2', label: 'Claude 2' },
];

export const Instructions: React.FC<InstructionsProps> = ({
  formData,
  errors,
  onChange,
}) => {
  const getError = (field: keyof CompanionFormData) =>
    errors.find((error) => error.field === field)?.message;

  const handleChange = (field: keyof CompanionFormData) => (
    e: ChangeEvent<HTMLTextAreaElement | HTMLSelectElement>
  ) => {
    onChange(field, e.target.value);
  };

  return (
    <div className="space-y-6">
      <div>
        <h2 className="text-2xl font-bold mb-4">Instructions & Model</h2>
        <p className="text-gray-600 mb-6">
          Provide detailed instructions for your companion's behavior and select the AI model.
        </p>
      </div>

      <div className="space-y-4">
        <div className="w-full">
          <label className="block text-sm font-medium text-gray-700 mb-1">
            Instructions
          </label>
          <textarea
            id="instructions"
            value={formData.instructions}
            onChange={handleChange('instructions')}
            placeholder="Provide detailed instructions for how your companion should behave..."
            className={`w-full px-3 py-2 border rounded-md shadow-sm focus:outline-none focus:ring-2 focus:ring-blue-500 ${
              getError('instructions') ? 'border-red-500 focus:ring-red-500' : 'border-gray-300'
            }`}
            rows={6}
          />
          {getError('instructions') && (
            <p className="mt-1 text-sm text-red-600">{getError('instructions')}</p>
          )}
        </div>

        <div className="w-full">
          <label className="block text-sm font-medium text-gray-700 mb-1">
            AI Model
          </label>
          <select
            id="model"
            value={formData.model}
            onChange={handleChange('model')}
            className="w-full px-3 py-2 border border-gray-300 rounded-md shadow-sm focus:outline-none focus:ring-2 focus:ring-blue-500"
          >
            {AVAILABLE_MODELS.map((model) => (
              <option key={model.value} value={model.value}>
                {model.label}
              </option>
            ))}
          </select>
          {getError('model') && (
            <p className="mt-1 text-sm text-red-600">{getError('model')}</p>
          )}
        </div>
      </div>
    </div>
  );
};
