import test from 'node:test'
import assert from 'node:assert/strict'
import type { Variant } from '../data/vocab'
import { COURSE } from './content'
import { checkAnswer, checkWriting, sentenceTiles, shuffle, stripPunctuation } from './check'
import {
  EMPTY_PROGRESS, completeLesson, currentStreak, dayKey, followingLesson, lessonStatus, nextLesson, previousDay, xpFor,
} from './progress'
import { pick, type Text } from './types'

const VARIANTS: Variant[] = ['hr', 'bs', 'sr']
const all = (t: Text) => VARIANTS.map((v) => pick(t, v))

// ---------- grading ----------

test('checkAnswer ignores punctuation and case, flags diacritics', () => {
  assert.equal(checkAnswer('dobro sam hvala', ['Dobro sam, hvala.']), 'correct')
  assert.equal(checkAnswer('Kanadanka', ['Kanađanka']), 'diacritics')
  assert.equal(checkAnswer('Srbija', ['Srbije']), 'wrong')
  assert.equal(checkAnswer('nismo', ['nisam', 'nismo']), 'correct')
  assert.equal(checkAnswer('', ['ja']), 'wrong')
})

test('checkAnswer accepts Cyrillic', () => {
  assert.equal(checkAnswer('Ја сам Иван.', ['Ja sam Ivan.']), 'correct')
})

test('sentenceTiles and stripPunctuation', () => {
  assert.deepEqual(sentenceTiles('Jesi li ti student?'), ['Jesi', 'li', 'ti', 'student'])
  assert.equal(stripPunctuation('Da, jesam.'), 'Da jesam')
})

test('shuffle keeps every item', () => {
  const out = shuffle([1, 2, 3, 4, 5], () => 0.3)
  assert.deepEqual([...out].sort(), [1, 2, 3, 4, 5])
})

// ---------- progress ----------

test('dayKey and previousDay, including month and year boundaries', () => {
  assert.equal(dayKey(new Date(2026, 0, 5)), '2026-01-05')
  assert.equal(previousDay('2026-03-01'), '2026-02-28')
  assert.equal(previousDay('2026-01-01'), '2025-12-31')
})

test('streak grows on consecutive days, holds within a day, resets after a gap', () => {
  let p = completeLesson(EMPTY_PROGRESS, 'pronouns-1', 1, '2026-12-15')
  assert.equal(p.streak.count, 1)
  p = completeLesson(p, 'pronouns-2', 0.5, '2026-12-15')
  assert.equal(p.streak.count, 1)
  p = completeLesson(p, 'pronouns-3', 1, '2026-12-16')
  assert.equal(p.streak.count, 2)
  assert.equal(currentStreak(p, '2026-12-17'), 2)
  assert.equal(currentStreak(p, '2026-12-18'), 0)
  p = completeLesson(p, 'biti-1', 1, '2026-12-20')
  assert.equal(p.streak.count, 1)
})

test('XP, best accuracy and repeat count', () => {
  assert.equal(xpFor(1), 15)
  assert.equal(xpFor(0.8), 10)
  let p = completeLesson(EMPTY_PROGRESS, 'pronouns-1', 0.6, '2026-12-15')
  p = completeLesson(p, 'pronouns-1', 0.9, '2026-12-15')
  p = completeLesson(p, 'pronouns-1', 0.7, '2026-12-15')
  assert.deepEqual(p.done['pronouns-1'], { best: 0.9, times: 3 })
  assert.equal(p.xp, 30)
})

test('lesson status: first lesson is current, the rest locked until done', () => {
  assert.equal(lessonStatus(COURSE, EMPTY_PROGRESS, 'pronouns-1'), 'current')
  assert.equal(lessonStatus(COURSE, EMPTY_PROGRESS, 'pronouns-2'), 'locked')
  const p = completeLesson(EMPTY_PROGRESS, 'pronouns-1', 1, '2026-12-15')
  assert.equal(lessonStatus(COURSE, p, 'pronouns-1'), 'done')
  assert.equal(lessonStatus(COURSE, p, 'pronouns-2'), 'current')
  assert.equal(nextLesson(COURSE, p)?.lesson.id, 'pronouns-2')
  assert.equal(followingLesson(COURSE, 'pronouns-3')?.lesson.id, 'biti-1')
})

// ---------- content validation ----------

test('the main path starts with personal pronouns; the alphabet unit is optional and never blocks it', () => {
  assert.equal(COURSE[0].id, 'alphabet')
  assert.equal(COURSE[0].optional, true)
  assert.equal(nextLesson(COURSE, EMPTY_PROGRESS)?.lesson.id, 'pronouns-1')
  assert.equal(lessonStatus(COURSE, EMPTY_PROGRESS, 'alphabet-3'), 'available')
  assert.equal(lessonStatus(COURSE, EMPTY_PROGRESS, 'pronouns-1'), 'current')
  assert.equal(followingLesson(COURSE, 'alphabet-4')?.lesson.id, 'pronouns-1')
})

test('units are numbered 1..n in order, after the optional unit', () => {
  const main = COURSE.filter((u) => !u.optional)
  main.forEach((u, i) => assert.equal(u.number, i + 1, u.id))
  assert.deepEqual(main.slice(0, 6).map((u) => u.id), ['pronouns', 'biti', 'questions', 'greetings', 'verbs', 'numbers'])
  assert.equal(COURSE[COURSE.length - 1].id, 'cases')
})

test('the beginner (A1) topics are all covered', () => {
  const text = JSON.stringify(COURSE)
  const a1 = [
    'imam', 'nemam', 'čitam', 'govorim', 'pišem', 'idem', 'Ne znam', 'kako', 'zašto', 'koliko', 'Kako se zoveš',
    'njihov', 'naše', 'dvadeset', 'sto', 'Koliko imaš godina', 'dva soka', 'Koliko košta', 'Račun, molim', 'Izvolite',
    'u školi', 'Idem u školu', 'desno', 'autobusom', 'Koliko je sati', 'pola tri', 'siječanj', 'januar', 'crven',
    'Pada kiša', 'kuhinja', 'krevet',
  ]
  for (const word of a1) assert.ok(text.includes(word), `missing A1 topic: ${word}`)
})

test('every section of the course notes is covered', () => {
  const text = JSON.stringify(COURSE)
  const fromNotes = [
    'ja', 'one su', 'jesam', 'nisu', 'ujak', 'teta', 'srijeda', 'sutra', 'poštarica', 'policajka', 'pilotkinja',
    'vatrogasac', 'znanstvenica', 'plesačica', 'političarka', 'prodavačica', 'cvjećarka', 'vinar', 'mesnica', 'vinarija',
    'frizerski salon', 'ljubičica', 'suncokret', 'odbojka', 'Modrić', 'Kostelić', 'Lisac', 'Tesla', 'Makedonka', 'Grkinja',
    'Japanka', 'Austrijanka', 'Zagrepčanka', 'stanovnica', 'Čileanac', 'Uđite', 'Ugodan boravak', 'Lijepo spavaj',
    'lijepa', 'ćevapi', 'Njemačka', 'tramvaj', 'jesen', 'Što ste po nacionalnosti',
  ]
  for (const word of fromNotes) assert.ok(text.includes(word), `missing from the course: ${word}`)
})

test('ids are unique and every lesson starts by teaching', () => {
  const ids = COURSE.flatMap((u) => u.lessons.map((l) => l.id))
  assert.equal(new Set(ids).size, ids.length)
  assert.equal(new Set(COURSE.map((u) => u.id)).size, COURSE.length)
  for (const u of COURSE) {
    for (const l of u.lessons) {
      assert.equal(l.steps[0].kind, 'teach', `${l.id} should open with an explanation`)
      assert.ok(l.steps.filter((s) => s.kind !== 'teach').length >= 4, `${l.id} needs at least 4 exercises`)
    }
  }
})

test('every exercise is answerable in every variant', () => {
  for (const unit of COURSE) {
    for (const lesson of unit.lessons) {
      lesson.steps.forEach((step, i) => {
        const where = `${lesson.id} step ${i}`
        for (const variant of VARIANTS) {
          switch (step.kind) {
            case 'choice':
            case 'fill': {
              assert.ok(step.answer >= 0 && step.answer < step.options.length, `${where}: answer index`)
              const texts = step.options.map((o) => pick(o, variant))
              assert.equal(new Set(texts).size, texts.length, `${where} (${variant}): duplicate options`)
              break
            }
            case 'type':
              assert.ok(step.answers.length > 0, `${where}: no answers`)
              break
            case 'build': {
              // The first answer must be buildable from its own tiles, and no extra tile may also be an answer word.
              const tiles = sentenceTiles(pick(step.answers[0], variant))
              assert.equal(checkAnswer(tiles.join(' '), step.answers.map((a) => pick(a, variant))), 'correct', where)
              for (const extra of step.extra) {
                assert.ok(!tiles.includes(pick(extra, variant)), `${where} (${variant}): extra tile "${pick(extra, variant)}" is in the answer`)
              }
              break
            }
            case 'match': {
              assert.ok(step.pairs.length >= 3 && step.pairs.length <= 6, `${where}: 3–6 pairs`)
              const left = step.pairs.map(([t]) => pick(t, variant))
              const right = step.pairs.map(([, en]) => en)
              assert.equal(new Set(left).size, left.length, `${where}: duplicate left`)
              assert.equal(new Set(right).size, right.length, `${where}: duplicate right`)
              break
            }
            case 'write': {
              for (const c of step.checks) new RegExp(c.pattern) // throws if a pattern is invalid
              const missing = checkWriting(pick(step.model, variant), step.checks, step.minWords)
              assert.deepEqual(missing, [], `${where} (${variant}): the example answer misses ${missing.join(', ')}`)
              assert.notDeepEqual(checkWriting('Hello there.', step.checks, step.minWords), [], `${where}: an unrelated text passes`)
              break
            }
            case 'teach':
              break
          }
        }
      })
    }
  }
})

test('variant spot checks', () => {
  const step = (lessonId: string, i: number) => COURSE.flatMap((u) => u.lessons).find((l) => l.id === lessonId)!.steps[i]
  const greet = step('greetings-1', 0)
  assert.equal(greet.kind, 'teach')
  if (greet.kind === 'teach') assert.deepEqual(all(greet.table!.rows[2][0]), ['Dobra večer!', 'Dobra večer!', 'Dobro veče!'])
  const unit5 = COURSE.find((u) => u.id === 'family')!
  assert.deepEqual(all(unit5.native), ['Obitelj', 'Porodica', 'Porodica'])
})
