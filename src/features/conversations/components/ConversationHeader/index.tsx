import { ArrowLeft, Button } from 'design-system-eduno'

import { PhoneDisplay } from '@/components/PhoneDisplay'
import { routerManager } from '@/routes'
import { AppRoutesEnum } from '@/utils/constants/routes'
import { whatsappLink } from '@/utils/contactLinks'

import { ATTENTION_DOT, CONVERSATIONS_COPY } from '../../constants'
import { ConversationAttentionStateEnum } from '../../types'
import type { IConversationHeaderProps } from './types'

export const ConversationHeader = ({
  conversation,
  title,
  businessCountry,
  isPausing,
  isResuming,
  onBack,
  onPause,
  onResume
}: IConversationHeaderProps) => {
  const phone = conversation?.client?.phoneE164 ?? conversation?.clientPhoneE164
  const isAiActive =
    conversation?.attentionState === ConversationAttentionStateEnum.AI_ACTIVE
  const isWaiting =
    conversation?.attentionState === ConversationAttentionStateEnum.WAITING_HUMAN
  const clientId = conversation?.client?.id

  return (
    <header className="flex flex-col gap-3 border-b border-border/70 px-4 py-3">
      <div className="flex items-center gap-3">
        <Button
          type="button"
          variant="ghost"
          size="icon"
          className="-ml-2 shrink-0 lg:hidden"
          aria-label={CONVERSATIONS_COPY.back}
          onClick={onBack}
        >
          <ArrowLeft />
        </Button>
        <div className="flex min-w-0 flex-1 flex-col gap-0.5">
          <h2 className="truncate text-base font-semibold text-foreground">
            {title}
          </h2>
          <div className="flex min-w-0 flex-wrap items-center gap-x-3 gap-y-1 text-xs text-muted-foreground">
            {conversation ? (
              <span className="flex items-center gap-2">
                <span
                  aria-hidden="true"
                  className={`size-2 shrink-0 rounded-full ${ATTENTION_DOT[conversation.attentionState]}`}
                />
                {CONVERSATIONS_COPY.state[conversation.attentionState]}
              </span>
            ) : null}
            {phone ? (
              <a
                href={whatsappLink(phone)}
                target="_blank"
                rel="noreferrer"
                aria-label={`${CONVERSATIONS_COPY.openWhatsapp}: ${title}`}
                className="rounded-sm underline-offset-2 hover:underline focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring"
              >
                <PhoneDisplay phoneE164={phone} businessCountry={businessCountry} />
              </a>
            ) : null}
            {clientId ? (
              <button
                type="button"
                className="cursor-pointer rounded-sm underline-offset-2 hover:underline focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring"
                onClick={() =>
                  routerManager.to({
                    name: AppRoutesEnum.CLIENT_DETAIL,
                    params: { clientId }
                  })
                }
              >
                {CONVERSATIONS_COPY.seeClient}
              </button>
            ) : null}
          </div>
        </div>
        {conversation ? (
          isAiActive ? (
            <Button
              type="button"
              variant="outline"
              size="sm"
              className="shrink-0"
              isLoading={isPausing}
              onClick={onPause}
            >
              {CONVERSATIONS_COPY.pause}
            </Button>
          ) : (
            <Button
              type="button"
              variant="outline"
              size="sm"
              className="shrink-0"
              isLoading={isResuming}
              onClick={onResume}
            >
              {CONVERSATIONS_COPY.resume}
            </Button>
          )
        ) : null}
      </div>
      {isWaiting && conversation?.handoffReason ? (
        <p className="rounded-lg bg-warning/10 px-3 py-2 text-sm text-pretty text-foreground">
          <span className="font-medium">{CONVERSATIONS_COPY.handoffReason}: </span>
          {conversation.handoffReason}
        </p>
      ) : null}
    </header>
  )
}
