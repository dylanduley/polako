import test from 'node:test'
import assert from 'node:assert/strict'
import { DAY_MS, newCard, review, pickNext, type Deck } from './srs'

const T0 = 1_700_000_000_000

test('first successful reviews follow 1 day, 6 days, then ease-scaled', () => {
  let c = newCard(T0)
  c = review(c, 4, T0)
  assert.equal(c.interval, 1)
  assert.equal(c.due, T0 + DAY_MS)
  c = review(c, 4, T0)
  assert.equal(c.interval, 6)
  c = review(c, 4, T0)
  assert.equal(c.interval, Math.round(6 * 2.5))
  assert.equal(c.reps, 3)
})

test('a failure resets repetitions and schedules for tomorrow', () => {
  let c = newCard(T0)
  c = review(c, 5, T0)
  c = review(c, 5, T0)
  c = review(c, 1, T0)
  assert.equal(c.reps, 0)
  assert.equal(c.interval, 1)
})

test('ease follows SM-2 and never drops below 1.3', () => {
  const perfect = review(newCard(T0), 5, T0)
  assert.ok(Math.abs(perfect.ease - 2.6) < 1e-9)
  let c = newCard(T0)
  for (let i = 0; i < 20; i++) c = review(c, 0, T0)
  assert.equal(c.ease, 1.3)
})

test('pickNext: due cards first, earliest due wins', () => {
  const deck: Deck = {
    a: { ease: 2.5, interval: 1, reps: 1, due: T0 - 1000 },
    b: { ease: 2.5, interval: 1, reps: 1, due: T0 - 5000 },
    c: { ease: 2.5, interval: 1, reps: 1, due: T0 + DAY_MS },
  }
  assert.equal(pickNext(deck, ['a', 'b', 'c', 'new'], T0), 'b')
})

test('pickNext: falls back to an unseen card, then null', () => {
  const deck: Deck = { a: { ease: 2.5, interval: 1, reps: 1, due: T0 + DAY_MS } }
  assert.equal(pickNext(deck, ['a', 'x'], T0, () => 0), 'x')
  assert.equal(pickNext(deck, ['a'], T0), null)
})
