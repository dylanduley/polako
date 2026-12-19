import test from 'node:test'
import assert from 'node:assert/strict'
import { DAY_MS, type CardState } from '../engine/srs'
import { VOCAB } from '../data/vocab'
import { checkWriting, foldText } from './check'
import { COURSE } from './content'
import {
  AGAIN_DELAY, DEFAULT_FLASHCARD_SETTINGS, buildCards, buildQueue, faces, formatInterval, grade, isMature,
} from './flashcards'
import { EMPTY_PROGRESS, completeLesson, recordActivity } from './progress'
import { dueItems, isReviewable, qualityFor, reviewableItems, scheduleReview } from './review'

const NOW = 1_800_000_000_000

// ---------- writing checks ----------

test('foldText removes diacritics and accepts Cyrillic', () => {
  assert.equal(foldText('Živim u Đakovu'), 'zivim u djakovu')
  assert.equal(foldText('Живим'), 'zivim')
})

test('checkWriting lists missing elements and word count', () => {
  const checks = [
    { label: 'where you live', pattern: '\\bzivim\\b' },
    { label: 'two days', pattern: '\\b(subot[ua]|nedjelj[ua])\\b', min: 2 },
  ]
  assert.deepEqual(checkWriting('Zivim u Zagrebu. U subotu i u nedjelju spavam.', checks, 5), [])
  assert.deepEqual(checkWriting('U subotu spavam.', checks, 5), ['where you live', 'two days', 'at least 5 words'])
})

// ---------- review ----------

test('only finished lessons are reviewable, never explanations or writing', () => {
  assert.equal(reviewableItems(COURSE, EMPTY_PROGRESS).length, 0)
  const p = completeLesson(EMPTY_PROGRESS, 'pronouns-1', 1, '2026-12-18')
  const items = reviewableItems(COURSE, p)
  assert.ok(items.length > 0)
  assert.ok(items.every((it) => it.lesson.id === 'pronouns-1' && isReviewable(it.step)))
})

test('unscheduled items are due; scheduled ones wait; most overdue first', () => {
  const items = reviewableItems(COURSE, completeLesson(EMPTY_PROGRESS, 'pronouns-1', 1, '2026-12-18'))
  let deck = {}
  assert.equal(dueItems(items, deck, NOW).length, items.length)
  deck = scheduleReview(deck, items[0].key, 4, NOW)
  assert.ok(!dueItems(items, deck, NOW).some((it) => it.key === items[0].key))
  assert.ok(dueItems(items, deck, NOW + 2 * DAY_MS).some((it) => it.key === items[0].key))
  assert.equal(dueItems(items, deck, NOW, 3).length, 3)
})

test('qualityFor maps first attempts to SM-2 quality', () => {
  assert.equal(qualityFor('correct'), 4)
  assert.equal(qualityFor('correct', false), 3)
  assert.equal(qualityFor('diacritics'), 3)
  assert.equal(qualityFor('partial'), 3)
  assert.equal(qualityFor('wrong'), 1)
})

test('recordActivity adds XP and keeps the streak without marking lessons done', () => {
  const p = recordActivity(EMPTY_PROGRESS, 7, '2026-12-18')
  assert.equal(p.xp, 7)
  assert.equal(p.streak.count, 1)
  assert.deepEqual(p.done, {})
})

// ---------- flashcards ----------

test('cards come from course tables, nouns and custom cards, with unique ids', () => {
  const cards = buildCards(COURSE, VOCAB, [{ id: 'x', front: 'sladoled', back: 'ice cream' }])
  assert.ok(cards.length > 400, `only ${cards.length} cards`)
  assert.equal(new Set(cards.map((c) => c.id)).size, cards.length)
  assert.ok(cards.some((c) => c.deck === 'pronouns'))
  assert.ok(!cards.some((c) => c.deck === 'alphabet'))
  // The custom card duplicates a course word, so the course version wins.
  assert.ok(!cards.some((c) => c.id === 'u:x'))
  assert.ok(buildCards(COURSE, VOCAB, [{ id: 'y', front: 'zmaj', back: 'dragon' }]).some((c) => c.id === 'u:y'))
})

test('faces: one per card per direction', () => {
  const cards = buildCards(COURSE, VOCAB, []).slice(0, 10)
  assert.equal(faces(cards, 'forward').length, 10)
  assert.equal(faces(cards, 'both').length, 20)
  assert.ok(faces(cards, 'reverse').every((f) => f.reverse && f.key.endsWith('|r')))
})

test('grading: again < hard ≤ good < easy, and intervals grow', () => {
  const again = grade(undefined, 'again', NOW)
  const hard = grade(undefined, 'hard', NOW)
  const good = grade(undefined, 'good', NOW)
  const easy = grade(undefined, 'easy', NOW)
  assert.equal(again.due, NOW + AGAIN_DELAY)
  assert.ok(again.due < hard.due && hard.due <= good.due && good.due < easy.due)
  let s: CardState = good
  const intervals = [s.interval]
  for (let i = 0; i < 4; i++) {
    s = grade(s, 'good', s.due)
    intervals.push(s.interval)
  }
  for (let i = 1; i < intervals.length; i++) assert.ok(intervals[i] > intervals[i - 1], intervals.join(','))
  assert.ok(isMature(s))
})

test('formatInterval', () => {
  assert.equal(formatInterval(AGAIN_DELAY), '10m')
  assert.equal(formatInterval(DAY_MS), '1d')
  assert.equal(formatInterval(60 * DAY_MS), '2mo')
})

test('queue: due cards first, then new cards up to the daily limit, filtered by deck', () => {
  const all = faces(buildCards(COURSE, VOCAB, []), 'forward')
  const states = { [all[5].key]: { ease: 2.5, interval: 1, reps: 1, due: NOW - 1 } }
  const settings = { ...DEFAULT_FLASHCARD_SETTINGS, newPerDay: 10 }
  const q = buildQueue(all, states, settings, { day: '2026-12-18', newSeen: 4 }, '2026-12-18', NOW)
  assert.deepEqual(q.due.map((f) => f.key), [all[5].key])
  assert.equal(q.fresh.length, 6)
  const yesterday = buildQueue(all, states, settings, { day: '2026-12-17', newSeen: 10 }, '2026-12-18', NOW)
  assert.equal(yesterday.fresh.length, 10)
  const onlyNouns = buildQueue(all, {}, { ...settings, decks: ['nouns'] }, { day: '', newSeen: 0 }, '2026-12-18', NOW)
  assert.ok(onlyNouns.fresh.every((f) => f.card.deck === 'nouns'))
})
