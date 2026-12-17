export const API_ORIGIN = 'https://apiapp.ztolaox.la'
export const API_BASE_URL = import.meta.env.DEV ? '/api' : API_ORIGIN
export const API_TIMEOUT = 15000
export const MOCK_AUTH = false

export const API_PATHS = {
  AUTH: {
    LOGIN: '/auth/login',
    LOGOUT: '/auth/logout',
    PROFILE: '/auth/profile',
    OTP_REQUEST: '/auth/requestOTP',
  },
  USER: {
    PROFILE: '/masterdata/getOne/user/profile',
    UPDATE_PROFILE: '/masterdata/update/user/profile',
    UPLOAD_IMAGE: '/masterdata/upload/image',
  },
  NOTIFICATION: {
    LIST: '/notifications',
    UNREAD_COUNT: '/notifications/unread-count',
    READ: (id: string) => `/notifications/${id}/read`,
    READ_ALL: '/notifications/read-all',
    TOKEN: '/notification/token',
  },
  CART: {
    ROOT: '/cart',
    COUNT: '/cart/count',
  },
  CONTENT: {
    DEEPLINKS: '/masterdata/getAll/deeplink',
    PROMOTIONS: '/masterdata/showAll/img/promotion',
  },
  SHOPPING: {
    PRODUCTS: '/shopping/products',
    PRODUCT_DETAIL: (id: string) => `/shopping/products/${id}`,
  },
  LOGISTICS: {
    SHIPMENTS: '/logistics/shipments',
    TRACKING: (trackingNumber: string) => `/logistics/tracking/${trackingNumber}`,
  },
  FLIGHT: {
    SEARCH: '/flights/search',
    BOOKINGS: '/flights/bookings',
  },
  TRAIN: {
    STATIONS: '/trains/stations',
    SEARCH: '/trains/search',
    BOOKINGS: '/trains/bookings',
  },
} as const

export const PUBLIC_API_PATHS: readonly string[] = [
  API_PATHS.AUTH.OTP_REQUEST,
  API_PATHS.AUTH.LOGIN,
  API_PATHS.CONTENT.PROMOTIONS,
  API_PATHS.CONTENT.DEEPLINKS,
]
