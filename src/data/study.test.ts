import test from 'node:test'
import assert from 'node:assert/strict'
import { CASES } from '../engine/declension'
import { DAY_MS, type Deck } from '../engine/srs'
import { VOCAB } from './vocab'
import { buildKeys, deckStats, formatWait, nextDue, parseKey, topicStats } from './study'

const NOW = 1_700_000_000_000

test('buildKeys: inanimate noun has 11 forms (no sg nominative, no vocative)', () => {
  const keys = buildKeys('hr', CASES, { wordId: 'city' })
  assert.equal(keys.length, 11)
  assert.ok(!keys.includes('city|sg|nom'))
  assert.ok(keys.includes('city|pl|nom'))
  assert.ok(!keys.some((k) => k.endsWith('|voc')))
})

test('buildKeys: animate noun adds the two vocatives (13 forms)', () => {
  assert.equal(buildKeys('hr', CASES, { wordId: 'friend' }).length, 13)
})

test('buildKeys: respects enabled cases and topic filter', () => {
  assert.deepEqual(buildKeys('hr', ['gen'], { wordId: 'city' }), ['city|sg|gen', 'city|pl|gen'])
  const food = buildKeys('hr', CASES, { topic: 'food' })
  assert.ok(food.length > 0)
  for (const key of food) {
    const entry = VOCAB.find((e) => e.id === parseKey(key).id)!
    assert.equal(entry.topic, 'food')
  }
})

test('parseKey round-trips', () => {
  assert.deepEqual(parseKey('city|pl|gen'), { id: 'city', num: 'pl', case: 'gen' })
})

test('deckStats counts started, known, learning, due and fresh', () => {
  const deck: Deck = {
    a: { ease: 2.5, interval: 6, reps: 3, due: NOW - 1 },
    b: { ease: 2.5, interval: 1, reps: 1, due: NOW + DAY_MS },
  }
  assert.deepEqual(deckStats(deck, ['a', 'b', 'c'], NOW), {
    total: 3, started: 2, known: 1, learning: 1, due: 1, fresh: 1,
  })
})

test('topicStats covers every topic and sums to all keys', () => {
  const all = buildKeys('hr', CASES).length
  const sum = topicStats({}, 'hr', CASES, NOW).reduce((a, t) => a + t.stats.total, 0)
  assert.equal(sum, all)
})

test('nextDue picks the earliest started card', () => {
  const deck: Deck = {
    a: { ease: 2.5, interval: 1, reps: 1, due: NOW + 5000 },
    b: { ease: 2.5, interval: 1, reps: 1, due: NOW + 1000 },
  }
  assert.equal(nextDue(deck, ['a', 'b', 'c']), NOW + 1000)
  assert.equal(nextDue({}, ['a']), null)
})

test('formatWait', () => {
  assert.equal(formatWait(-5), 'now')
  assert.equal(formatWait(10 * 60 * 1000), 'in under an hour')
  assert.equal(formatWait(3 * 60 * 60 * 1000), 'in about 3 hours')
  assert.equal(formatWait(DAY_MS), 'in 1 day')
  assert.equal(formatWait(5 * DAY_MS), 'in 5 days')
})
