import { API_PATHS } from '@/constants/api'
import { STORAGE_KEYS } from '@/constants/storage'
import { toMediaUrl } from '@/utils/media-url'
import { readCache, removeCache, writeCache } from '@/utils/swr-cache'
import { http } from '@/services/http/client'
import type {
  ApiEnvelope,
  LoginResponse,
  ProfileFormValues,
  UserProfile,
  UserProfileResponse,
  VerifyOtpResponse,
} from '@/types/domain'

export const OTP_LENGTH = 6
const profileCacheKey = () => `profile.${readStored(STORAGE_KEYS.USER_ID) ?? ''}`

function readStored(key: string): string | null {
  try {
    return localStorage.getItem(key)
  } catch {
    return null
  }
}

function writeStored(key: string, value: string | null) {
  try {
    if (value === null) localStorage.removeItem(key)
    else localStorage.setItem(key, value)
  } catch {
    /* storage unavailable */
  }
}

export const authService = {
  requestOtp: async (phone: string): Promise<void> => {
    await http.post(API_PATHS.AUTH.OTP_REQUEST, { phone_number: phone })
  },

  /** The OTP is sent as the login password. */
  verifyOtp: async (phone: string, otp: string): Promise<VerifyOtpResponse> => {
    const res = await http.post<LoginResponse>(API_PATHS.AUTH.LOGIN, { phone_number: phone, user_password: otp })
    if (!res.accessToken) throw new Error('Login response has no accessToken')
    writeStored(STORAGE_KEYS.PHONE, phone)
    writeStored(STORAGE_KEYS.USER_ID, String(res.payload?.user_id ?? ''))
    return { token: res.accessToken, isNewUser: false }
  },

  updateProfile: async (values: ProfileFormValues): Promise<void> => {
    // The API has no village/district/province yet: only name and avatar are saved.
    const userId = readStored(STORAGE_KEYS.USER_ID)
    if (!userId) throw new Error('No logged-in user')
    removeCache(profileCacheKey()) // changed below: don't show the old one again
    if (values.firstName.trim() || values.lastName.trim()) {
      await http.put(API_PATHS.USER.UPDATE_PROFILE, {
        user_id: userId,
        first_name: values.firstName.trim(),
        last_name: values.lastName.trim(),
      })
    }
    if (values.avatar) {
      const body = new FormData()
      body.append('userId', userId)
      body.append('image', values.avatar)
      await http.put<unknown, FormData>(API_PATHS.USER.UPLOAD_IMAGE, body, {
        headers: { 'Content-Type': 'multipart/form-data' },
      })
    }
  },

  /** Minimal profile from the data saved at login, shown until (or if) the profile API answers. */
  getStoredProfile: (): UserProfile | null => {
    const phone = readStored(STORAGE_KEYS.PHONE)
    if (!phone) return null
    return { id: readStored(STORAGE_KEYS.USER_ID) ?? '', name: `+856 ${phone}`, phone }
  },

  getProfile: async (): Promise<UserProfile> => {
    const userId = readStored(STORAGE_KEYS.USER_ID)
    const { data } = await http.post<ApiEnvelope<UserProfileResponse>>(API_PATHS.USER.PROFILE, {
      user_id: userId ? Number(userId) : undefined,
    })
    const phone = readStored(STORAGE_KEYS.PHONE) ?? undefined
    const firstName = data.first_name ?? ''
    const lastName = data.last_name ?? ''
    const profile: UserProfile = {
      id: userId ?? '',
      name: `${firstName} ${lastName}`.trim() || (phone ? `+856 ${phone}` : ''),
      firstName,
      lastName,
      phone,
      avatarUrl: data.picture_url ? toMediaUrl(data.picture_url) : undefined,
    }
    writeCache(profileCacheKey(), profile)
    return profile
  },

  /** Last profile received from the API for this user (shown instantly while a fresh one loads). */
  getCachedProfile: (): UserProfile | undefined => readCache<UserProfile>(profileCacheKey()),

  logout: async (): Promise<void> => {
    removeCache(profileCacheKey())
    writeStored(STORAGE_KEYS.PHONE, null)
    writeStored(STORAGE_KEYS.USER_ID, null)
    // no logout endpoint yet: signing out only clears the local session
  },
}
