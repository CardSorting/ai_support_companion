import { 
  Companion,
  CompanionFormData,
  CreateCompanionRequest,
  UpdateCompanionRequest,
  CompanionFilters,
  CompanionValidationError,
  CompanionUpdateFields
} from '../types/companion.types';
import { companionApi } from '../api/companionApi';

export class CompanionService {
  private validateCompanion(data: CompanionFormData): CompanionValidationError[] {
    const errors: CompanionValidationError[] = [];

    if (!data.name?.trim()) {
      errors.push({ field: 'name', message: 'Name is required' });
    }

    if (!data.instructions?.trim()) {
      errors.push({ field: 'instructions', message: 'Instructions are required' });
    }

    if (!data.personalityTraits?.length) {
      errors.push({ 
        field: 'personalityTraits', 
        message: 'At least one personality trait is required' 
      });
    }

    return errors;
  }

  private transformToCreateRequest(data: CompanionFormData): CreateCompanionRequest {
    return {
      name: data.name.trim(),
      personalityTraits: data.personalityTraits.map(trait => trait.trim()),
      instructions: data.instructions.trim(),
      description: data.description?.trim(),
      model: data.model || 'sophosympatheia/rogue-rose-103b-v0.2:free' // Default model
    };
  }

  private transformToUpdateRequest(
    id: string, 
    data: Partial<CompanionFormData>
  ): UpdateCompanionRequest {
    const updateFields: CompanionUpdateFields = {};

    if (data.name !== undefined) {
      updateFields.name = data.name.trim();
    }
    if (data.personalityTraits !== undefined) {
      updateFields.personalityTraits = data.personalityTraits.map(trait => trait.trim());
    }
    if (data.instructions !== undefined) {
      updateFields.instructions = data.instructions.trim();
    }
    if (data.description !== undefined) {
      updateFields.description = data.description.trim();
    }
    if (data.model !== undefined) {
      updateFields.model = data.model;
    }

    return {
      id,
      ...updateFields
    };
  }

  async createCompanion(data: CompanionFormData): Promise<{ 
    companion?: Companion; 
    errors?: CompanionValidationError[] 
  }> {
    const validationErrors = this.validateCompanion(data);
    if (validationErrors.length > 0) {
      return { errors: validationErrors };
    }

    const createRequest = this.transformToCreateRequest(data);
    const companion = await companionApi.createCompanion(createRequest);
    return { companion };
  }

  async updateCompanion(
    id: string, 
    data: Partial<CompanionFormData>
  ): Promise<{ 
    companion?: Companion; 
    errors?: CompanionValidationError[] 
  }> {
    // Only validate fields that are being updated
    const validationErrors = Object.keys(data).reduce((errors, key) => {
      const value = data[key as keyof CompanionFormData];
      if (value !== undefined) {
        const fieldErrors = this.validateCompanion({ 
          ...data, 
          [key]: value 
        } as CompanionFormData)
          .filter(error => error.field === key);
        errors.push(...fieldErrors);
      }
      return errors;
    }, [] as CompanionValidationError[]);

    if (validationErrors.length > 0) {
      return { errors: validationErrors };
    }

    const updateRequest = this.transformToUpdateRequest(id, data);
    const companion = await companionApi.updateCompanion(id, updateRequest);
    return { companion };
  }

  async getCompanion(id: string): Promise<Companion> {
    return companionApi.fetchCompanion(id);
  }

  async listCompanions(filters?: CompanionFilters): Promise<Companion[]> {
    return companionApi.fetchCompanions(filters);
  }

  async deleteCompanion(id: string): Promise<void> {
    await companionApi.deleteCompanion(id);
  }

  getDefaultTraits(): string[] {
    return [
      'Friendly',
      'Helpful',
      'Knowledgeable',
      'Creative',
      'Patient',
      'Empathetic',
      'Analytical',
      'Witty',
      'Professional',
      'Supportive'
    ];
  }
}

// Export a singleton instance
export const companionService = new CompanionService();
