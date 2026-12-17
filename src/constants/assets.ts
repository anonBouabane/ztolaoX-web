const base = import.meta.env.BASE_URL

export const ASSETS = {
  LOGO_WHITE_SRC: `${base}images/zto-logo.webp`,
  AUTH_PHONE: `${base}images/zto-phone.webp`,
  AUTH_OTP: `${base}images/zto-otp.webp`,
  AUTH_INFO: `${base}images/zto-info.webp`,
  LOGISTICS_ICON: `${base}images/zto-logistics-icon.jpg`,
} as const
