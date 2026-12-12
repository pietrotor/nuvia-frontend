import { describe, expect, it } from 'vitest'

import { ConversationAttentionStateEnum, type IConversation } from '../../types'
import { CONVERSATIONS_COPY } from '../../constants'

import { getConversationTitle } from '.'

const baseConversation: IConversation = {
  id: 'c1',
  clientPhoneE164: '+59171234567',
  botPaused: false,
  botPausedAt: null,
  handoffReason: null,
  needsAttention: false,
  attentionState: ConversationAttentionStateEnum.AI_ACTIVE,
  lastActivityAt: '2026-12-06T15:00:00.000Z',
  client: null
}

describe('getConversationTitle', () => {
  it('uses the saved name when the person is known', () => {
    const title = getConversationTitle({
      ...baseConversation,
      client: { id: 'p1', name: ' Ana Pérez ', phoneE164: '+59171234567' }
    })

    expect(title).toBe('Ana Pérez')
  })

  it('falls back to the number when the person is not saved yet', () => {
    const title = getConversationTitle(baseConversation, 'BO')

    expect(title).toContain('7123')
    expect(title).not.toBe(CONVERSATIONS_COPY.unknownContact)
  })

  it('falls back to the number when the saved name is blank', () => {
    const title = getConversationTitle({
      ...baseConversation,
      client: { id: 'p1', name: '  ', phoneE164: null }
    })

    expect(title).toContain('7123')
  })
})
