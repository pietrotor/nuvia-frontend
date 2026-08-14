import {
  Alert,
  Button,
  ChevronLeft,
  Skeleton,
  Smartphone
} from 'design-system-eduno'

import { PageHeader } from '@/components/PageHeader'
import { cn } from '@/utils/cn'

import {
  AnswersSection,
  AssistantSection,
  BookingSection,
  BusinessSection,
  PlanSection,
  SettingsNav,
  WhatsAppSection
} from '../../components'
import { BUSINESS_CONFIG_COPY } from '../../constants'
import { useSettingsSection } from '../../hooks/useSettingsSection'
import { useBusinessConfig } from '../../services'
import { SettingsSectionEnum } from '../../types'
import type { IBusinessConfig } from '../../types'

const { whatsappBanner } = BUSINESS_CONFIG_COPY

const renderSection = (
  section: SettingsSectionEnum,
  config: IBusinessConfig
) => {
  switch (section) {
    case SettingsSectionEnum.ASSISTANT:
      return <AssistantSection config={config} />
    case SettingsSectionEnum.ANSWERS:
      return <AnswersSection config={config} />
    case SettingsSectionEnum.BOOKING:
      return <BookingSection config={config} />
    case SettingsSectionEnum.WHATSAPP:
      return <WhatsAppSection config={config} />
    case SettingsSectionEnum.BUSINESS:
      return <BusinessSection config={config} />
    case SettingsSectionEnum.PLAN:
      return <PlanSection />
  }
}

/**
 * Settings is a menu, not a scroll. On the phone the owner picks one of six destinations
 * and enters it; on a wide screen the same six stay in a rail beside the open one. Both
 * shapes read the section from the URL, so a link can point straight at the setting
 * someone told her to change.
 */
export const BusinessConfigPage = () => {
  const configQuery = useBusinessConfig()
  const { selected, section, open, close } = useSettingsSection()

  const sectionCopy = BUSINESS_CONFIG_COPY.sections[section]

  // Inside a section on a phone the back link is the only heading that earns its space;
  // the page title and the connection warning belong to the menu she came from.
  const hiddenWhileInsideSection = cn(selected && 'hidden lg:block')

  return (
    <div className="flex flex-col gap-4 p-4 md:p-0">
      <div className={hiddenWhileInsideSection}>
        <PageHeader
          title={BUSINESS_CONFIG_COPY.title}
          description={BUSINESS_CONFIG_COPY.description}
        />
      </div>

      {configQuery.error ? (
        <Alert variant="destructive">
          <div className="flex flex-wrap items-center justify-between gap-3">
            <span>{BUSINESS_CONFIG_COPY.loadError}</span>
            <Button
              size="sm"
              variant="outline"
              onClick={() => void configQuery.refetch()}
            >
              {BUSINESS_CONFIG_COPY.retry}
            </Button>
          </div>
        </Alert>
      ) : configQuery.isLoading || !configQuery.data ? (
        <div className="flex flex-col gap-4" aria-busy="true">
          <span className="sr-only">{BUSINESS_CONFIG_COPY.loading}</span>
          <Skeleton className="h-64 w-full" />
          <Skeleton className="h-40 w-full" />
        </div>
      ) : (
        <div className="flex flex-col gap-5">
          {configQuery.data.whatsappConnected ||
          section === SettingsSectionEnum.WHATSAPP ? null : (
            <Alert variant="warning" className={hiddenWhileInsideSection}>
              <Smartphone className="size-4" />
              <div className="flex flex-wrap items-center justify-between gap-3">
                <div className="flex flex-col gap-0.5">
                  <p className="font-medium">{whatsappBanner.title}</p>
                  <p className="text-muted-foreground">
                    {whatsappBanner.description}
                  </p>
                </div>
                <Button
                  size="sm"
                  variant="outline"
                  onClick={() => open(SettingsSectionEnum.WHATSAPP)}
                >
                  {whatsappBanner.action}
                </Button>
              </div>
            </Alert>
          )}

          <div className="lg:grid lg:grid-cols-[15rem_minmax(0,1fr)] lg:items-start lg:gap-8">
            <SettingsNav
              variant="list"
              selected={section}
              onSelect={open}
              className={cn(selected ? 'hidden' : 'lg:hidden')}
            />

            <SettingsNav
              variant="rail"
              selected={section}
              onSelect={open}
              className="hidden lg:sticky lg:top-6 lg:flex"
            />

            <div
              className={cn(
                'flex-col gap-4',
                selected ? 'flex' : 'hidden lg:flex'
              )}
            >
              <button
                type="button"
                onClick={close}
                className="group -ml-1 inline-flex w-fit items-center gap-1 rounded-md px-1 py-0.5 text-sm text-muted-foreground transition-colors hover:text-foreground focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring lg:hidden"
              >
                <ChevronLeft className="size-4 transition-transform group-hover:-translate-x-0.5" />
                {BUSINESS_CONFIG_COPY.back}
              </button>

              <span className="sr-only" aria-live="polite">
                {sectionCopy.title}
              </span>

              {renderSection(section, configQuery.data)}
            </div>
          </div>
        </div>
      )}
    </div>
  )
}
