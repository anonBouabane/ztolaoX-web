import { PageHeader } from '@/components/common/PageHeader'
import { Screen } from '@/components/layout/Screen'
import { useI18n } from '@/i18n'

export function FlightTicketPage() {
  const { t } = useI18n()
  return <Screen header={<PageHeader title={t('menu.flight.title')} />} />
}
