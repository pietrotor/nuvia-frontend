import {
  AGENT_TRACES_COPY,
  GUARD_LABELS,
  TRACE_STORY_COPY
} from '../../constants'
import { formatDuration } from '../../utils/formatDuration'
import { InfoHint } from '../InfoHint'
import { ToolStatusBadge } from '../ToolStatusBadge'
import { EvidenceChips } from './components/EvidenceChips'
import { MessageQuote } from './components/MessageQuote'
import { StoryBlock } from './components/StoryBlock'
import type { ITraceStoryProps } from './types'

const GUARD_EVIDENCE_TITLES: Record<keyof typeof GUARD_LABELS, string> = {
  offered_times: TRACE_STORY_COPY.detectedTimes,
  claims: TRACE_STORY_COPY.detectedClaims,
  incomplete_answer: TRACE_STORY_COPY.detectedIncomplete
}

/**
 * The turn told as three beats — qué le escribieron, qué datos buscó, qué contestó — so the
 * evidence (horarios que las tools habilitaron vs. lo que el bot dijo) queda enfrentada sin
 * tener que leer JSON.
 */
export const TraceStory = ({ trace, story }: ITraceStoryProps) => (
  <ol className="space-y-4">
    <StoryBlock title={TRACE_STORY_COPY.askedTitle}>
      <MessageQuote
        text={trace.inboundText ?? TRACE_STORY_COPY.noInbound}
        inbound
      />
    </StoryBlock>

    <StoryBlock
      title={TRACE_STORY_COPY.consultedTitle}
      hint={
        story.tools.length > 0
          ? AGENT_TRACES_COPY.toolCallsHint(story.tools.length)
          : undefined
      }
    >
      {story.tools.length === 0 ? (
        <InfoHint>{TRACE_STORY_COPY.noTools}</InfoHint>
      ) : (
        <ul className="space-y-2">
          {story.tools.map((tool, index) => (
            <li
              key={`${tool.name}-${index}`}
              className="flex flex-wrap items-center gap-2 rounded-md border border-border/60 px-3 py-2"
            >
              <span className="font-mono text-xs">{tool.name}</span>
              <ToolStatusBadge status={tool.status} />
              <span className="text-xs text-muted-foreground">
                {formatDuration(tool.latencyMs)}
              </span>
              <p className="w-full text-sm">{tool.error ?? tool.summary}</p>
            </li>
          ))}
        </ul>
      )}
    </StoryBlock>

    <StoryBlock title={TRACE_STORY_COPY.answeredTitle}>
      {trace.finalText ? (
        <MessageQuote text={trace.finalText} />
      ) : (
        <InfoHint>{TRACE_STORY_COPY.noAnswer}</InfoHint>
      )}

      {story.offerableTimes.length > 0 ? (
        <EvidenceChips
          title={TRACE_STORY_COPY.offerableTimes}
          items={story.offerableTimes}
          variant="success"
        />
      ) : null}

      {story.guards.map((guard, index) => (
        <EvidenceChips
          key={`${guard.guard}-${index}`}
          title={GUARD_EVIDENCE_TITLES[guard.guard]}
          hint={`${GUARD_LABELS[guard.guard]} · ${
            guard.action === 'handoff'
              ? TRACE_STORY_COPY.guardHandoff
              : TRACE_STORY_COPY.guardRetry
          }`}
          items={guard.detected}
          variant="destructive"
        />
      ))}
    </StoryBlock>
  </ol>
)
