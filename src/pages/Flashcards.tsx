import { useEffect, useMemo, useRef, useState, type FormEvent } from 'react'
import { COURSE } from '../course/content'
import {
  CUSTOM_DECK, NOUN_DECK, backText, buildCards, buildQueue, faces, formatInterval, grade, isMature,
  type Direction, type Face, type Rating,
} from '../course/flashcards'
import { dayKey } from '../course/progress'
import { VOCAB } from '../data/vocab'
import { formatWait } from '../data/study'
import { Card, Icon, PageHeader, SectionTitle, Stat, btnPrimary, linkClass } from '../components/ui'
import { useApp } from '../state'

const LANGUAGE_NAMES = { hr: 'Croatian', bs: 'Bosnian', sr: 'Serbian' } as const

function deckName(id: string): string {
  if (id === NOUN_DECK) return 'Noun library'
  if (id === CUSTOM_DECK) return 'My cards'
  return COURSE.find((u) => u.id === id)?.title ?? id
}

export function Flashcards() {
  const { cardStates, flashSettings, daily, customCards } = useApp()
  const [studying, setStudying] = useState<Face[] | null>(null)

  const cards = useMemo(() => buildCards(COURSE, VOCAB, customCards), [customCards])
  const allFaces = useMemo(() => faces(cards, flashSettings.direction), [cards, flashSettings.direction])
  const now = Date.now()
  const queue = buildQueue(allFaces, cardStates, flashSettings, daily, dayKey(new Date()), now)

  if (studying) return <Study initial={studying} onExit={() => setStudying(null)} />

  const learned = allFaces.filter((f) => isMature(cardStates[f.key])).length
  const nextDue = allFaces.reduce<number | null>((min, f) => {
    const due = cardStates[f.key]?.due
    return due !== undefined && due > now && (min === null || due < min) ? due : min
  }, null)
  const total = queue.due.length + queue.fresh.length

  return (
    <div className="mx-auto max-w-3xl space-y-6">
      <PageHeader title="Flashcards" subtitle="Spaced repetition for every word and phrase in the course, plus your own cards." />

      <div className="grid grid-cols-2 gap-3 sm:grid-cols-4">
        <Stat label="Ready to review" value={queue.due.length} hint="scheduled for today" />
        <Stat label="New today" value={queue.fresh.length} hint={`of ${flashSettings.newPerDay} a day`} />
        <Stat label="Learned" value={learned} hint="interval 3+ weeks" />
        <Stat label="Cards" value={allFaces.length} />
      </div>

      <Card className="flex flex-col items-start gap-4 sm:flex-row sm:items-center sm:justify-between">
        <div>
          <p className="text-xl font-black text-stone-900">{total > 0 ? `${total} cards to study` : 'All done for today'}</p>
          <p className="text-stone-500">
            {total > 0
              ? `${queue.due.length} reviews and ${queue.fresh.length} new cards.`
              : nextDue
                ? `Next card is due ${formatWait(nextDue - now)}. You can raise the new-card limit below.`
                : 'Raise the new-card limit below to learn more.'}
          </p>
        </div>
        <button type="button" disabled={total === 0} onClick={() => setStudying([...queue.due, ...queue.fresh])} className={`${btnPrimary} w-full py-3 text-lg sm:w-auto`}>
          Study now
        </button>
      </Card>

      <DeckPicker counts={countByDeck(allFaces.map((f) => f.card.deck))} />
      <FlashSettingsCard />
      <MyCards />
    </div>
  )
}

function countByDeck(decks: string[]): Map<string, number> {
  const counts = new Map<string, number>()
  for (const d of decks) counts.set(d, (counts.get(d) ?? 0) + 1)
  return counts
}

function DeckPicker({ counts }: { counts: Map<string, number> }) {
  const { flashSettings, setFlashSettings } = useApp()
  const selected = flashSettings.decks
  const all = selected.length === 0
  const toggle = (id: string) =>
    setFlashSettings((s) => {
      const has = s.decks.includes(id)
      return { ...s, decks: has ? s.decks.filter((d) => d !== id) : [...s.decks, id] }
    })
  const chip = (on: boolean) =>
    'inline-flex items-center gap-2 rounded-full border-2 px-3 py-1 text-sm font-bold transition-colors ' +
    (on ? 'border-brand-400 bg-brand-50 text-brand-700' : 'border-stone-200 text-stone-500 hover:bg-stone-50')

  return (
    <Card>
      <SectionTitle>Decks</SectionTitle>
      <div className="flex flex-wrap gap-2">
        <button type="button" aria-pressed={all} onClick={() => setFlashSettings((s) => ({ ...s, decks: [] }))} className={chip(all)}>
          All decks
        </button>
        {[...counts.entries()].map(([id, n]) => (
          <button key={id} type="button" aria-pressed={!all && selected.includes(id)} onClick={() => toggle(id)} className={chip(!all && selected.includes(id))}>
            {deckName(id)} <span className="text-xs opacity-70">{n}</span>
          </button>
        ))}
      </div>
    </Card>
  )
}

const DIRECTIONS: Array<{ value: Direction; label: string }> = [
  { value: 'forward', label: 'Language → English' },
  { value: 'reverse', label: 'English → Language' },
  { value: 'both', label: 'Both' },
]

function FlashSettingsCard() {
  const { flashSettings, setFlashSettings } = useApp()
  return (
    <Card>
      <SectionTitle>Settings</SectionTitle>
      <div className="space-y-6">
        <label className="block">
          <span className="flex items-baseline justify-between font-bold text-stone-700">
            New cards per day <span className="tabular-nums text-stone-500">{flashSettings.newPerDay}</span>
          </span>
          <input
            type="range"
            min={0}
            max={50}
            step={5}
            value={flashSettings.newPerDay}
            onChange={(e) => setFlashSettings((s) => ({ ...s, newPerDay: Number(e.target.value) }))}
            className="mt-3 w-full accent-brand-600"
          />
        </label>
        <fieldset>
          <legend className="font-bold text-stone-700">Direction</legend>
          <div className="mt-2 grid gap-2 sm:grid-cols-3">
            {DIRECTIONS.map((d) => (
              <label
                key={d.value}
                className={
                  'cursor-pointer rounded-xl border-2 px-3 py-2 text-center text-sm font-bold ' +
                  (flashSettings.direction === d.value ? 'border-brand-400 bg-brand-50 text-brand-700' : 'border-stone-200 text-stone-500 hover:bg-stone-50')
                }
              >
                <input
                  type="radio"
                  name="direction"
                  value={d.value}
                  checked={flashSettings.direction === d.value}
                  onChange={() => setFlashSettings((s) => ({ ...s, direction: d.value }))}
                  className="sr-only"
                />
                {d.label}
              </label>
            ))}
          </div>
        </fieldset>
      </div>
    </Card>
  )
}

function MyCards() {
  const { customCards, addCustomCard, removeCustomCard, show } = useApp()
  const [front, setFront] = useState('')
  const [back, setBack] = useState('')

  function submit(e: FormEvent) {
    e.preventDefault()
    if (!front.trim() || !back.trim()) return
    addCustomCard(front, back)
    setFront('')
    setBack('')
  }

  const input =
    'w-full rounded-xl border-2 border-stone-200 bg-white px-3 py-2 font-semibold text-stone-900 outline-none placeholder:font-normal placeholder:text-stone-300 focus:border-brand-400'

  return (
    <Card>
      <SectionTitle>My cards</SectionTitle>
      <form onSubmit={submit} className="grid gap-3 sm:grid-cols-[1fr_1fr_auto] sm:items-end">
        <label className="block">
          <span className="text-sm font-bold text-stone-600">Front (in the language)</span>
          <input value={front} onChange={(e) => setFront(e.target.value)} placeholder="e.g. sladoled" className={`${input} mt-1`} />
        </label>
        <label className="block">
          <span className="text-sm font-bold text-stone-600">Back (meaning)</span>
          <input value={back} onChange={(e) => setBack(e.target.value)} placeholder="e.g. ice cream" className={`${input} mt-1`} />
        </label>
        <button type="submit" disabled={!front.trim() || !back.trim()} className={btnPrimary}>
          Add card
        </button>
      </form>
      {customCards.length > 0 && (
        <ul className="mt-4 divide-y-2 divide-stone-100 rounded-2xl border-2 border-stone-200">
          {customCards.map((c) => (
            <li key={c.id} className="flex items-center justify-between gap-3 px-4 py-2.5">
              <span className="min-w-0">
                <span className="font-extrabold text-stone-900">{show(c.front)}</span>
                <span className="ml-2 text-stone-500">{c.back}</span>
              </span>
              <button type="button" onClick={() => removeCustomCard(c.id)} className="shrink-0 text-sm font-bold text-rose-600 hover:underline">
                Remove
              </button>
            </li>
          ))}
        </ul>
      )}
    </Card>
  )
}

// ───────────── study session ─────────────

const RATINGS: Array<{ rating: Rating; label: string; key: string; className: string }> = [
  { rating: 'again', label: 'Again', key: '1', className: 'border-rose-300 bg-rose-50 text-rose-700 hover:bg-rose-100' },
  { rating: 'hard', label: 'Hard', key: '2', className: 'border-amber-300 bg-amber-50 text-amber-800 hover:bg-amber-100' },
  { rating: 'good', label: 'Good', key: '3', className: 'border-emerald-300 bg-emerald-50 text-emerald-700 hover:bg-emerald-100' },
  { rating: 'easy', label: 'Easy', key: '4', className: 'border-sky-300 bg-sky-50 text-sky-700 hover:bg-sky-100' },
]

function Study({ initial, onExit }: { initial: Face[]; onExit: () => void }) {
  const { cardStates, gradeCard, finishFlashcards, say, variant } = useApp()
  const [queue, setQueue] = useState<Face[]>(initial)
  const [pos, setPos] = useState(0)
  const [revealed, setRevealed] = useState(false)
  const [studied, setStudied] = useState(0)
  const [done, setDone] = useState<number | null>(null)
  // Which faces were new when the session started (for the daily new-card count).
  const startStates = useRef(cardStates)

  const face = queue[pos]

  function rate(rating: Rating) {
    if (!face || !revealed) return
    const isNew = !startStates.current[face.key] && !queue.slice(0, pos).some((f) => f.key === face.key)
    gradeCard(face.key, rating, isNew)
    setStudied((n) => n + 1)
    const nextQueue = rating === 'again' ? [...queue.slice(0, pos + 4), face, ...queue.slice(pos + 4)] : queue
    setQueue(nextQueue)
    setRevealed(false)
    if (pos + 1 >= nextQueue.length) setDone(finishFlashcards(studied + 1))
    else setPos(pos + 1)
  }

  const handlers = useRef({ rate, setRevealed, revealed })
  handlers.current = { rate, setRevealed, revealed }
  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if (e.target instanceof HTMLInputElement || e.target instanceof HTMLTextAreaElement) return
      const h = handlers.current
      if ((e.key === ' ' || e.key === 'Enter') && !h.revealed) {
        e.preventDefault()
        h.setRevealed(true)
        return
      }
      const r = RATINGS.find((x) => x.key === e.key)
      if (r && h.revealed) h.rate(r.rating)
    }
    window.addEventListener('keydown', onKey)
    return () => window.removeEventListener('keydown', onKey)
  }, [])

  if (done !== null || !face) {
    return (
      <div className="mx-auto max-w-xl">
        <Card className="text-center">
          <div className="mx-auto grid h-16 w-16 place-items-center rounded-full bg-emerald-50 text-emerald-500">
            <Icon name="check" size={32} />
          </div>
          <p className="mt-3 text-2xl font-black text-stone-900">Session complete</p>
          <p className="mt-1 text-stone-500">
            {studied} cards studied{done ? ` · +${done} XP` : ''}. Come back tomorrow for the next batch.
          </p>
          <button type="button" onClick={onExit} className={`${btnPrimary} mt-5`}>
            Back to decks
          </button>
        </Card>
      </div>
    )
  }

  const now = Date.now()
  const state = cardStates[face.key]
  const front = face.reverse ? backText(face.card, variant) : say(face.card.front)
  const back = face.reverse ? say(face.card.front) : backText(face.card, variant)
  const remaining = queue.length - pos

  return (
    <div className="mx-auto max-w-xl">
      <div className="mb-4 flex items-center justify-between">
        <button type="button" onClick={onExit} className={`${linkClass} inline-flex items-center gap-1.5`}>
          <Icon name="back" size={18} /> Decks
        </button>
        <span className="text-sm font-bold text-stone-500">{remaining} left</span>
      </div>

      <div className="rounded-3xl border-2 border-b-[6px] border-stone-200 bg-white">
        <div className="flex items-center justify-between px-5 pt-4 text-xs font-extrabold uppercase tracking-widest text-stone-400">
          <span>{deckName(face.card.deck)}</span>
          <span>{!state ? 'New' : state.reps === 0 ? 'Learning' : 'Review'}</span>
        </div>
        <div className="flex min-h-[12rem] flex-col items-center justify-center px-6 py-8 text-center">
          {face.reverse && <p className="mb-2 text-sm font-bold text-stone-400">How do you say this in {LANGUAGE_NAMES[variant]}?</p>}
          <p className="text-3xl font-black leading-tight text-stone-900 sm:text-4xl">{front}</p>
        </div>
        {revealed && (
          <div className="animate-rise border-t-2 border-dashed border-stone-200 px-6 py-6 text-center">
            <p className="text-2xl font-bold text-brand-700">{back}</p>
          </div>
        )}
      </div>

      <div className="mt-5">
        {!revealed ? (
          <button type="button" onClick={() => setRevealed(true)} className={`${btnPrimary} w-full py-3.5 text-lg`}>
            Show answer <span className="hidden text-sm font-bold opacity-70 sm:inline">· Space</span>
          </button>
        ) : (
          <div className="grid grid-cols-4 gap-2">
            {RATINGS.map((r) => {
              const next = grade(state, r.rating, now)
              return (
                <button
                  key={r.rating}
                  type="button"
                  onClick={() => rate(r.rating)}
                  className={`flex flex-col items-center rounded-2xl border-2 border-b-4 py-2.5 font-extrabold transition active:translate-y-[2px] active:border-b-2 ${r.className}`}
                >
                  <span>{r.label}</span>
                  <span className="text-xs font-bold opacity-70">{formatInterval(next.due - now)}</span>
                </button>
              )
            })}
          </div>
        )}
        <p className="mt-3 hidden text-center text-xs font-bold text-stone-400 sm:block">
          Keys: Space to show · 1 Again · 2 Hard · 3 Good · 4 Easy
        </p>
      </div>
    </div>
  )
}
