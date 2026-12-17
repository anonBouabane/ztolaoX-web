import { API_BASE_URL } from '@/constants/api'

export function toMediaUrl(url: string): string {
  const path = url.replace(/ /g, '%20').replace(/^https?:\/\/[^/]+/, '')
  return `${API_BASE_URL.replace(/\/$/, '')}${path}`
}
