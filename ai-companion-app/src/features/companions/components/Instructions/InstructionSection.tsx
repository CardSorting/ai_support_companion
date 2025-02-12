import React, { useState } from 'react';

interface InstructionSectionProps {
  title: string;
  description: string;
  placeholder: string;
  examples: string[];
  value: string;
  onChange: (value: string) => void;
}

export const InstructionSection: React.FC<InstructionSectionProps> = ({
  title,
  description,
  placeholder,
  examples,
  value,
  onChange,
}) => {
  const [showExamples, setShowExamples] = useState(false);

  const handleExampleClick = (example: string) => {
    onChange(example);
    setShowExamples(false);
  };

  return (
    <div className="space-y-4">
      <div>
        <h3 className="text-lg font-semibold text-gray-900">{title}</h3>
        <p className="text-sm text-gray-600 mt-1">{description}</p>
      </div>

      <div className="relative">
        <textarea
          value={value}
          onChange={(e) => onChange(e.target.value)}
          placeholder={placeholder}
          className={`
            w-full px-3 py-2 border rounded-md shadow-sm
            focus:outline-none focus:ring-2 focus:ring-blue-500
            min-h-[100px] resize-y
            ${value ? 'border-gray-300' : 'border-gray-300 hover:border-gray-400'}
          `}
        />

        <button
          type="button"
          onClick={() => setShowExamples(!showExamples)}
          className="absolute top-2 right-2 text-sm text-blue-600 hover:text-blue-700 focus:outline-none"
        >
          {showExamples ? 'Hide Examples' : 'Show Examples'}
        </button>

        {showExamples && (
          <div className="mt-2 p-4 bg-gray-50 rounded-md border border-gray-200">
            <h4 className="text-sm font-medium text-gray-700 mb-2">Examples:</h4>
            <div className="space-y-2">
              {examples.map((example, index) => (
                <div
                  key={index}
                  onClick={() => handleExampleClick(example)}
                  className="p-2 bg-white rounded border border-gray-200 cursor-pointer hover:border-blue-300 hover:bg-blue-50 transition-colors"
                >
                  <p className="text-sm text-gray-600">{example}</p>
                </div>
              ))}
            </div>
          </div>
        )}
      </div>

      {value && (
        <div className="flex items-center justify-between text-sm text-gray-500">
          <span>{value.length} characters</span>
          {value.length < 50 && (
            <span className="text-yellow-600">
              Add more detail for better results
            </span>
          )}
        </div>
      )}
    </div>
  );
};
