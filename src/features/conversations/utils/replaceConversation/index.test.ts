import { describe, expect, it } from 'vitest'

import { ConversationAttentionStateEnum, type IConversation } from '../../types'

import { replaceConversation } from '.'

const conversation = (id: string, botPaused = false): IConversation => ({
  id,
  clientPhoneE164: '+59171234567',
  botPaused,
  botPausedAt: null,
  handoffReason: null,
  needsAttention: false,
  attentionState: botPaused
    ? ConversationAttentionStateEnum.HUMAN_ATTENDING
    : ConversationAttentionStateEnum.AI_ACTIVE,
  lastActivityAt: '2026-12-06T15:00:00.000Z',
  client: null
})

describe('replaceConversation', () => {
  it('swaps only the matching conversation and keeps the order', () => {
    const page = {
      data: [conversation('a'), conversation('b'), conversation('c')],
      total: 3,
      limit: 50,
      offset: 0
    }

    const result = replaceConversation(page, conversation('b', true))

    expect(result.data.map(item => item.id)).toEqual(['a', 'b', 'c'])
    expect(result.data[1].botPaused).toBe(true)
    expect(result.data[0]).toBe(page.data[0])
    expect(result.total).toBe(3)
  })

  it('leaves the page as it was when the conversation is not in it', () => {
    const page = { data: [conversation('a')], total: 1, limit: 50, offset: 0 }

    expect(replaceConversation(page, conversation('z', true)).data).toEqual(
      page.data
    )
  })
})
