import { Badge, Button } from 'design-system-eduno'

import { ProfessionalAvatar } from '@/features/professionals/components/ProfessionalAvatar'

import { PROFESSIONAL_PREVIEW_COPY } from '../../../constants'
import {
  ProfessionalDutyStatusEnum,
  type IProfessionalPreview
} from '../../../utils/toProfessionalPreview'

interface IProfessionalPreviewCardProps {
  preview: IProfessionalPreview
  onFilter: () => void
}

const dutyBadgeVariant = (
  status: ProfessionalDutyStatusEnum
): 'success' | 'info' | 'secondary' | 'outline' => {
  switch (status) {
    case ProfessionalDutyStatusEnum.ON_DUTY:
      return 'success'
    case ProfessionalDutyStatusEnum.BEFORE:
      return 'info'
    case ProfessionalDutyStatusEnum.AFTER:
      return 'secondary'
    default:
      return 'outline'
  }
}

/**
 * Operational snapshot for one professional column: shift, services and the day ahead.
 * No phone, email or prices — only what helps decide who to look at next.
 */
export const ProfessionalPreviewCard = ({
  preview,
  onFilter
}: IProfessionalPreviewCardProps) => (
  <div className="flex flex-col gap-3">
    <div className="flex items-start gap-3">
      <ProfessionalAvatar
        name={preview.name}
        avatarUrl={preview.avatarUrl}
        className="size-10 shrink-0"
        fallbackClassName="text-sm"
      />
      <div className="min-w-0 flex-1 space-y-1">
        <p className="truncate text-sm font-semibold text-foreground">
          {preview.name}
        </p>
        <Badge variant={dutyBadgeVariant(preview.dutyStatus)}>
          {preview.dutyLabel}
        </Badge>
      </div>
    </div>

    <div className="space-y-1">
      <p className="text-xs font-medium uppercase tracking-wide text-muted-foreground">
        {PROFESSIONAL_PREVIEW_COPY.hoursLabel}
      </p>
      <p className="text-sm text-foreground">
        {preview.hoursLabel ?? PROFESSIONAL_PREVIEW_COPY.noHours}
      </p>
    </div>

    <div className="space-y-1.5">
      <p className="text-xs font-medium uppercase tracking-wide text-muted-foreground">
        {PROFESSIONAL_PREVIEW_COPY.servicesLabel}
      </p>
      {preview.services.length === 0 ? (
        <p className="text-sm text-muted-foreground">
          {PROFESSIONAL_PREVIEW_COPY.noServices}
        </p>
      ) : (
        <div className="flex flex-wrap gap-1.5">
          {preview.services.map(item => (
            <Badge key={item.id} variant="secondary" className="max-w-full">
              <span className="truncate">{item.name}</span>
            </Badge>
          ))}
          {preview.moreServicesCount > 0 && (
            <Badge variant="outline">
              {PROFESSIONAL_PREVIEW_COPY.moreServices(preview.moreServicesCount)}
            </Badge>
          )}
        </div>
      )}
    </div>

    <div className="space-y-1">
      <p className="text-xs font-medium uppercase tracking-wide text-muted-foreground">
        {PROFESSIONAL_PREVIEW_COPY.appointmentsLabel}
      </p>
      <p className="text-sm text-foreground">{preview.appointmentsSummary}</p>
    </div>

    <Button
      type="button"
      variant="outline"
      size="sm"
      className="w-full"
      onClick={onFilter}
    >
      {PROFESSIONAL_PREVIEW_COPY.filterAction}
    </Button>
  </div>
)
