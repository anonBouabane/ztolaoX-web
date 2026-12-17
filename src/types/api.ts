export interface ApiErrorBody {
  message?: string
  code?: string
}

export interface PaginationParams {
  page?: number
  limit?: number
}
