import { useState } from 'react'

import {
  AGENT_TRACES_COPY,
  OUTCOME_LABELS,
  TRACE_STORY_COPY
} from '../../../../constants'
import { buildTraceStory } from '../../../../utils/buildTraceStory'
import { diagnoseTrace } from '../../../../utils/diagnoseTrace'
import { formatDuration } from '../../../../utils/formatDuration'
import { OutcomeBadge } from '../../../OutcomeBadge'
import { SectionTitle } from '../../../SectionTitle'
import { TraceRounds } from '../../../TraceRounds'
import { TraceStory } from '../../../TraceStory'
import { TraceVerdict } from '../../../TraceVerdict'
import { CollapsibleSection } from '../CollapsibleSection'
import { PromptBlock } from '../PromptBlock'
import type { ITraceDetailViewProps } from './types'

/**
 * Reads top down: veredicto, la historia en tres pasos y, solo si hace falta, el detalle
 * técnico. A clean turn opens collapsed; a broken one opens the steps already expanded.
 */
export const TraceDetailView = ({ trace }: ITraceDetailViewProps) => {
  const story = buildTraceStory(trace)
  const verdict = diagnoseTrace(trace, story)
  const [stepsOpen, setStepsOpen] = useState(verdict.tone !== 'ok')
  const [rawOpen, setRawOpen] = useState(false)

  return (
    <div className="flex h-full flex-col gap-5 overflow-auto p-4 md:p-5">
      <header className="flex flex-wrap items-center gap-2 border-b border-border pb-3">
        <OutcomeBadge
          outcome={trace.outcome}
          label={OUTCOME_LABELS[trace.outcome]}
        />
        <span className="text-xs text-muted-foreground">
          {AGENT_TRACES_COPY.metaLine(
            trace.rounds,
            trace.toolCalls,
            formatDuration(trace.durationMs)
          )}
        </span>
      </header>

      <TraceVerdict verdict={verdict} />

      <section className="space-y-3">
        <SectionTitle>{TRACE_STORY_COPY.sectionStory}</SectionTitle>
        <TraceStory trace={trace} story={story} />
      </section>

      <CollapsibleSection
        title={TRACE_STORY_COPY.sectionSteps}
        hint={AGENT_TRACES_COPY.roundsHint(
          story.rounds.length,
          formatDuration(trace.durationMs)
        )}
        open={stepsOpen}
        onToggle={() => setStepsOpen(value => !value)}
      >
        <TraceRounds rounds={story.rounds} />
      </CollapsibleSection>

      <CollapsibleSection
        title={TRACE_STORY_COPY.sectionRaw}
        hint={trace.promptFingerprint ?? undefined}
        open={rawOpen}
        onToggle={() => setRawOpen(value => !value)}
      >
        <div className="space-y-3">
          <PromptBlock
            title={AGENT_TRACES_COPY.staticPrompt}
            content={trace.staticPrompt}
          />
          <PromptBlock
            title={AGENT_TRACES_COPY.volatilePrompt}
            content={trace.volatilePrompt}
          />
        </div>
      </CollapsibleSection>
    </div>
  )
}
