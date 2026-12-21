import { API_PATHS } from '@/constants/api'
import { toMediaUrl } from '@/utils/media-url'
import { http } from '@/services/http/client'
import type { ApiEnvelope, ContactLink, ContactsResponse, DeepLinkResponse, HomeLink, ImageItem, Promotion } from '@/types/domain'

async function fetchImages(path: string): Promise<ImageItem[]> {
  const { data } = await http.post<ApiEnvelope<ImageItem[]>>(path, {})
  return (data ?? []).filter((item) => item.status === 1 && item.picture_url)
}

export const contentService = {
  getDeepLinks: async (): Promise<HomeLink[]> => {
    const res = await http.post<DeepLinkResponse>(API_PATHS.CONTENT.DEEPLINKS, {})
    return (res.data ?? [])
      .filter((item) => item.status_id === 1)
      .map((item) => ({
        id: String(item.link_id),
        name: item.link_name,
        url: item.link_url,
        iconUrl: toMediaUrl(item.picture_url),
      }))
  },

  getContacts: async (): Promise<ContactLink[]> => {
    const res = await http.post<ContactsResponse>(API_PATHS.CONTENT.CONTACTS, {})
    return (res.data ?? [])
      .filter((item) => item.contact_link?.trim())
      .map((item) => ({
        id: String(item.conctact_id),
        name: item.conctact_name.trim().toLowerCase(),
        url: item.contact_link!.trim(),
      }))
  },

  getPromotions: async (): Promise<Promotion[]> =>
    (await fetchImages(API_PATHS.CONTENT.PROMOTIONS)).map((img) => ({
      id: img.picture_path,
      imageUrl: toMediaUrl(img.picture_url),
      description: img.description?.trim() || undefined,
    })),
}
