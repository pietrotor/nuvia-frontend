import { ChevronDown } from 'design-system-eduno'

import { SITE_NAME } from '@/config'

import { LOGIN_ASIDE_COPY } from '../../constants'
import { AgendaPreview } from './components/AgendaPreview'
import { AgentConversation } from './components/AgentConversation'
import { useStorySequence } from './hooks/useStorySequence'

/**
 * The half of the door that is not the form. It plays the loop the product runs — a client
 * writes on WhatsApp, the assistant offers a free slot and books it, and the appointment
 * lands in the day — drawn with the hours, hairlines and status colours of the real
 * agenda. The booking in the chat is the 10:30 that shows up right after the now line, so
 * the two blocks are one story rather than two decorations.
 */
export const LoginAside = () => {
  const { step, scenario } = useStorySequence()

  return (
    <aside className="relative hidden flex-col overflow-hidden border-r border-border bg-muted/30 p-12 lg:flex xl:p-14">
      {/* Brand only breathes here, on the door, never in the panel shell. Two quiet washes
       * give the flat surface some depth without a decorative gradient sheet. */}
      <div
        aria-hidden
        className="pointer-events-none absolute -right-28 -top-28 h-96 w-96 rounded-full bg-primary/15 blur-[110px]"
      />
      <div
        aria-hidden
        className="pointer-events-none absolute -bottom-32 -left-24 h-72 w-72 rounded-full bg-primary/[0.07] blur-[90px]"
      />

      <div className="relative z-10 flex h-full flex-col">
        <img
          src="/assets/images/logo.png"
          alt={SITE_NAME}
          className="h-7 w-auto self-start"
        />

        <div className="flex flex-1 flex-col justify-center gap-8 py-10">
          <div className="flex max-w-md flex-col gap-3">
            {/* One step under the form title: the poster sets the scene, it is not the task. */}
            <h2 className="text-balance text-[1.75rem] font-semibold leading-tight tracking-tight">
              {LOGIN_ASIDE_COPY.headline}
            </h2>
            <p className="text-pretty text-sm leading-relaxed text-muted-foreground">
              {LOGIN_ASIDE_COPY.body}
            </p>
          </div>

          <div className="flex max-w-md flex-col gap-4">
            <AgentConversation step={step} scenario={scenario} />

            <div className="flex items-center gap-2 text-xs font-medium text-muted-foreground">
              <ChevronDown
                aria-hidden
                className="h-4 w-4 shrink-0 text-primary"
              />
              {LOGIN_ASIDE_COPY.bridge}
            </div>

            <AgendaPreview step={step} scenario={scenario} />
          </div>
        </div>

        <p className="text-xs text-muted-foreground">
          {LOGIN_ASIDE_COPY.footer}
        </p>
      </div>
    </aside>
  )
}
