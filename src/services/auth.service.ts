import { API_PATHS, MOCK_AUTH } from '@/constants/api'
import { STORAGE_KEYS } from '@/constants/storage'
import { toMediaUrl } from '@/utils/media-url'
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
const MOCK_OTP = '123456'
const wait = (ms = 700) => new Promise((resolve) => setTimeout(resolve, ms))

// Dev-only fake backend (VITE_MOCK_AUTH=true)
const mockAuth = {
  async requestOtp(): Promise<void> {
    await wait()
  },
  async verifyOtp(phone: string, otp: string): Promise<VerifyOtpResponse> {
    await wait()
    if (otp !== MOCK_OTP) throw new Error('invalid otp')
    return { token: 'mock-token', isNewUser: phone.endsWith('0') }
  },
  async updateProfile(values: ProfileFormValues): Promise<void> {
    await wait()
    const { avatar: _avatar, ...fields } = values
    const name = `${fields.firstName} ${fields.lastName}`.trim()
    try {
      localStorage.setItem(STORAGE_KEYS.MOCK_PROFILE, JSON.stringify({ ...fields, ...(name && { name }) }))
    } catch {
      /* storage unavailable */
    }
  },
  getProfile(): UserProfile {
    const base: UserProfile = { id: 'mock', name: 'ລູກຄ້າ ZTO', customerCode: 'ZTO0001' }
    try {
      const raw = localStorage.getItem(STORAGE_KEYS.MOCK_PROFILE)
      return raw ? { ...base, ...(JSON.parse(raw) as Partial<UserProfile>) } : base
    } catch {
      return base
    }
  },
}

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
    if (MOCK_AUTH) return mockAuth.requestOtp()
    await http.post(API_PATHS.AUTH.OTP_REQUEST, { phone_number: phone })
  },

  /** The OTP is sent as the login password. */
  verifyOtp: async (phone: string, otp: string): Promise<VerifyOtpResponse> => {
    if (MOCK_AUTH) return mockAuth.verifyOtp(phone, otp)
    const res = await http.post<LoginResponse>(API_PATHS.AUTH.LOGIN, { phone_number: phone, user_password: otp })
    if (!res.accessToken) throw new Error('Login response has no accessToken')
    writeStored(STORAGE_KEYS.PHONE, phone)
    writeStored(STORAGE_KEYS.USER_ID, String(res.payload?.user_id ?? ''))
    return { token: res.accessToken, isNewUser: false }
  },

  updateProfile: async (values: ProfileFormValues): Promise<void> => {
    if (MOCK_AUTH) return mockAuth.updateProfile(values)
    // The API has no village/district/province yet: only name and avatar are saved.
    const userId = readStored(STORAGE_KEYS.USER_ID)
    if (!userId) throw new Error('No logged-in user')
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
    if (MOCK_AUTH) return mockAuth.getProfile()
    const userId = readStored(STORAGE_KEYS.USER_ID)
    const { data } = await http.post<ApiEnvelope<UserProfileResponse>>(API_PATHS.USER.PROFILE, {
      user_id: userId ? Number(userId) : undefined,
    })
    const phone = readStored(STORAGE_KEYS.PHONE) ?? undefined
    const firstName = data.first_name ?? ''
    const lastName = data.last_name ?? ''
    return {
      id: userId ?? '',
      name: `${firstName} ${lastName}`.trim() || (phone ? `+856 ${phone}` : ''),
      firstName,
      lastName,
      phone,
      avatarUrl: data.picture_url ? toMediaUrl(data.picture_url) : undefined,
    }
  },

  logout: async (): Promise<void> => {
    writeStored(STORAGE_KEYS.PHONE, null)
    writeStored(STORAGE_KEYS.USER_ID, null)
    // no logout endpoint yet: signing out only clears the local session
  },
}
