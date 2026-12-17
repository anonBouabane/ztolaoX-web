import { API_PATHS } from '@/constants/api'
import { http } from '@/services/http/client'
import type { CountResponse } from '@/types/domain'

export const cartService = {
  getCount: () => http.post<CountResponse>(API_PATHS.CART.COUNT),
}
