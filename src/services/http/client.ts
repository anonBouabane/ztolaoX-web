import axios, { type AxiosRequestConfig } from 'axios'
import { API_BASE_URL, API_TIMEOUT, PUBLIC_API_PATHS } from '@/constants/api'
import { HTTP_STATUS } from '@/constants/http'
import { toApiError } from '@/services/http/api-error'
import { tokenStorage } from '@/utils/token-storage'

export const httpClient = axios.create({
  baseURL: API_BASE_URL,
  timeout: API_TIMEOUT,
  headers: {
    Accept: 'application/json',
    'Content-Type': 'application/json',
  },
})

httpClient.interceptors.request.use((config) => {
  const token = tokenStorage.get()
  if (token && !PUBLIC_API_PATHS.includes(config.url ?? '')) {
    config.headers.Authorization = `Bearer ${token}`
  }
  return config
})

httpClient.interceptors.response.use(
  (response) => response,
  (error: unknown) => {
    const apiError = toApiError(error)
    if (apiError.status === HTTP_STATUS.UNAUTHORIZED) {
      tokenStorage.clear()
    }
    return Promise.reject(apiError)
  },
)

export const http = {
  async get<T>(url: string, config?: AxiosRequestConfig): Promise<T> {
    const response = await httpClient.get<T>(url, config)
    return response.data
  },
  async post<T, B = unknown>(url: string, body?: B, config?: AxiosRequestConfig): Promise<T> {
    const response = await httpClient.post<T>(url, body, config)
    return response.data
  },
  async put<T, B = unknown>(url: string, body?: B, config?: AxiosRequestConfig): Promise<T> {
    const response = await httpClient.put<T>(url, body, config)
    return response.data
  },
  async patch<T, B = unknown>(url: string, body?: B, config?: AxiosRequestConfig): Promise<T> {
    const response = await httpClient.patch<T>(url, body, config)
    return response.data
  },
  async delete<T>(url: string, config?: AxiosRequestConfig): Promise<T> {
    const response = await httpClient.delete<T>(url, config)
    return response.data
  },
}
