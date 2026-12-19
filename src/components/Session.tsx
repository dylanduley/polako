import { useCallback, useEffect, useRef, useState, type ReactNode } from 'react'
import type { Step, Text } from '../course/types'
import {
  BuildExercise, ChoiceExercise, FillExercise, MatchExercise, TypeExercise, WriteExercise, type Result,
} from './exercises'
import { TeachCard } from './TeachCard'
import { Icon, ProgressBar, Rich, btnPrimary } from './ui'
import { navigate } from '../router'
import { useApp } from '../state'

/*
 * The full-screen exercise player shared by lessons and review sessions:
 * progress bar, one step at a time, feedback bar, retry of mistakes.
 */

const PRAISE: Text[] = ['Odlično!', 'Bravo!', 'Tako je!', 'Super!', { hr: 'Točno!', bs: 'Tačno!', sr: 'Tačno!' }]

/** Shared column width so the header, content and feedback bar line up. */
const COLUMN = 'mx-auto w-full max-w-2xl px-5 sm:px-6'

export interface SessionSummary {
  accuracy: number
  xp: number
}

interface SessionProps {
  steps: Step[]
  /** Tailwind class for the progress bar colour. */
  barClass: string
  quitMessage: string
  /** Where the close button goes. Defaults to Home. */
  exitTo?: string
  /** Shown above a step, e.g. which lesson a review item comes from. */
  label?: (index: number) => ReactNode
  /** Called once per step with its first attempt. */
  onFirstAttempt?: (index: number, result: Result) => void
  /** Called when every step is done; returns the XP earned. */
  onFinish: (accuracy: number) => number
  renderSummary: (summary: SessionSummary) => ReactNode
}

export function Session({ steps, barClass, quitMessage, exitTo = '/', label, onFirstAttempt, onFinish, renderSummary }: SessionProps) {
  const { say } = useApp()
  const exerciseCount = steps.filter((s) => s.kind !== 'teach').length

  const [queue, setQueue] = useState<number[]>(() => steps.map((_, i) => i))
  const [pos, setPos] = useState(0)
  const [result, setResult] = useState<Result | null>(null)
  const [firstTry, setFirstTry] = useState<Record<number, boolean>>({})
  const [summary, setSummary] = useState<SessionSummary | null>(null)
  const [canCheck, setCanCheck] = useState(false)
  const [mount, setMount] = useState(0)
  const grader = useRef<(() => Result) | null>(null)

  const stepIndex = queue[pos]
  const step = steps[stepIndex]
  const isRetry = queue.indexOf(stepIndex) < pos

  const onReady = useCallback((g: (() => Result) | null) => {
    grader.current = g
    setCanCheck(g !== null)
  }, [])

  const record = useCallback(
    (r: Result) => {
      setResult(r)
      if (!(stepIndex in firstTry)) onFirstAttempt?.(stepIndex, r)
      setFirstTry((f) => (stepIndex in f ? f : { ...f, [stepIndex]: r.verdict !== 'wrong' && r.perfect !== false }))
      if (r.verdict === 'wrong') setQueue((q) => [...q, stepIndex])
    },
    [stepIndex, firstTry, onFirstAttempt],
  )

  function check() {
    if (grader.current) record(grader.current())
  }

  function advance() {
    if (pos + 1 >= queue.length) {
      const correct = Object.values(firstTry).filter(Boolean).length
      const accuracy = exerciseCount === 0 ? 1 : correct / exerciseCount
      setSummary({ accuracy, xp: onFinish(accuracy) })
      return
    }
    setPos((p) => p + 1)
    setResult(null)
    grader.current = null
    setCanCheck(false)
    setMount((m) => m + 1)
  }

  // The main button: Continue on explanation cards and after checking; Check otherwise.
  const mode: 'continue' | 'check' = step.kind === 'teach' || result ? 'continue' : 'check'
  const primary = mode === 'continue' ? advance : check
  const primaryEnabled = mode === 'continue' || canCheck

  const primaryRef = useRef({ primary, primaryEnabled })
  primaryRef.current = { primary, primaryEnabled }
  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if (e.key !== 'Enter' || summary || e.repeat) return
      e.preventDefault()
      // Defer one tick so state from the keystroke just before (e.g. picking an answer) has settled.
      setTimeout(() => {
        const { primary: run, primaryEnabled: enabled } = primaryRef.current
        if (enabled) run()
      }, 0)
    }
    window.addEventListener('keydown', onKey)
    return () => window.removeEventListener('keydown', onKey)
  }, [summary])

  function quit() {
    if (pos === 0 || window.confirm(quitMessage)) navigate(exitTo)
  }

  if (summary) return <>{renderSummary(summary)}</>

  const progress = pos + (result && result.verdict !== 'wrong' ? 1 : 0)

  return (
    <div className="flex min-h-screen flex-col bg-white">
      <header className={`${COLUMN} flex items-center gap-3 pt-5`}>
        <button
          type="button"
          onClick={quit}
          aria-label="Quit"
          className="-ml-1.5 shrink-0 rounded-xl p-1.5 text-stone-400 hover:bg-stone-100 hover:text-stone-600"
        >
          <Icon name="close" size={26} />
        </button>
        <ProgressBar value={progress} max={queue.length} label="Progress" className={barClass} />
      </header>

      <main className={`${COLUMN} flex-1 pb-56 pt-8 sm:pt-12`}>
        {(isRetry || label) && (
          <div className="mb-4 flex flex-wrap items-center gap-2">
            {isRetry && (
              <span className="inline-flex items-center rounded-full bg-orange-50 px-3 py-1 text-sm font-extrabold text-orange-600">
                Previous mistake: try again
              </span>
            )}
            {label?.(stepIndex)}
          </div>
        )}
        <div key={mount} className="animate-rise">
          <StepView step={step} result={result} onReady={onReady} onDone={record} />
        </div>
      </main>

      <FeedbackBar
        step={step}
        result={result}
        praise={say(PRAISE[pos % PRAISE.length])}
        mode={mode}
        enabled={primaryEnabled}
        onPrimary={primary}
      />
    </div>
  )
}

function StepView({ step, ...props }: { step: Step; result: Result | null; onReady: (g: (() => Result) | null) => void; onDone: (r: Result) => void }) {
  switch (step.kind) {
    case 'teach':
      return <TeachCard step={step} />
    case 'choice':
      return <ChoiceExercise step={step} {...props} />
    case 'fill':
      return <FillExercise step={step} {...props} />
    case 'type':
      return <TypeExercise step={step} {...props} />
    case 'build':
      return <BuildExercise step={step} {...props} />
    case 'match':
      return <MatchExercise step={step} {...props} />
    case 'write':
      return <WriteExercise step={step} {...props} />
  }
}

const TONE = {
  correct: { bar: 'bg-emerald-50', text: 'text-emerald-700', button: ['border-emerald-700 bg-emerald-500', 'hover:bg-emerald-400', 'text-white'] },
  diacritics: { bar: 'bg-linden-50', text: 'text-linden-800', button: ['border-linden-600 bg-linden-400', 'hover:bg-linden-300', 'text-linden-950'] },
  partial: { bar: 'bg-linden-50', text: 'text-linden-800', button: ['border-linden-600 bg-linden-400', 'hover:bg-linden-300', 'text-linden-950'] },
  wrong: { bar: 'bg-rose-50', text: 'text-rose-700', button: ['border-rose-700 bg-rose-500', 'hover:bg-rose-400', 'text-white'] },
} as const

function FeedbackBar({
  step, result, praise, mode, enabled, onPrimary,
}: {
  step: Step
  result: Result | null
  praise: string
  mode: 'continue' | 'check'
  enabled: boolean
  onPrimary: () => void
}) {
  const verdict = result?.verdict
  const explain = step.kind === 'choice' || step.kind === 'fill' || step.kind === 'type' ? step.explain : undefined
  const tone = verdict ? TONE[verdict] : null
  const button = tone
    ? btnPrimary
        .replace('border-brand-800 bg-brand-600', tone.button[0])
        .replace('hover:bg-brand-500', tone.button[1])
        .replace('text-white', tone.button[2])
    : btnPrimary
  const isWriting = step.kind === 'write'

  return (
    <footer className={`fixed inset-x-0 bottom-0 ${tone ? tone.bar : 'border-t-2 border-stone-100 bg-white'}`}>
      <div
        className={`${COLUMN} flex max-h-[60vh] flex-col gap-4 overflow-y-auto py-5 sm:flex-row sm:items-center sm:justify-between sm:py-7`}
        role="status"
        aria-live="polite"
      >
        <div className={`min-w-0 ${tone ? tone.text : ''}`}>
          {verdict === 'correct' && (
            <div className="flex items-center gap-3">
              <span className="grid h-12 w-12 shrink-0 animate-pop place-items-center rounded-full bg-white text-emerald-500">
                <Icon name="check" size={28} />
              </span>
              <div>
                <p className="text-2xl font-black">{isWriting ? 'Great writing!' : praise}</p>
                {result?.perfect === false && <p className="font-semibold">All pairs matched.</p>}
              </div>
            </div>
          )}
          {verdict === 'diacritics' && <p className="text-xl font-black">Almost! Watch the accents.</p>}
          {verdict === 'partial' && <p className="text-xl font-black">Good start!</p>}
          {verdict === 'wrong' && <p className="text-xl font-black">Correct answer:</p>}

          {result?.note && <p className="mt-1 font-semibold">{result.note}</p>}
          {(verdict === 'diacritics' || verdict === 'wrong') && <p className="mt-0.5 text-lg font-bold">{result?.correct}</p>}
          {isWriting && result && (
            <p className="mt-2">
              <span className="font-extrabold">Example answer: </span>
              <span className="font-semibold">{result.correct}</span>
            </p>
          )}
          {result && explain && (
            <p className="mt-1 opacity-80">
              <Rich text={explain} />
            </p>
          )}
        </div>
        <button type="button" onClick={onPrimary} disabled={!enabled} className={`${button} w-full shrink-0 py-3.5 text-lg uppercase sm:w-44`}>
          {mode === 'continue' ? 'Continue' : 'Check'}
        </button>
      </div>
    </footer>
  )
}

// ───────────── summary screen ─────────────

export function SummaryScreen({
  icon, iconClass, eyebrow, eyebrowClass, title, message, stats, primary, secondary, footerLink,
}: {
  icon: 'trophy' | 'check'
  iconClass: string
  eyebrow: string
  eyebrowClass: string
  title: string
  message: string
  stats: Array<{ label: string; value: string; icon: 'bolt' | 'target' | 'flame'; tone: string }>
  primary: ReactNode
  secondary?: ReactNode
  footerLink?: ReactNode
}) {
  return (
    <div className="flex min-h-screen flex-col bg-white">
      <main className="mx-auto flex w-full max-w-lg flex-1 flex-col items-center justify-center px-6 py-10 text-center">
        <div className={`grid h-28 w-28 animate-pop place-items-center rounded-full border-b-8 text-white ${iconClass}`}>
          <Icon name={icon} size={56} />
        </div>
        <p className={`mt-6 text-sm font-extrabold uppercase tracking-widest ${eyebrowClass}`}>{eyebrow}</p>
        <h1 className="mt-1 text-3xl font-black tracking-tight text-stone-900">{title}</h1>
        <p className="mt-1 text-stone-500">{message}</p>
        <div className="mt-8 grid w-full grid-cols-3 gap-3">
          {stats.map((s) => (
            <div key={s.label} className="flex flex-col items-center rounded-2xl border-2 border-stone-200 p-3">
              <Icon name={s.icon} filled={s.icon !== 'target'} className={s.tone} size={26} />
              <p className="mt-1 text-2xl font-black text-stone-900">{s.value}</p>
              <p className="text-xs font-bold uppercase tracking-wide text-stone-400">{s.label}</p>
            </div>
          ))}
        </div>
      </main>
      <footer className="border-t-2 border-stone-100 px-6 py-5">
        <div className={`mx-auto flex max-w-lg flex-col-reverse gap-3 sm:flex-row ${secondary ? 'sm:justify-between' : 'sm:justify-center'}`}>
          {secondary}
          {primary}
        </div>
        {footerLink && <div className="mt-3 text-center">{footerLink}</div>}
      </footer>
    </div>
  )
}

