import { AnimatePresence, motion } from 'framer-motion'

import { LOGIN_ASIDE_COPY } from '../../../../constants'
import { LoginStoryStepEnum } from '../../../../types'
import { BUBBLE_ELEVATION } from '../../constants'
import { BUBBLE_MOTION } from './constants'
import type { IAgentConversationProps } from './types'

/**
 * The message that starts everything. Two things keep the poster still while it plays:
 * the height of the finished exchange is reserved from the first frame, and the dots and
 * the reply share one slot with `mode="wait"`, so the answer only enters once the typing
 * has left — the way the real conversation looks, and 44px the layout never jumps.
 */
export const AgentConversation = ({
  step,
  scenario
}: IAgentConversationProps) => {
  return (
    <div className="flex min-h-[148px] flex-col justify-end gap-2.5">
      <AnimatePresence>
        {step >= LoginStoryStepEnum.CLIENT ? (
          <motion.div
            key="client"
            {...BUBBLE_MOTION}
            className={`max-w-[19rem] self-start rounded-2xl rounded-tl-md border border-border bg-card px-4 py-2.5 ${BUBBLE_ELEVATION}`}
          >
            <p className="text-sm leading-snug text-foreground">
              {scenario.client}
            </p>
            <span className="mt-1 block text-right text-[0.625rem] tabular-nums text-muted-foreground">
              {LOGIN_ASIDE_COPY.clientTime}
            </span>
          </motion.div>
        ) : null}
      </AnimatePresence>

      <AnimatePresence mode="wait">
        {step === LoginStoryStepEnum.TYPING ? (
          <motion.div
            key="typing"
            {...BUBBLE_MOTION}
            aria-label={LOGIN_ASIDE_COPY.typingLabel}
            className={`flex items-center gap-1 self-end rounded-2xl rounded-br-md bg-primary/10 px-4 py-3.5 ${BUBBLE_ELEVATION}`}
          >
            {[0, 1, 2].map(dot => (
              <motion.span
                key={dot}
                className="block h-1.5 w-1.5 rounded-full bg-primary"
                animate={{ y: [0, -3, 0], opacity: [0.45, 1, 0.45] }}
                transition={{
                  duration: 0.75,
                  repeat: Infinity,
                  ease: 'easeInOut',
                  delay: dot * 0.12
                }}
              />
            ))}
          </motion.div>
        ) : null}

        {step >= LoginStoryStepEnum.ASSISTANT ? (
          <motion.div
            key="assistant"
            {...BUBBLE_MOTION}
            className={`max-w-[19rem] self-end rounded-2xl rounded-br-md bg-primary px-4 py-2.5 text-primary-foreground ${BUBBLE_ELEVATION}`}
          >
            <p className="text-sm leading-snug">{scenario.assistant}</p>
            <span className="mt-1 block text-right text-[0.625rem] tabular-nums text-primary-foreground/70">
              {LOGIN_ASIDE_COPY.assistantTime}
            </span>
          </motion.div>
        ) : null}
      </AnimatePresence>
    </div>
  )
}
