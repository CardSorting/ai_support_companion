export interface ApiErrorResponse {
  message: string;
  statusCode: number;
  error?: string;
  field?: string;
}

export interface ApiResponse<T> {
  data: T;
  message?: string;
}
