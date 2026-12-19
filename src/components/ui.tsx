import { Fragment, type ReactNode } from 'react'
import type { Gender } from '../engine/declension'
import type { UnitColor } from '../course/types'
import { useApp } from '../state'

export const GENDER_LABELS: Record<Gender, string> = {
  m: 'Masculine',
  f: 'Feminine',
  n: 'Neuter',
}

// ───────────── buttons ─────────────
// "Tactile" buttons: a darker bottom border that collapses when pressed.

const FOCUS = 'focus:outline-none focus-visible:ring-4 focus-visible:ring-brand-200'
const PRESS = 'whitespace-nowrap transition active:translate-y-[2px] active:border-b-2 disabled:pointer-events-none disabled:opacity-50'

export const btnPrimary =
  `inline-flex items-center justify-center gap-2 rounded-2xl border-b-4 border-brand-800 bg-brand-600 px-5 py-2.5 font-extrabold tracking-wide text-white hover:bg-brand-500 ${PRESS} ${FOCUS}`

export const btnSecondary =
  `inline-flex items-center justify-center gap-2 rounded-2xl border-2 border-b-4 border-stone-200 bg-white px-5 py-2 font-extrabold tracking-wide text-stone-600 hover:bg-stone-50 ${PRESS} ${FOCUS}`

export const btnDanger =
  `inline-flex items-center justify-center gap-2 rounded-2xl border-2 border-b-4 border-rose-200 bg-white px-5 py-2 font-extrabold tracking-wide text-rose-600 hover:bg-rose-50 ${PRESS} ${FOCUS}`

export const linkClass = 'font-bold text-brand-600 underline-offset-2 hover:underline'

// ───────────── layout pieces ─────────────

export function PageHeader({ title, subtitle, action }: { title: string; subtitle?: string; action?: ReactNode }) {
  return (
    <div className="mb-6 flex items-start justify-between gap-4">
      <div>
        <h1 className="text-3xl font-black tracking-tight text-stone-900">{title}</h1>
        {subtitle && <p className="mt-1 text-stone-500">{subtitle}</p>}
      </div>
      {action}
    </div>
  )
}

export function Card({ children, className = '' }: { children: ReactNode; className?: string }) {
  return <section className={`rounded-3xl border-2 border-stone-200 bg-white p-5 ${className}`}>{children}</section>
}

export function SectionTitle({ children }: { children: ReactNode }) {
  return <h2 className="mb-3 text-xs font-extrabold uppercase tracking-widest text-stone-400">{children}</h2>
}

type Tone = 'stone' | 'brand' | 'emerald' | 'amber' | 'rose'

const TONES: Record<Tone, string> = {
  stone: 'bg-stone-100 text-stone-600',
  brand: 'bg-brand-50 text-brand-700',
  emerald: 'bg-emerald-50 text-emerald-700',
  amber: 'bg-amber-50 text-amber-700',
  rose: 'bg-rose-50 text-rose-700',
}

export function Badge({ children, tone = 'stone' }: { children: ReactNode; tone?: Tone }) {
  return <span className={`inline-flex items-center rounded-full px-2.5 py-0.5 text-xs font-bold ${TONES[tone]}`}>{children}</span>
}

export function ProgressBar({ value, max, label, className = 'bg-brand-500' }: { value: number; max: number; label: string; className?: string }) {
  const pct = max === 0 ? 0 : Math.round((value / max) * 100)
  return (
    <div
      role="progressbar"
      aria-label={label}
      aria-valuemin={0}
      aria-valuemax={max}
      aria-valuenow={value}
      className="h-3 w-full overflow-hidden rounded-full bg-stone-200"
    >
      <div className={`h-full rounded-full transition-[width] duration-500 ${className}`} style={{ width: `${pct}%` }} />
    </div>
  )
}

export function Stat({ label, value, hint }: { label: string; value: number | string; hint?: string }) {
  return (
    <div className="rounded-2xl border-2 border-stone-200 bg-white p-4">
      <p className="text-2xl font-black tabular-nums text-stone-900">{value}</p>
      <p className="text-sm font-bold text-stone-600">{label}</p>
      {hint && <p className="text-xs text-stone-400">{hint}</p>}
    </div>
  )
}

// ───────────── icons ─────────────

const ICONS = {
  home: 'M3 11.5 12 4l9 7.5M5.5 9.5V20h4.5v-6h4v6h4.5V9.5',
  cases: 'M4 6h16M4 12h10M4 18h13',
  cards: 'M8 3.5h10.5a2 2 0 0 1 2 2V16M5.5 7h10a2 2 0 0 1 2 2v9.5a2 2 0 0 1-2 2h-10a2 2 0 0 1-2-2V9a2 2 0 0 1 2-2z',
  repeat: 'M4 12a8 8 0 0 1 13.7-5.6L20 9M20 4v5h-5M20 12a8 8 0 0 1-13.7 5.6L4 15M4 20v-5h5',
  book: 'M5 4.5A1.5 1.5 0 0 1 6.5 3H19v15H6.5A1.5 1.5 0 0 0 5 19.5v-15ZM5 19.5A1.5 1.5 0 0 0 6.5 21H19',
  settings: 'M4 21v-7M4 10V3M12 21v-9M12 8V3M20 21v-5M20 12V3M1 14h6M9 8h6M17 16h6',
  check: 'M5 12.5 10 17.5 19.5 7',
  lock: 'M7 11V8a5 5 0 0 1 10 0v3M5.5 11h13v9.5h-13z',
  star: 'M12 3.5l2.6 5.4 5.9.8-4.3 4.1 1 5.8L12 16.8l-5.2 2.8 1-5.8-4.3-4.1 5.9-.8z',
  flame: 'M12 21c3.9 0 6.5-2.6 6.5-6.3 0-3.6-2.6-5.6-3.7-8.7-.3 2.2-1.5 3.6-2.8 4.3C12.4 6.8 10.6 4.3 8.4 3c.3 3.7-3 5.9-3 10.2C5.5 18.1 8.2 21 12 21z',
  bolt: 'M13 2.5 4.5 13.5H11l-1 8 8.5-11H12l1-8z',
  close: 'M6 6l12 12M18 6 6 18',
  bulb: 'M9 18h6M10 21h4M12 3a6 6 0 0 0-3.6 10.8c.6.5 1 1.2 1 2V16h5.2v-.2c0-.8.4-1.5 1-2A6 6 0 0 0 12 3z',
  guide: 'M4 5.5C6.5 4 9.5 4 12 5.5 14.5 4 17.5 4 20 5.5V19c-2.5-1.5-5.5-1.5-8 0-2.5-1.5-5.5-1.5-8 0zM12 5.5V19',
  arrow: 'M5 12h14M13 6l6 6-6 6',
  back: 'M19 12H5M11 6l-6 6 6 6',
  trophy: 'M8 4h8v5a4 4 0 0 1-8 0zM8 6H4.5a3 3 0 0 0 3.5 4M16 6h3.5a3 3 0 0 1-3.5 4M12 13v4M8.5 20.5h7M10 17h4v3.5h-4z',
  target: 'M12 21a9 9 0 1 0 0-18 9 9 0 0 0 0 18zM12 16.5a4.5 4.5 0 1 0 0-9 4.5 4.5 0 0 0 0 9zM12 12h.01',
} as const

export type IconName = keyof typeof ICONS

export function Icon({ name, size = 22, className = '', filled = false }: { name: IconName; size?: number; className?: string; filled?: boolean }) {
  return (
    <svg
      viewBox="0 0 24 24"
      width={size}
      height={size}
      fill={filled ? 'currentColor' : 'none'}
      stroke="currentColor"
      strokeWidth={filled ? 1.5 : 2.2}
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
      className={className}
    >
      <path d={ICONS[name]} />
    </svg>
  )
}

// ───────────── target-language helpers ─────────────

const LANGUAGE_NAMES = { hr: 'Croatian', bs: 'Bosnian', sr: 'Serbian' } as const

/** Renders *starred* fragments as bold target-language text; {lang} becomes the language name. */
export function Rich({ text }: { text: string }) {
  const { show, variant } = useApp()
  const parts = text.replace(/\{lang\}/g, LANGUAGE_NAMES[variant]).split(/(\*[^*]+\*)/g)
  return (
    <>
      {parts.map((part, i) =>
        part.length > 2 && part.startsWith('*') && part.endsWith('*') ? (
          <strong key={i} className="font-extrabold text-stone-900">{show(part.slice(1, -1))}</strong>
        ) : (
          <Fragment key={i}>{part}</Fragment>
        ),
      )}
    </>
  )
}

// ───────────── unit colours ─────────────
// Literal class strings so Tailwind can see them.

export interface UnitTheme {
  band: string
  bandText: string
  node: string
  nodeEdge: string
  soft: string
  text: string
  bar: string
}

export const UNIT_THEME: Record<UnitColor, UnitTheme> = {
  teal: { band: 'bg-teal-600', bandText: 'text-white', node: 'bg-teal-500', nodeEdge: 'border-teal-700', soft: 'bg-teal-50', text: 'text-teal-700', bar: 'bg-teal-500' },
  coral: { band: 'bg-orange-600', bandText: 'text-white', node: 'bg-orange-500', nodeEdge: 'border-orange-700', soft: 'bg-orange-50', text: 'text-orange-700', bar: 'bg-orange-500' },
  violet: { band: 'bg-violet-600', bandText: 'text-white', node: 'bg-violet-500', nodeEdge: 'border-violet-700', soft: 'bg-violet-50', text: 'text-violet-700', bar: 'bg-violet-500' },
  amber: { band: 'bg-amber-400', bandText: 'text-amber-950', node: 'bg-amber-400', nodeEdge: 'border-amber-600', soft: 'bg-amber-50', text: 'text-amber-700', bar: 'bg-amber-400' },
  sky: { band: 'bg-sky-600', bandText: 'text-white', node: 'bg-sky-500', nodeEdge: 'border-sky-700', soft: 'bg-sky-50', text: 'text-sky-700', bar: 'bg-sky-500' },
  emerald: { band: 'bg-emerald-600', bandText: 'text-white', node: 'bg-emerald-500', nodeEdge: 'border-emerald-700', soft: 'bg-emerald-50', text: 'text-emerald-700', bar: 'bg-emerald-500' },
  rose: { band: 'bg-rose-600', bandText: 'text-white', node: 'bg-rose-500', nodeEdge: 'border-rose-700', soft: 'bg-rose-50', text: 'text-rose-700', bar: 'bg-rose-500' },
  indigo: { band: 'bg-indigo-600', bandText: 'text-white', node: 'bg-indigo-500', nodeEdge: 'border-indigo-700', soft: 'bg-indigo-50', text: 'text-indigo-700', bar: 'bg-indigo-500' },
  cyan: { band: 'bg-cyan-700', bandText: 'text-white', node: 'bg-cyan-500', nodeEdge: 'border-cyan-700', soft: 'bg-cyan-50', text: 'text-cyan-700', bar: 'bg-cyan-500' },
  fuchsia: { band: 'bg-fuchsia-600', bandText: 'text-white', node: 'bg-fuchsia-500', nodeEdge: 'border-fuchsia-700', soft: 'bg-fuchsia-50', text: 'text-fuchsia-700', bar: 'bg-fuchsia-500' },
  slate: { band: 'bg-slate-600', bandText: 'text-white', node: 'bg-slate-600', nodeEdge: 'border-slate-800', soft: 'bg-slate-100', text: 'text-slate-700', bar: 'bg-slate-600' },
}
