export interface Companion {
  id: string;
  name: string;
  personalityTraits: string[];
  model: string;
  instructions: string;
  description?: string;
  imageUrl?: string;
  imageUrlThumbnail?: string;
  createdAt: string;
  updatedAt: string;
}

export interface CompanionFormData {
  name: string;
  personalityTraits: string[];
  model?: string;
  instructions: string;
  description?: string;
  imageUrl?: string;
  imageUrlThumbnail?: string;
}

export type CreateCompanionRequest = Omit<CompanionFormData, 'id'>;
export type CompanionUpdateFields = {
  name?: string;
  personalityTraits?: string[];
  model?: string;
  instructions?: string;
  description?: string;
};

export type UpdateCompanionRequest = CompanionUpdateFields & { id: string };

export interface CompanionFilters {
  searchTerm?: string;
  sortBy?: 'name' | 'createdAt';
  sortOrder?: 'asc' | 'desc';
}

export interface CompanionValidationError {
  field: keyof CompanionFormData;
  message: string;
}
