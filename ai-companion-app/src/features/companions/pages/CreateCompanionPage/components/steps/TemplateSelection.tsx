import React from 'react';
import { CompanionTemplate, companionTemplates, getTemplateCategories } from '../../../../data/companionTemplates';

interface TemplateSelectionProps {
  onSelectTemplate: (template: CompanionTemplate) => void;
  onSkipTemplate: () => void;
}

export const TemplateSelection: React.FC<TemplateSelectionProps> = ({
  onSelectTemplate,
  onSkipTemplate,
}) => {
  const categories = getTemplateCategories();

  return (
    <div className="space-y-6">
      <div>
        <h2 className="text-2xl font-bold mb-4">Choose a Template</h2>
        <p className="text-gray-600 mb-6">
          Start with a template to quickly create your companion, or start from scratch.
        </p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        {categories.map((category) => (
          <div key={category} className="space-y-4">
            <h3 className="text-lg font-semibold text-gray-700">{category}</h3>
            <div className="space-y-4">
              {companionTemplates
                .filter((template) => template.category === category)
                .map((template) => (
                  <div
                    key={template.id}
                    className="p-4 border rounded-lg hover:border-blue-500 cursor-pointer transition-colors"
                    onClick={() => onSelectTemplate(template)}
                  >
                    <div className="flex items-start justify-between">
                      <div>
                        <h4 className="font-medium text-gray-900">
                          {template.name}
                        </h4>
                        <p className="text-sm text-gray-500 mt-1">
                          {template.description}
                        </p>
                      </div>
                    </div>
                    <div className="mt-3 flex flex-wrap gap-2">
                      {template.personalityTraits.map((trait) => (
                        <span
                          key={trait}
                          className="inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-medium bg-blue-100 text-blue-800"
                        >
                          {trait}
                        </span>
                      ))}
                    </div>
                  </div>
                ))}
            </div>
          </div>
        ))}
      </div>

      <div className="mt-8 flex justify-center">
        <button
          onClick={onSkipTemplate}
          className="text-sm text-gray-500 hover:text-gray-700 underline"
        >
          Start from scratch instead
        </button>
      </div>
    </div>
  );
};
