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

export interface Promotion {
  id: string
  imageUrl?: string
  title?: string
  description?: string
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

export interface AppNotification {
  id: string
  title: string
  body: string
  /** ISO timestamp */
  createdAt: string
  read: boolean
  /** Optional link opened when the notification is tapped */
  deeplink?: string | null
}

/** One row of GET /notification/history */
interface NotificationHistoryItem {
  noti_id: number
  title: string
  body: string
  deeplink: string | null
  target_type: string
  /** 1 = sent */
  send_status: number
  date_send: string
}

export interface NotificationHistoryResponse {
  history: NotificationHistoryItem[]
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
  description: string | null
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

interface DeepLinkItem {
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

/** One row of /masterdata/getAll/contact (field names are spelled "conctact" by the backend) */
export interface ContactItemDto {
  conctact_id: number
  conctact_name: string
  conctact_icon_name?: string
  conctact_type_id?: number
  contact_link: string | null
}

export interface ContactsResponse {
  status: number
  data: ContactItemDto[]
}

export interface ContactLink {
  id: string
  /** lower-case channel name, e.g. "facebook", "whatsapp" */
  name: string
  url: string
}
