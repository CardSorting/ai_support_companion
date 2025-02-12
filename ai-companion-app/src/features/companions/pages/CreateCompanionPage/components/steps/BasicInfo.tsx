import React, { ChangeEvent } from 'react';
import { CompanionFormData, CompanionValidationError } from '../../../../types/companion.types';
import { Input } from '../../../../../../components/UI/Input';
import { ImageUpload } from '../../../../../../components/UI/ImageUpload';

interface BasicInfoProps {
  formData: Pick<CompanionFormData, 'name' | 'description' | 'imageUrl' | 'imageUrlThumbnail'>;
  errors: CompanionValidationError[];
  onChange: (field: keyof CompanionFormData, value: string) => void;
}

export const BasicInfo: React.FC<BasicInfoProps> = ({
  formData,
  errors,
  onChange,
}) => {
  const getError = (field: keyof CompanionFormData) =>
    errors.find((error) => error.field === field)?.message;

  const handleChange = (field: keyof CompanionFormData) => (
    e: ChangeEvent<HTMLInputElement | HTMLTextAreaElement>
  ) => {
    onChange(field, e.target.value);
  };

  return (
    <div className="space-y-6">
      <div>
        <h2 className="text-2xl font-bold mb-4">Basic Information</h2>
        <p className="text-gray-600 mb-6">
          Let's start with the basic details of your companion.
        </p>
      </div>

      <div className="space-y-6">
        <div>
          <label className="block text-sm font-medium text-gray-700 mb-2">
            Profile Images
          </label>
          <p className="text-sm text-gray-500 mb-4">
            Upload a main profile image and optionally a custom thumbnail that will be displayed in the companion list (40x40).
            If no thumbnail is provided, the main image will be used.
          </p>
          <ImageUpload
            onImageUpload={(imageUrl, thumbnailUrl) => {
              onChange('imageUrl', imageUrl);
              onChange('imageUrlThumbnail', thumbnailUrl);
            }}
            defaultImage={formData.imageUrl}
            defaultThumbnail={formData.imageUrlThumbnail}
            className="max-w-md"
          />
          {getError('imageUrl') && (
            <p className="mt-1 text-sm text-red-600">{getError('imageUrl')}</p>
          )}
        </div>

        <Input
          label="Name"
          id="name"
          value={formData.name}
          onChange={handleChange('name')}
          error={getError('name')}
          placeholder="Enter companion name"
          required
        />

        <div className="w-full">
          <label className="block text-sm font-medium text-gray-700 mb-1">
            Description
          </label>
          <textarea
            id="description"
            value={formData.description || ''}
            onChange={handleChange('description')}
            placeholder="Describe your companion (optional)"
            className={`w-full px-3 py-2 border rounded-md shadow-sm focus:outline-none focus:ring-2 focus:ring-blue-500 ${
              getError('description') ? 'border-red-500 focus:ring-red-500' : 'border-gray-300'
            }`}
            rows={4}
          />
          {getError('description') && (
            <p className="mt-1 text-sm text-red-600">{getError('description')}</p>
          )}
        </div>
      </div>
    </div>
  );
};
