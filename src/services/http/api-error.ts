import { isAxiosError } from 'axios'
import type { ApiErrorBody } from '@/types/api'

export class ApiError extends Error {
  readonly status: number | null
  readonly code: string | null
  /** true when `message` was written by the API (JSON body), not by axios / a web server */
  readonly fromApi: boolean

  constructor(message: string, status: number | null, code: string | null, fromApi = false) {
    super(message)
    this.name = 'ApiError'
    this.status = status
    this.code = code
    this.fromApi = fromApi
  }
}

export function toApiError(error: unknown): ApiError {
  if (isAxiosError<ApiErrorBody>(error)) {
    const body = error.response?.data
    return new ApiError(
      body?.message ?? error.message,
      error.response?.status ?? null,
      body?.code ?? error.code ?? null,
      typeof body?.message === 'string',
    )
  }

  if (error instanceof Error) {
    return new ApiError(error.message, null, null)
  }

  return new ApiError('Unknown error', null, null)
}
