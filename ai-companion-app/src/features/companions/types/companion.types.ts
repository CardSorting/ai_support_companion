export type CompanionVisibility = 'public' | 'private';

export interface Companion {
  id: string;
  name: string;
  personalityTraits: string[];
  instructions: string;
  description?: string;
  imageUrl?: string;
  imageUrlThumbnail?: string;
  createdAt: string;
  updatedAt: string;
  visibility: CompanionVisibility;
  creatorId: string;
  creatorName?: string;
}

export interface CompanionFormData {
  name: string;
  personalityTraits: string[];
  instructions: string;
  description?: string;
  imageUrl?: string;
  imageUrlThumbnail?: string;
  visibility?: CompanionVisibility;
}

export type CreateCompanionRequest = Omit<CompanionFormData, 'id'>;
export type CompanionUpdateFields = {
  name?: string;
  personalityTraits?: string[];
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
