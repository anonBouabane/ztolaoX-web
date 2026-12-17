import { API_PATHS } from '@/constants/api'
import { http } from '@/services/http/client'
import type { Product, ProductQuery } from '@/types/domain'

export const shoppingService = {
  getProducts: (params?: ProductQuery) =>
    http.post<Product[], ProductQuery | undefined>(API_PATHS.SHOPPING.PRODUCTS, params),
  getProductById: (id: string) => http.post<Product>(API_PATHS.SHOPPING.PRODUCT_DETAIL(id)),
}
