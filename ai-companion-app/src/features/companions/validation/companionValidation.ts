import { CompanionFormData, CompanionValidationError } from '../types/companion.types';

export const validateCompanionForm = (
  data: Partial<CompanionFormData>
): CompanionValidationError[] => {
  const errors: CompanionValidationError[] = [];

  // Name validation
  if (!data.name?.trim()) {
    errors.push({
      field: 'name',
      message: 'Name is required',
    });
  } else {
    if (data.name.length < 2) {
      errors.push({
        field: 'name',
        message: 'Name must be at least 2 characters long',
      });
    }
    if (data.name.length > 100) {
      errors.push({
        field: 'name',
        message: 'Name cannot exceed 100 characters',
      });
    }
  }

  // Personality traits validation
  if (!data.personalityTraits || data.personalityTraits.length === 0) {
    errors.push({
      field: 'personalityTraits',
      message: 'At least one personality trait is required',
    });
  }

  // Instructions validation
  if (!data.instructions?.trim()) {
    errors.push({
      field: 'instructions',
      message: 'Instructions are required',
    });
  } else {
    if (data.instructions.length < 50) {
      errors.push({
        field: 'instructions',
        message: 'Instructions must be at least 50 characters long',
      });
    }
    if (data.instructions.length > 2000) {
      errors.push({
        field: 'instructions',
        message: 'Instructions cannot exceed 2000 characters',
      });
    }
  }

  // Description validation (optional field)
  if (data.description && data.description.length > 500) {
    errors.push({
      field: 'description',
      message: 'Description cannot exceed 500 characters',
    });
  }

  return errors;
};

export const validateField = (
  field: keyof CompanionFormData,
  value: any
): string | null => {
  const dummyData: Partial<CompanionFormData> = {
    [field]: value,
  };

  const errors = validateCompanionForm(dummyData);
  const fieldError = errors.find((error) => error.field === field);
  return fieldError ? fieldError.message : null;
};
