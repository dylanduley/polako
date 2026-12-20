import { useEffect, useRef, useState } from 'react'
import type { Verdict } from '../engine/answer'
import { checkAnswer, checkWriting, sentenceTiles, shuffle, wordCount } from '../course/check'
import { pick, type BuildStep, type ChoiceStep, type FillStep, type MatchStep, type Text, type TypeStep, type WriteStep } from '../course/types'
import { useApp } from '../state'
import { CARD, Rich } from './ui'

export interface Result {
  /** partial: a writing task that is missing some required elements (never counted as wrong). */
  verdict: Verdict | 'partial'
  /** Extra feedback, e.g. what a piece of writing is missing. */
  note?: string
  /** The correct answer, ready to display. */
  correct: string
  /** False when the learner got there only after mistakes (match exercises). */
  perfect?: boolean
}

export interface ExerciseProps<S> {
  step: S
  /** Set when the answer has been checked. */
  result: Result | null
  /** Register how to grade the current answer, or null if nothing is answered yet. */
  onReady: (grade: (() => Result) | null) => void
  /** For exercises that finish themselves (matching). */
  onDone: (result: Result) => void
}

function Prompt({ text }: { text: string }) {
  return (
    <h2 className="text-2xl font-black tracking-tight text-stone-900 sm:text-3xl">
      <Rich text={text} />
    </h2>
  )
}

/** A speech-bubble with the target-language sentence. */
function TargetBubble({ text }: { text: Text }) {
  const { say } = useApp()
  return (
    <div>
      <p className="inline-block rounded-2xl border-2 border-stone-200 bg-white px-5 py-3 text-2xl font-extrabold text-stone-900">
        {say(text)}
      </p>
    </div>
  )
}

/** A reading passage, shown with each comprehension question. */
function Passage({ text }: { text: Text }) {
  const { say } = useApp()
  return (
    <div className="rounded-3xl border-2 border-stone-200 bg-stone-50 p-5 text-lg leading-relaxed whitespace-pre-line text-stone-800">
      {say(text)}
    </div>
  )
}

/** Number keys 1–9 pick an option while the exercise is open. */
function useNumberKeys(count: number, enabled: boolean, choose: (i: number) => void) {
  const chooseRef = useRef(choose)
  chooseRef.current = choose
  useEffect(() => {
    if (!enabled) return
    const onKey = (e: KeyboardEvent) => {
      if (e.target instanceof HTMLInputElement) return
      const n = Number(e.key)
      if (n >= 1 && n <= count) chooseRef.current(n - 1)
    }
    window.addEventListener('keydown', onKey)
    return () => window.removeEventListener('keydown', onKey)
  }, [count, enabled])
}

/** Answer buttons. `compact` fits the button to its text (fill-in-the-gap options sit in a row). */
function optionClass(state: 'idle' | 'selected' | 'right' | 'wrong' | 'dim' | 'matched', compact = false) {
  const base =
    `flex items-center gap-3 rounded-2xl border-2 border-b-4 py-3.5 text-left text-lg font-bold transition active:translate-y-[2px] disabled:active:translate-y-0 ${compact ? 'w-auto px-6' : 'w-full px-4'} `
  switch (state) {
    case 'selected':
      return base + 'border-brand-400 bg-brand-50 text-brand-800'
    case 'right':
      return base + 'border-emerald-400 bg-emerald-50 text-emerald-800 animate-pop'
    case 'wrong':
      return base + 'border-rose-400 bg-rose-50 text-rose-800 animate-shake'
    case 'dim':
      return base + 'border-stone-200 bg-white text-stone-400'
    case 'matched':
      return base + 'border-stone-100 bg-stone-50 text-stone-300'
    default:
      return base + 'border-stone-200 bg-white text-stone-700 hover:bg-stone-50'
  }
}

function KeyHint({ n, active }: { n: number; active: boolean }) {
  return (
    <span
      className={
        'hidden h-7 w-7 shrink-0 items-center justify-center rounded-lg border-2 text-sm sm:inline-flex ' +
        (active ? 'border-current' : 'border-stone-200 text-stone-400')
      }
    >
      {n}
    </span>
  )
}

// ───────────── multiple choice ─────────────

export function ChoiceExercise({ step, result, onReady }: ExerciseProps<ChoiceStep>) {
  const { say, variant } = useApp()
  const [selected, setSelected] = useState<number | null>(null)
  // Show the options in a random order: in the course data the answer is often listed first.
  const [order] = useState(() => shuffle(step.options.map((_, i) => i)))
  const label = (t: Text) => (step.lang === 'target' ? say(t) : pick(t, variant))
  const correct = label(step.options[step.answer])

  useEffect(() => {
    onReady(selected === null ? null : () => ({ verdict: selected === step.answer ? 'correct' : 'wrong', correct }))
  }, [selected, step.answer, correct, onReady])

  useNumberKeys(step.options.length, !result, (k) => setSelected(order[k]))

  return (
    <div className="space-y-6">
      {step.passage && <Passage text={step.passage} />}
      <Prompt text={step.prompt} />
      {step.target && <TargetBubble text={step.target} />}
      <div className="grid gap-3">
        {order.map((i, pos) => {
          const o = step.options[i]
          const state = result
            ? i === step.answer
              ? 'right'
              : i === selected
                ? 'wrong'
                : 'dim'
            : i === selected
              ? 'selected'
              : 'idle'
          return (
            <button key={i} type="button" disabled={!!result} onClick={() => setSelected(i)} className={optionClass(state)}>
              <KeyHint n={pos + 1} active={state !== 'idle' && state !== 'dim'} />
              {label(o)}
            </button>
          )
        })}
      </div>
    </div>
  )
}

// ───────────── fill the gap ─────────────

export function FillExercise({ step, result, onReady }: ExerciseProps<FillStep>) {
  const { say } = useApp()
  const [selected, setSelected] = useState<number | null>(null)
  // Show the options in a random order: in the course data the answer is often listed first.
  const [order] = useState(() => shuffle(step.options.map((_, i) => i)))

  const correct = joinSentence(say(step.before), say(step.options[step.answer]), say(step.after))

  useEffect(() => {
    onReady(selected === null ? null : () => ({ verdict: selected === step.answer ? 'correct' : 'wrong', correct }))
  }, [selected, step.answer, correct, onReady])

  useNumberKeys(step.options.length, !result, (k) => setSelected(order[k]))

  const after = say(step.after)
  const slotWord = selected === null ? null : say(step.options[selected])
  const slotTone = !result ? 'border-brand-400 text-brand-700' : selected === step.answer ? 'border-emerald-500 text-emerald-700' : 'border-rose-500 text-rose-700'

  return (
    <div className="space-y-6">
      <Prompt text="Fill in the gap" />
      <div className={`p-6 ${CARD}`}>
        <p className="flex flex-wrap items-baseline gap-x-2 gap-y-3 text-2xl font-extrabold text-stone-900 sm:text-3xl">
          {say(step.before) && <span>{say(step.before)}</span>}
          <span
            className={
              'inline-flex min-w-24 justify-center border-b-4 px-2 ' + (slotWord ? slotTone : 'border-dashed border-stone-300 text-transparent')
            }
          >
            {slotWord ?? '___'}
          </span>
          {after && <span className={/^[.,!?]/.test(after) ? '-ml-2' : ''}>{after}</span>}
        </p>
        <p className="mt-3 text-stone-500">{step.translation}</p>
      </div>
      <div className="flex flex-wrap gap-3">
        {order.map((i) => {
          const o = step.options[i]
          const state = result ? (i === step.answer ? 'right' : i === selected ? 'wrong' : 'dim') : i === selected ? 'selected' : 'idle'
          return (
            <button
              key={i}
              type="button"
              disabled={!!result}
              onClick={() => setSelected(i)}
              className={optionClass(state, true)}
            >
              {say(o)}
            </button>
          )
        })}
      </div>
    </div>
  )
}

function joinSentence(before: string, word: string, after: string): string {
  return `${before} ${word}${/^[.,!?]/.test(after) ? '' : ' '}${after}`.trim()
}

// ───────────── type the answer ─────────────

const LATIN_EXTRA = ['č', 'ć', 'đ', 'dž', 'š', 'ž']
const CYRILLIC_EXTRA = ['ђ', 'ж', 'ј', 'љ', 'њ', 'ћ', 'ч', 'џ', 'ш']

export function TypeExercise({ step, result, onReady }: ExerciseProps<TypeStep>) {
  const { say, variant, script } = useApp()
  const [value, setValue] = useState('')
  const input = useRef<HTMLInputElement>(null)

  useEffect(() => {
    const accepted = step.answers.map((a) => pick(a, variant))
    onReady(value.trim() === '' ? null : () => ({ verdict: checkAnswer(value, accepted), correct: say(step.answers[0]) }))
  }, [value, step.answers, variant, say, onReady])

  function insert(ch: string) {
    const el = input.current
    if (!el) return setValue((v) => v + ch)
    const start = el.selectionStart ?? value.length
    const end = el.selectionEnd ?? value.length
    const next = value.slice(0, start) + ch + value.slice(end)
    setValue(next)
    requestAnimationFrame(() => {
      el.focus()
      el.setSelectionRange(start + ch.length, start + ch.length)
    })
  }

  const tone = !result
    ? 'border-stone-200 focus:border-brand-400'
    : result.verdict === 'wrong'
      ? 'border-rose-400 bg-rose-50'
      : result.verdict === 'diacritics'
        ? 'border-linden-400 bg-linden-50'
        : 'border-emerald-400 bg-emerald-50'

  return (
    <div className="space-y-6">
      <Prompt text={step.prompt} />
      {step.target && <TargetBubble text={step.target} />}
      <div>
        <input
          ref={input}
          autoFocus
          value={value}
          readOnly={!!result}
          onChange={(e) => setValue(e.target.value)}
          lang={variant === 'sr' && script === 'cyrillic' ? 'sr-Cyrl' : variant}
          autoCapitalize="none"
          autoComplete="off"
          autoCorrect="off"
          spellCheck={false}
          aria-label="Your answer"
          placeholder="Type your answer"
          className={`w-full rounded-2xl border-2 bg-white px-5 py-4 text-2xl font-bold text-stone-900 outline-none placeholder:font-semibold placeholder:text-stone-300 ${tone}`}
        />
        {!result && (
          <div className="mt-3 flex flex-wrap gap-2" aria-label="Special letters">
            {(script === 'cyrillic' ? CYRILLIC_EXTRA : LATIN_EXTRA).map((ch) => (
              <button
                key={ch}
                type="button"
                onMouseDown={(e) => e.preventDefault()}
                onClick={() => insert(ch)}
                className="h-10 min-w-10 rounded-xl border-2 border-b-4 border-stone-200 bg-white px-2 text-lg font-bold text-stone-600 hover:bg-stone-50 active:translate-y-[2px]"
              >
                {ch}
              </button>
            ))}
          </div>
        )}
      </div>
    </div>
  )
}

// ───────────── build a sentence ─────────────

interface Tile {
  id: number
  text: string
}

export function BuildExercise({ step, result, onReady }: ExerciseProps<BuildStep>) {
  const { say, variant } = useApp()
  // Shuffled once, when the exercise appears.
  const [bank] = useState<Tile[]>(() => {
    const words = [...sentenceTiles(say(step.answers[0])), ...step.extra.map((e) => say(e))]
    return shuffle(words).map((text, id) => ({ id, text }))
  })
  const [chosen, setChosen] = useState<number[]>([])

  useEffect(() => {
    const accepted = step.answers.map((a) => pick(a, variant))
    const sentence = chosen.map((id) => bank[id].text).join(' ')
    onReady(chosen.length === 0 ? null : () => ({ verdict: checkAnswer(sentence, accepted), correct: say(step.answers[0]) }))
  }, [chosen, bank, step.answers, variant, say, onReady])

  // Word tiles: the same shape in the answer line and in the bank; placed tiles pop in.
  const tile = 'rounded-xl border-2 border-b-4 px-3.5 py-2 text-lg font-bold'
  const tileClass = `${tile} border-stone-200 bg-white text-stone-800 transition hover:bg-stone-50 active:translate-y-[2px]`

  return (
    <div className="space-y-6">
      <Prompt text="Write this in {lang}" />
      <p className="inline-block rounded-2xl border-2 border-stone-200 bg-white px-5 py-3 text-xl font-bold text-stone-700">
        {step.english}
      </p>

      <div
        className={
          'flex min-h-[7.5rem] flex-wrap content-start gap-2 rounded-2xl border-2 p-3 transition ' +
          (!result
            ? 'border-dashed border-stone-300 bg-stone-100/60'
            : result.verdict === 'wrong'
              ? 'border-rose-300 bg-rose-50'
              : 'border-emerald-300 bg-emerald-50')
        }
        aria-label="Your sentence"
      >
        {chosen.length === 0 && <span className="self-center px-2 text-stone-400">Tap the words below</span>}
        {chosen.map((id) => (
          <button
            key={id}
            type="button"
            disabled={!!result}
            onClick={() => setChosen((c) => c.filter((x) => x !== id))}
            className={`${tileClass} animate-pop`}
          >
            {bank[id].text}
          </button>
        ))}
      </div>

      <div className="flex flex-wrap justify-center gap-2" aria-label="Word bank">
        {bank.map((tile) => {
          const used = chosen.includes(tile.id)
          return (
            <button
              key={tile.id}
              type="button"
              disabled={used || !!result}
              onClick={() => setChosen((c) => [...c, tile.id])}
              className={
                used ? `${tile} border-stone-200 bg-stone-200 text-transparent` : tileClass
              }
              aria-hidden={used}
            >
              {tile.text}
            </button>
          )
        })}
      </div>
    </div>
  )
}

// ───────────── match pairs ─────────────

export function MatchExercise({ step, result, onDone }: ExerciseProps<MatchStep>) {
  const { say } = useApp()
  const [rightOrder] = useState(() => shuffle(step.pairs.map((_, i) => i)))
  const [leftOrder] = useState(() => shuffle(step.pairs.map((_, i) => i)))
  const [left, setLeft] = useState<number | null>(null)
  const [right, setRight] = useState<number | null>(null)
  const [matched, setMatched] = useState<number[]>([])
  const [wrong, setWrong] = useState<[number, number] | null>(null)
  const [mistakes, setMistakes] = useState(0)
  const resetTimer = useRef<number | undefined>(undefined)
  useEffect(() => () => window.clearTimeout(resetTimer.current), [])

  /** Picks an item on one side; once both sides have a pick, checks the pair. */
  function choose(side: 'left' | 'right', i: number) {
    const l = side === 'left' ? i : left
    const r = side === 'right' ? i : right
    if (l === null || r === null) {
      if (side === 'left') setLeft(i)
      else setRight(i)
      return
    }
    if (l === r) {
      const next = [...matched, l]
      setMatched(next)
      setLeft(null)
      setRight(null)
      if (next.length === step.pairs.length) onDone({ verdict: 'correct', correct: '', perfect: mistakes === 0 })
      return
    }
    // A wrong pair flashes red, then both picks clear.
    setLeft(l)
    setRight(r)
    setWrong([l, r])
    setMistakes((m) => m + 1)
    resetTimer.current = window.setTimeout(() => {
      setWrong(null)
      setLeft(null)
      setRight(null)
    }, 450)
  }

  function cls(i: number, side: 'left' | 'right') {
    const isMatched = matched.includes(i)
    const isSelected = side === 'left' ? left === i : right === i
    const isWrong = wrong !== null && (side === 'left' ? wrong[0] === i : wrong[1] === i)
    if (isMatched) return optionClass('matched') + ' justify-center'
    if (isWrong) return optionClass('wrong') + ' justify-center'
    if (isSelected) return optionClass('selected') + ' justify-center'
    return optionClass('idle') + ' justify-center'
  }

  const locked = !!result || wrong !== null

  return (
    <div className="space-y-6">
      <Prompt text="Tap the matching pairs" />
      <div className="grid grid-cols-2 gap-3">
        <div className="grid gap-3">
          {leftOrder.map((i) => (
            <button key={i} type="button" disabled={locked || matched.includes(i)} onClick={() => choose('left', i)} className={cls(i, 'left')}>
              {say(step.pairs[i][0])}
            </button>
          ))}
        </div>
        <div className="grid gap-3">
          {rightOrder.map((i) => (
            <button key={i} type="button" disabled={locked || matched.includes(i)} onClick={() => choose('right', i)} className={cls(i, 'right')}>
              {step.pairs[i][1]}
            </button>
          ))}
        </div>
      </div>
    </div>
  )
}

// ───────────── free writing ─────────────

export function WriteExercise({ step, result, onReady }: ExerciseProps<WriteStep>) {
  const { say } = useApp()
  const [value, setValue] = useState('')
  const words = wordCount(value)

  useEffect(() => {
    onReady(
      value.trim() === ''
        ? null
        : () => {
            const missing = checkWriting(value, step.checks, step.minWords)
            return {
              verdict: missing.length === 0 ? 'correct' : 'partial',
              correct: say(step.model),
              note: missing.length ? `Try to include: ${missing.join(', ')}.` : undefined,
            }
          },
    )
  }, [value, step, say, onReady])

  return (
    <div className="space-y-6">
      <Prompt text={step.prompt} />
      {step.hint && (
        <p className="text-stone-500">
          <Rich text={step.hint} />
        </p>
      )}
      <div>
        <textarea
          autoFocus
          value={value}
          readOnly={!!result}
          onChange={(e) => setValue(e.target.value)}
          onKeyDown={(e) => {
            // Enter adds a line break here; Check with Ctrl/Cmd + Enter or the button.
            if (e.key === 'Enter' && !(e.metaKey || e.ctrlKey)) e.stopPropagation()
          }}
          rows={6}
          autoCapitalize="sentences"
          spellCheck={false}
          aria-label="Your text"
          placeholder="Write here. č ć đ š ž are optional."
          className="w-full rounded-2xl border-2 border-stone-200 bg-white px-5 py-4 text-lg font-semibold leading-relaxed text-stone-900 outline-none placeholder:font-normal placeholder:text-stone-300 focus:border-brand-400"
        />
        <p className="mt-2 flex justify-between text-sm text-stone-400">
          <span>{words} {words === 1 ? 'word' : 'words'} · aim for {step.minWords}+</span>
          <span className="hidden sm:inline">Ctrl/⌘ + Enter to check</span>
        </p>
      </div>
      <ul className="flex flex-wrap gap-2" aria-label="Include">
        {step.checks.map((c) => (
          <li key={c.label} className="rounded-full bg-stone-100 px-3 py-1 text-sm font-bold text-stone-500">
            {c.label}
          </li>
        ))}
      </ul>
    </div>
  )
}
