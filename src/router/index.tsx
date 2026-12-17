import { createBrowserRouter, Navigate } from 'react-router'
import { RootLayout } from '@/components/layout/RootLayout'
import { TabLayout } from '@/components/layout/TabLayout'
import { ROUTES } from '@/constants/routes'
import { EditProfilePage } from '@/pages/EditProfilePage'
import { FlightTicketPage } from '@/pages/FlightTicketPage'
import { HomePage } from '@/pages/HomePage'
import { LoginPage } from '@/pages/LoginPage'
import { LogisticsPage } from '@/pages/LogisticsPage'
import { NotificationsPage } from '@/pages/NotificationsPage'
import { ProfilePage } from '@/pages/ProfilePage'
import { ServicesPage } from '@/pages/ServicesPage'
import { RegisterProfilePage } from '@/pages/RegisterProfilePage'
import { ShoppingPage } from '@/pages/ShoppingPage'
import { TrainTicketPage } from '@/pages/TrainTicketPage'

const basename = import.meta.env.BASE_URL.replace(/\/$/, '') || '/'

export const router = createBrowserRouter(
  [
  {
    element: <RootLayout />,
    children: [
      {
        element: <TabLayout />,
        children: [
          { path: ROUTES.HOME, element: <HomePage /> },
          { path: ROUTES.SERVICES, element: <ServicesPage /> },
          { path: ROUTES.TRANSPORT, element: <LogisticsPage /> },
          { path: ROUTES.SHOP, element: <ShoppingPage /> },
          { path: ROUTES.PROFILE, element: <ProfilePage /> },
        ],
      },
      { path: ROUTES.EDIT_PROFILE, element: <EditProfilePage /> },
      { path: ROUTES.NOTIFICATIONS, element: <NotificationsPage /> },
      { path: ROUTES.LOGIN, element: <LoginPage /> },
      { path: ROUTES.REGISTER_PROFILE, element: <RegisterProfilePage /> },
      { path: ROUTES.SHOPPING, element: <Navigate to={ROUTES.SHOP} replace /> },
      { path: ROUTES.LOGISTICS, element: <Navigate to={ROUTES.TRANSPORT} replace /> },
      { path: ROUTES.FLIGHT_TICKET, element: <FlightTicketPage /> },
      { path: ROUTES.TRAIN_TICKET, element: <TrainTicketPage /> },
      { path: '*', element: <Navigate to={ROUTES.HOME} replace /> },
    ],
  },
  ],
  { basename },
)
