import axios, { AxiosError } from 'axios';
import { 
  Companion,
  CreateCompanionRequest,
  UpdateCompanionRequest,
  CompanionFilters 
} from '../types/companion.types';
import { ApiErrorResponse, ApiResponse } from './types';
import { transformKeysToCamelCase, transformKeysToSnakeCase, toSnakeCase, toCamelCase } from '../utils/transformers';

const DEFAULT_MODEL = "sophosympatheia/rogue-rose-103b-v0.2:free";

const API_BASE_URL = `${import.meta.env.VITE_API_BASE_URL || 'http://localhost:8080'}/api/v1`;

class CompanionApiError extends Error {
  constructor(
    message: string,
    public statusCode: number,
    public originalError: Error
  ) {
    super(message);
    this.name = 'CompanionApiError';
  }
}

export class CompanionApi {
  private baseUrl: string;

  constructor(baseUrl: string = API_BASE_URL) {
    this.baseUrl = baseUrl;
  }

  private handleError(error: unknown): never {
    if (axios.isAxiosError(error)) {
      const axiosError = error as AxiosError<ApiErrorResponse>;
      const errorMessage = axiosError.response?.data?.message || 'An error occurred while communicating with the server';
      const statusCode = axiosError.response?.status || 500;
      throw new CompanionApiError(errorMessage, statusCode, error);
    }
    throw error;
  }

  async fetchCompanions(filters?: CompanionFilters): Promise<Companion[]> {
    try {
      const params = new URLSearchParams();
      if (filters?.searchTerm) params.append('search', filters.searchTerm);
      if (filters?.sortBy) params.append('sort_by', toSnakeCase(filters.sortBy));
      if (filters?.sortOrder) params.append('sort_order', filters.sortOrder);

      const response = await axios.get<ApiResponse<Companion[]>>(`${this.baseUrl}/companions`, { params });
      return response.data.data.map(companion => transformKeysToCamelCase(companion) as Companion);
    } catch (error) {
      console.error('Error fetching companions:', error);
      return []; // Return empty array on error instead of throwing
    }
  }

  async fetchCompanion(id: string): Promise<Companion> {
    try {
      const response = await axios.get<ApiResponse<Companion>>(`${this.baseUrl}/companions/${id}`);
      return transformKeysToCamelCase(response.data.data) as Companion;
    } catch (error) {
      this.handleError(error);
    }
  }

  async createCompanion(data: CreateCompanionRequest): Promise<Companion> {
    try {
      const requestData = transformKeysToSnakeCase({
        ...data,
        model: data.model || DEFAULT_MODEL
      });

      const response = await axios.post<ApiResponse<Companion>>(`${this.baseUrl}/companions`, requestData);
      return transformKeysToCamelCase(response.data.data) as Companion;
    } catch (error) {
      if (axios.isAxiosError(error) && error.response?.status === 400) {
        // Transform validation error fields from snake_case to camelCase
        const errorData = error.response.data as ApiErrorResponse;
        if (errorData.field) {
          const transformedField = toCamelCase(errorData.field);
          errorData.field = transformedField;
        }
      }
      this.handleError(error);
    }
  }

  async updateCompanion(id: string, data: UpdateCompanionRequest): Promise<Companion> {
    try {
      const requestData = transformKeysToSnakeCase(data);
      const response = await axios.put<ApiResponse<Companion>>(`${this.baseUrl}/companions/${id}`, requestData);
      return transformKeysToCamelCase(response.data.data) as Companion;
    } catch (error) {
      if (axios.isAxiosError(error) && error.response?.status === 400) {
        const errorData = error.response.data as ApiErrorResponse;
        if (errorData.field) {
          const transformedField = toCamelCase(errorData.field);
          errorData.field = transformedField;
        }
      }
      this.handleError(error);
    }
  }

  async deleteCompanion(id: string): Promise<void> {
    try {
      await axios.delete(`${this.baseUrl}/companions/${id}`);
    } catch (error) {
      this.handleError(error);
    }
  }
}

// Export a singleton instance
export const companionApi = new CompanionApi();
