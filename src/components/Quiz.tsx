import { useMemo, useState, type FormEvent } from 'react'
import { gradeAnswer, type Verdict } from '../engine/answer'
import { CASE_HINTS, CASE_LABELS, allForms } from '../engine/declension'
import { pickNext, type Quality } from '../engine/srs'
import { TOPIC_LABELS, VOCAB, resolve } from '../data/vocab'
import { buildKeys, deckStats, formatWait, nextDue, parseKey, type StudyFilter } from '../data/study'
import { Link } from '../router'
import { useApp } from '../state'
import { CaseTable } from './CaseTable'
import { Badge, Card, GENDER_LABELS, btnPrimary, btnSecondary, linkClass } from './ui'

const NUMBER_LABEL = { sg: 'singular', pl: 'plural' } as const
const QUALITY: Record<Verdict, Quality> = { correct: 4, diacritics: 3, wrong: 1 }

export function Quiz({ filter }: { filter: StudyFilter }) {
  const { variant, script, enabledCases, deck, recordReview, show } = useApp()
  const { topic, wordId } = filter
  const keys = useMemo(
    () => buildKeys(variant, enabledCases, { topic, wordId }),
    [variant, enabledCases, topic, wordId],
  )

  const [current, setCurrent] = useState<string | null>(() => pickNext(deck, keys, Date.now()))
  const [input, setInput] = useState('')
  const [verdict, setVerdict] = useState<Verdict | null>(null)
  const [session, setSession] = useState({ answered: 0, correct: 0 })

  const now = Date.now()
  const stats = deckStats(deck, keys, now)

  const footer = (
    <p className="mt-4 text-center text-sm text-stone-500">
      {stats.due} due · {stats.fresh} new · this session {session.correct}/{session.answered} correct
    </p>
  )

  if (!current) {
    const upcoming = nextDue(deck, keys)
    return (
      <Card className="text-center">
        {keys.length === 0 ? (
          <>
            <p className="text-lg font-semibold">Nothing to practise here</p>
            <p className="mt-1 text-stone-600">
              No forms match your filters. <Link to="/settings" className={linkClass}>Check your cases in Settings</Link>.
            </p>
          </>
        ) : (
          <>
            <p className="text-lg font-semibold">You are all caught up 🎉</p>
            <p className="mt-1 text-stone-600">
              {upcoming ? `Your next review is ${formatWait(upcoming - now)}.` : 'Nothing is due right now.'}
            </p>
            <div className="mt-4 flex justify-center gap-2">
              <Link to="/practice" className={btnSecondary}>All topics</Link>
              <Link to="/" className={btnPrimary}>Back home</Link>
            </div>
          </>
        )}
        {footer}
      </Card>
    )
  }

  const parsed = parseKey(current)
  const entry = VOCAB.find((e) => e.id === parsed.id)!
  const noun = resolve(entry, variant)
  const accepted = allForms(noun, parsed.num, parsed.case)
  const expected = accepted.join(' / ')

  function finish(v: Verdict) {
    setVerdict(v)
    recordReview(current!, QUALITY[v])
    setSession((s) => ({ answered: s.answered + 1, correct: s.correct + (v === 'wrong' ? 0 : 1) }))
  }

  function next() {
    setInput('')
    setVerdict(null)
    setCurrent(pickNext(deck, keys, Date.now()))
  }

  function submit(e: FormEvent) {
    e.preventDefault()
    if (verdict) return next()
    if (input.trim() === '') return // don't penalise an accidental Enter
    const verdicts = accepted.map((form) => gradeAnswer(input, form))
    finish(verdicts.includes('correct') ? 'correct' : verdicts.includes('diacritics') ? 'diacritics' : 'wrong')
  }

  return (
    <>
      <Card>
        <div className="mb-4 flex flex-wrap items-center gap-2">
          <Badge>{TOPIC_LABELS[entry.topic]}</Badge>
          <Badge>{GENDER_LABELS[noun.gender]}</Badge>
        </div>

        <p className="text-sm text-stone-500">{entry.gloss}</p>
        <p className="text-4xl font-bold tracking-tight">{show(noun.lemma)}</p>

        <p className="mt-4 text-lg">
          Type the{' '}
          <span className="rounded-lg bg-brand-50 px-2 py-0.5 font-semibold text-brand-700">
            {CASE_LABELS[parsed.case].toLowerCase()} {NUMBER_LABEL[parsed.num]}
          </span>
        </p>
        <p className="text-sm text-stone-500">Used for: {CASE_HINTS[parsed.case]}</p>

        <form onSubmit={submit} className="mt-4">
          <div className="flex gap-2">
            <input
              autoFocus
              value={input}
              readOnly={verdict !== null}
              onChange={(e) => setInput(e.target.value)}
              lang={variant === 'sr' && script === 'cyrillic' ? 'sr-Cyrl' : variant}
              autoCapitalize="none"
              autoComplete="off"
              autoCorrect="off"
              spellCheck={false}
              aria-label="Your answer"
              placeholder="Your answer"
              className="min-w-0 flex-1 rounded-xl border border-stone-300 bg-white px-3 py-2 text-lg outline-none focus:border-brand-500 focus:ring-2 focus:ring-brand-200"
            />
            <button type="submit" className={btnPrimary}>
              {verdict ? 'Next' : 'Check'}
            </button>
          </div>
          {!verdict && (
            <div className="mt-2 flex items-center justify-between text-sm">
              <span className="text-stone-500">Accents optional · Cyrillic OK</span>
              <button type="button" onClick={() => finish('wrong')} className={`${linkClass} whitespace-nowrap`}>
                Show answer
              </button>
            </div>
          )}
        </form>

        {verdict && (
          <p
            role="status"
            className={
              'mt-4 rounded-xl px-3 py-2 text-sm ' +
              (verdict === 'correct'
                ? 'bg-emerald-50 text-emerald-800'
                : verdict === 'diacritics'
                  ? 'bg-amber-50 text-amber-800'
                  : 'bg-rose-50 text-rose-800')
            }
          >
            {verdict === 'correct' && <>Correct: <strong>{show(expected)}</strong></>}
            {verdict === 'diacritics' && <>Almost. Mind the diacritics: <strong>{show(expected)}</strong></>}
            {verdict === 'wrong' && <>The answer is <strong>{show(expected)}</strong></>}
          </p>
        )}

        {verdict && (
          <details className="mt-4" open>
            <summary className="cursor-pointer text-sm font-medium text-stone-600">Full table</summary>
            <div className="mt-2">
              <CaseTable noun={noun} script={script} highlight={{ num: parsed.num, case: parsed.case }} />
            </div>
          </details>
        )}
      </Card>
      {footer}
    </>
  )
}
