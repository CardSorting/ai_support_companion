import React, { useState, useEffect } from 'react';
import { CompanionFormData, CompanionValidationError } from '../../../../types/companion.types';
import { InstructionSection } from '../../../../components/Instructions/InstructionSection';
import { instructionSections, formatInstructions } from '../../../../data/instructionTemplates';

interface InstructionsProps {
  formData: Pick<CompanionFormData, 'instructions' | 'model'>;
  errors: CompanionValidationError[];
  onChange: (field: keyof CompanionFormData, value: string) => void;
}

export const Instructions: React.FC<InstructionsProps> = ({
  formData,
  errors,
  onChange,
}) => {
  const [sectionValues, setSectionValues] = useState<Record<string, string>>(() => {
    // Try to parse existing instructions into sections
    const existingInstructions = formData.instructions;
    if (!existingInstructions) {
      return Object.fromEntries(instructionSections.map(section => [section.id, '']));
    }

    const sections: Record<string, string> = {};
    instructionSections.forEach(section => {
      const sectionMatch = existingInstructions.match(
        new RegExp(`${section.title}:\\n([\\s\\S]*?)(?=\\n\\w+:|$)`)
      );
      sections[section.id] = sectionMatch ? sectionMatch[1].trim() : '';
    });
    return sections;
  });

  const getError = (field: keyof CompanionFormData) =>
    errors.find((error) => error.field === field)?.message;

  useEffect(() => {
    // Update the main instructions field when sections change
    const formattedInstructions = formatInstructions(sectionValues);
    if (formattedInstructions !== formData.instructions) {
      onChange('instructions', formattedInstructions);
    }
  }, [sectionValues, onChange]);

  const handleSectionChange = (sectionId: string, value: string) => {
    setSectionValues(prev => ({
      ...prev,
      [sectionId]: value
    }));
  };

  const totalCharacters = Object.values(sectionValues).reduce(
    (sum, value) => sum + value.length,
    0
  );

  return (
    <div className="space-y-8">
      <div>
        <h2 className="text-2xl font-bold mb-4">Instructions</h2>
        <p className="text-gray-600">
          Define how your companion should behave and interact. Be specific and provide clear guidelines for each aspect.
        </p>
      </div>

      {getError('instructions') && (
        <div className="p-3 bg-red-50 text-red-700 rounded-md">
          {getError('instructions')}
        </div>
      )}

      <div className="space-y-8">
        {instructionSections.map((section) => (
          <InstructionSection
            key={section.id}
            title={section.title}
            description={section.description}
            placeholder={section.placeholder}
            examples={section.examples}
            value={sectionValues[section.id]}
            onChange={(value) => handleSectionChange(section.id, value)}
          />
        ))}
      </div>

      <div className="mt-6 p-4 bg-gray-50 rounded-lg">
        <div className="flex items-center justify-between">
          <span className="text-sm text-gray-600">
            Total length: {totalCharacters} characters
          </span>
          {totalCharacters < 200 && (
            <span className="text-sm text-yellow-600">
              Add more detail for better results
            </span>
          )}
          {totalCharacters > 1500 && (
            <span className="text-sm text-green-600">
              Good level of detail
            </span>
          )}
        </div>
      </div>

      <div className="mt-6">
        <label className="block text-sm font-medium text-gray-700 mb-2">
          Model
        </label>
        <select
          value={formData.model}
          onChange={(e) => onChange('model', e.target.value)}
          className="w-full px-3 py-2 border border-gray-300 rounded-md shadow-sm focus:outline-none focus:ring-2 focus:ring-blue-500"
        >
          <option value="gpt-3.5-turbo">GPT-3.5 Turbo (Balanced)</option>
          <option value="gpt-4">GPT-4 (Most Capable)</option>
        </select>
        <p className="mt-1 text-sm text-gray-500">
          Choose the AI model that will power your companion. GPT-4 is more capable but may be slower and more expensive.
        </p>
      </div>
    </div>
  );
};
