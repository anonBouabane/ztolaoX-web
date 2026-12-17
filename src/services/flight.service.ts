import { API_PATHS } from '@/constants/api'
import { http } from '@/services/http/client'
import type { FlightSearchParams } from '@/types/domain'

export const flightService = {
  search: <T>(params: FlightSearchParams) => http.post<T, FlightSearchParams>(API_PATHS.FLIGHT.SEARCH, params),
  getBookings: <T>() => http.post<T>(API_PATHS.FLIGHT.BOOKINGS),
}
