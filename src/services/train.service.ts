import { API_PATHS } from '@/constants/api'
import { http } from '@/services/http/client'
import type { TrainSearchParams, TrainStation } from '@/types/domain'

export const trainService = {
  getStations: () => http.post<TrainStation[]>(API_PATHS.TRAIN.STATIONS),
  search: <T>(params: TrainSearchParams) => http.post<T, TrainSearchParams>(API_PATHS.TRAIN.SEARCH, params),
  getBookings: <T>() => http.post<T>(API_PATHS.TRAIN.BOOKINGS),
}
