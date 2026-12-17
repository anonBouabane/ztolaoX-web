import type { PaginationParams } from '@/types/api'

export interface UserProfile {
  id: string
  name: string
  customerCode?: string
  phone?: string
  avatarUrl?: string
  firstName?: string
  lastName?: string
  village?: string
  district?: string
  province?: string
}

export interface CountResponse {
  count: number
}

export interface Product {
  id: string
  name: string
  price: number
  imageUrl?: string
}

export interface ProductQuery extends PaginationParams {
  keyword?: string
}

export interface Shipment {
  id: string
  trackingNumber: string
  status: string
}

export interface FlightSearchParams {
  from: string
  to: string
  departDate: string
  passengers: number
}

export interface TrainStation {
  id: string
  name: string
}

export interface TrainSearchParams {
  fromStationId: string
  toStationId: string
  departDate: string
  passengers: number
}

export interface Promotion {
  id: string
  imageUrl?: string
  title?: string
  description?: string
  badge?: string
  linkUrl?: string
}

export interface VerifyOtpResponse {
  token: string
  /** true when the phone had no account yet: the app continues to the profile form */
  isNewUser: boolean
}

export interface ProfileFormValues {
  firstName: string
  lastName: string
  village: string
  district: string
  province: string
  avatar?: File | null
}

export type NotificationType = 'order' | 'shipping' | 'promo' | 'system'

export interface AppNotification {
  id: string
  title: string
  body: string
  /** ISO timestamp */
  createdAt: string
  read: boolean
  type?: NotificationType
}

/** Envelope used by the ZTO backend */
export interface ApiEnvelope<T> {
  status: number
  message: string
  data: T
}

export interface ImageItem {
  picture_path: string
  picture_type_id: number
  picture_type_name: string
  /** 1 = active */
  status: number
  picture_url: string
}

export interface LoginResponse {
  status: number
  message: string
  accessToken: string
  payload: {
    phone_number: number
    user_id: number
    status: number
  }
}

export interface UserProfileResponse {
  first_name: string | null
  last_name: string | null
  picture_url: string | null
  address: string | null
}

export interface DeepLinkItem {
  link_id: number
  link_name: string
  link_url: string | null
  icon_name: string
  /** 1 = active */
  status_id: number
  picture_url: string
}

export interface DeepLinkResponse {
  resultCode: string
  data: DeepLinkItem[]
}

export interface HomeLink {
  id: string
  name: string
  /** null while the destination isn't ready (card shows "coming soon") */
  url: string | null
  iconUrl: string
}
