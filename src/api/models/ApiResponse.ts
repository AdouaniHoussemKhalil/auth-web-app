export interface ApiResponse<T> {
  data?: T;
  error?: ApiError;
}

export interface ApiError {
  code: string;
  errorDetails: Array<FieldError> | [];
}

export interface FieldError {
  field: string;
  message: string;
}
