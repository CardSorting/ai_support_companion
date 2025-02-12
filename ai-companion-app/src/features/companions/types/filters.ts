import { Companion, CompanionVisibility } from './companion.types';

export type SortField = 'name' | 'createdAt';
export type SortOrder = 'asc' | 'desc';

export interface FilterState {
  categories: string[];
  sortBy: SortField;
  sortOrder: SortOrder;
  page: number;
  pageSize: number;
  creatorId?: string;
  visibility?: CompanionVisibility;
}

export interface PaginationState {
  currentPage: number;
  totalPages: number;
  pageSize: number;
  totalItems: number;
}

export interface CompanionQueryResult {
  companions: Companion[];
  pagination: PaginationState;
}

export const COMPANION_CATEGORIES = [
  'Technical',
  'Wellness',
  'Creative',
  'Professional',
  'Education',
  'Personal Development'
] as const;

export type CompanionCategory = typeof COMPANION_CATEGORIES[number];

export const DEFAULT_PAGE_SIZE = 9; // 3x3 grid on desktop

export const DEFAULT_FILTERS: FilterState = {
  categories: [],
  page: 1,
  pageSize: DEFAULT_PAGE_SIZE,
  sortBy: 'createdAt',
  sortOrder: 'desc'
};
