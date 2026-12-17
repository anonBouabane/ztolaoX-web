import { API_PATHS } from '@/constants/api'
import { http } from '@/services/http/client'
import type { Shipment } from '@/types/domain'

export const logisticsService = {
  getShipments: () => http.post<Shipment[]>(API_PATHS.LOGISTICS.SHIPMENTS),
  track: (trackingNumber: string) =>
    http.post<Shipment>(API_PATHS.LOGISTICS.TRACKING(trackingNumber)),
}
