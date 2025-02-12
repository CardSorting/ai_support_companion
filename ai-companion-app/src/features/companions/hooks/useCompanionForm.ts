import { useState, useCallback } from 'react';
import { CompanionFormData, CompanionValidationError } from '../types/companion.types';
import { validateCompanionForm, validateField } from '../validation/companionValidation';

export interface UseCompanionForm {
  formData: CompanionFormData;
  errors: CompanionValidationError[];
  currentStep: number;
  isValid: boolean;
  handleChange: (field: keyof CompanionFormData, value: any) => void;
  handleNextStep: () => void;
  handlePrevStep: () => void;
  validateCurrentStep: () => boolean;
  resetForm: () => void;
}

const INITIAL_FORM_DATA: CompanionFormData = {
  name: '',
  personalityTraits: [],
  instructions: '',
  description: '',
  model: 'gpt-3.5-turbo',
};

const STEPS_FIELDS: Record<number, Array<keyof CompanionFormData>> = {
  0: [], // Template selection step (no validation required)
  1: ['name', 'description'],
  2: ['personalityTraits'],
  3: ['instructions', 'model'],
};

export const useCompanionForm = (): UseCompanionForm => {
  const [formData, setFormData] = useState<CompanionFormData>(INITIAL_FORM_DATA);
  const [currentStep, setCurrentStep] = useState(0);
  const [errors, setErrors] = useState<CompanionValidationError[]>([]);

  const handleChange = useCallback((field: keyof CompanionFormData, value: any) => {
    setFormData((prev) => ({ ...prev, [field]: value }));
    const fieldError = validateField(field, value);
    setErrors((prev) =>
      prev.filter((error) => error.field !== field).concat(
        fieldError ? [{ field, message: fieldError }] : []
      )
    );
  }, []);

  const validateCurrentStep = useCallback(() => {
    // Skip validation for template selection step
    if (currentStep === 0) {
      return true;
    }

    const currentFields = STEPS_FIELDS[currentStep];
    const stepData = Object.fromEntries(
      Object.entries(formData).filter(([key]) =>
        currentFields.includes(key as keyof CompanionFormData)
      )
    );
    
    const stepErrors = validateCompanionForm(stepData);
    const hasErrors = stepErrors.some((error) =>
      currentFields.includes(error.field)
    );
    
    setErrors(stepErrors);
    return !hasErrors;
  }, [currentStep, formData]);

  const handleNextStep = useCallback(() => {
    // Allow proceeding from template step without validation
    if (currentStep === 0 || (validateCurrentStep() && currentStep < Object.keys(STEPS_FIELDS).length - 1)) {
      setCurrentStep((prev) => prev + 1);
    }
  }, [currentStep, validateCurrentStep]);

  const handlePrevStep = useCallback(() => {
    if (currentStep > 0) {
      setCurrentStep((prev) => prev - 1);
    }
  }, [currentStep]);

  const resetForm = useCallback(() => {
    setFormData(INITIAL_FORM_DATA);
    setCurrentStep(0);
    setErrors([]);
  }, []);

  const isValid = errors.length === 0 && Object.values(formData).some(Boolean);

  return {
    formData,
    errors,
    currentStep,
    isValid,
    handleChange,
    handleNextStep,
    handlePrevStep,
    validateCurrentStep,
    resetForm,
  };
};
