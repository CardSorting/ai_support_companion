import React from 'react';
import { useNavigate } from 'react-router-dom';
import { CompanionFormData } from '../../../types/companion.types';
import { useCompanionForm } from '../../../hooks/useCompanionForm';
import { useCompanionCreation } from '../../../hooks/useCompanionCreation';
import { StepIndicator } from './StepIndicator';
import { BasicInfo } from './steps/BasicInfo';
import { Personality } from './steps/Personality';
import { Instructions } from './steps/Instructions';
import { Button } from '../../../../../components/UI/Button';

const FORM_STEPS = [
  {
    title: 'Basic Info',
    description: 'Name and description',
  },
  {
    title: 'Personality',
    description: 'Define traits',
  },
  {
    title: 'Instructions',
    description: 'Behavior and model',
  },
];

export const CreateCompanionForm: React.FC = () => {
  const navigate = useNavigate();
  const {
    formData,
    errors,
    currentStep,
    isValid,
    handleChange,
    handleNextStep,
    handlePrevStep,
    validateCurrentStep,
  } = useCompanionForm();

  const { create, isLoading, error } = useCompanionCreation();

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (validateCurrentStep()) {
      try {
        await create(formData);
      } catch (err) {
        // Error handling is managed by useCompanionCreation
      }
    }
  };

  const renderStep = () => {
    switch (currentStep) {
      case 0:
        return (
          <BasicInfo
            formData={formData}
            errors={errors}
            onChange={handleChange}
          />
        );
      case 1:
        return (
          <Personality
            formData={formData}
            errors={errors}
            onChange={handleChange}
          />
        );
      case 2:
        return (
          <Instructions
            formData={formData}
            errors={errors}
            onChange={handleChange}
          />
        );
      default:
        return null;
    }
  };

  return (
    <form onSubmit={handleSubmit} className="max-w-3xl mx-auto p-6">
      <StepIndicator currentStep={currentStep} steps={FORM_STEPS} />

      <div className="mt-8">{renderStep()}</div>

      {error && (
        <div className="mt-4 p-3 bg-red-50 text-red-700 rounded-md">
          {error.message}
        </div>
      )}

      <div className="mt-8 flex justify-between">
        <Button
          type="button"
          onClick={() => navigate('/companions')}
          variant="secondary"
        >
          Cancel
        </Button>

        <div className="flex gap-3">
          {currentStep > 0 && (
            <Button
              type="button"
              onClick={handlePrevStep}
              variant="secondary"
              disabled={isLoading}
            >
              Previous
            </Button>
          )}

          {currentStep < FORM_STEPS.length - 1 ? (
            <Button
              type="button"
              onClick={handleNextStep}
              disabled={isLoading}
            >
              Next
            </Button>
          ) : (
            <Button
              type="submit"
              disabled={!isValid || isLoading}
              isLoading={isLoading}
            >
              Create Companion
            </Button>
          )}
        </div>
      </div>
    </form>
  );
};
