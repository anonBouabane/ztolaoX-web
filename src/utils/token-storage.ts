import { STORAGE_KEYS } from '@/constants/storage'

export const tokenStorage = {
  get(): string | null {
    try {
      return localStorage.getItem(STORAGE_KEYS.ACCESS_TOKEN)
    } catch {
      return null
    }
  },
  set(token: string): void {
    try {
      localStorage.setItem(STORAGE_KEYS.ACCESS_TOKEN, token)
    } catch {
      return
    }
  },
  clear(): void {
    try {
      localStorage.removeItem(STORAGE_KEYS.ACCESS_TOKEN)
    } catch {
      return
    }
  },
}
