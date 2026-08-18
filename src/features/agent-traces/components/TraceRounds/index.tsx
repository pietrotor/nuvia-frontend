import { Badge } from 'design-system-eduno'

import { AGENT_TRACES_COPY, PHASE_LABELS } from '../../constants'
import { JsonBlock } from '../JsonBlock'
import { GuardCard } from './components/GuardCard'
import { ToolCard } from './components/ToolCard'
import type { ITraceRoundsProps } from './types'
import { describeDecision } from './utils/describeDecision'
import { describeRoundMeta } from './utils/describeRoundMeta'

/** One card per LLM call: qué decidió el modelo y qué le contestó cada herramienta. */
export const TraceRounds = ({ rounds }: ITraceRoundsProps) => (
  <ol className="space-y-3">
    {rounds.map(round => (
      <li
        key={round.key}
        className="space-y-3 rounded-lg border border-border p-3"
      >
        <header className="flex flex-wrap items-center gap-2">
          <Badge variant="outline">
            {AGENT_TRACES_COPY.roundLabel(round.round)}
          </Badge>
          {round.phase !== 'initial' ? (
            <Badge variant="warning">{PHASE_LABELS[round.phase]}</Badge>
          ) : null}
          <span className="text-xs text-muted-foreground">
            {describeRoundMeta(round)}
          </span>
        </header>

        <p className="text-sm">{describeDecision(round)}</p>

        {round.response?.content ? (
          <p className="rounded-md bg-muted/50 px-3 py-2 text-sm whitespace-pre-wrap">
            {round.response.content}
          </p>
        ) : null}

        {round.tools.map((tool, index) => (
          <ToolCard key={`${tool.name}-${index}`} tool={tool} />
        ))}

        {round.guards.map((guard, index) => (
          <GuardCard key={`${guard.guard}-${index}`} guard={guard} />
        ))}

        {round.request ? (
          <JsonBlock
            label={AGENT_TRACES_COPY.sentMessages}
            value={round.request.messages}
          />
        ) : null}
      </li>
    ))}
  </ol>
)
