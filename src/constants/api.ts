const API_ORIGIN = 'https://apiapp.ztolaox.la'
export const API_BASE_URL = import.meta.env.DEV ? '/api' : API_ORIGIN
export const API_TIMEOUT = 15000

export const API_PATHS = {
  AUTH: {
    LOGIN: '/auth/login',
    OTP_REQUEST: '/auth/requestOTP',
  },
  USER: {
    PROFILE: '/masterdata/getOne/user/profile',
    UPDATE_PROFILE: '/masterdata/update/user/profile',
    UPLOAD_IMAGE: '/masterdata/upload/image',
  },
  NOTIFICATION: {
    HISTORY: '/notification/history',
    TOKEN: '/notification/token',
  },
  CONTENT: {
    DEEPLINKS: '/masterdata/getAll/deeplink',
    CONTACTS: '/masterdata/getAll/contact',
    PROMOTIONS: '/masterdata/showAll/img/promotion',
  },
} as const

export const PUBLIC_API_PATHS: readonly string[] = [
  API_PATHS.AUTH.OTP_REQUEST,
  API_PATHS.AUTH.LOGIN,
  API_PATHS.CONTENT.PROMOTIONS,
  API_PATHS.CONTENT.DEEPLINKS,
  API_PATHS.CONTENT.CONTACTS,
]
