import { Fragment, type ReactNode } from 'react'
import type { Gender } from '../engine/declension'
import { LANGUAGE_NAMES } from '../data/vocab'
import { useApp } from '../state'
import { SECTION_THEME, type Section } from '../theme'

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

/** Text fields and selects. */
export const inputClass =
  'rounded-xl border-2 border-stone-200 bg-white px-3 py-2 font-semibold text-stone-900 outline-none placeholder:font-normal placeholder:text-stone-400 focus:border-brand-400'

/** Toggleable filter chips. */
export function chipClass(on: boolean): string {
  return (
    'inline-flex items-center gap-2 rounded-full border-2 px-3 py-1 text-sm font-bold transition-colors ' +
    (on ? 'border-brand-400 bg-brand-50 text-brand-700' : 'border-stone-200 bg-white text-stone-500 hover:bg-stone-50')
  )
}

/** Vertical rhythm for every page: one gap between all top-level blocks. */
export const PAGE = 'mx-auto max-w-3xl space-y-8'

// ───────────── layout pieces ─────────────

export function PageHeader({ title, subtitle, action, section, children }: { title: string; subtitle?: string; action?: ReactNode; section?: Section; children?: ReactNode }) {
  if (section) {
    const t = SECTION_THEME[section]
    return (
      <div className={`rounded-3xl border-b-4 p-5 sm:p-6 ${t.band} ${t.bandText} ${t.edge}`}>
        <div className="flex items-center gap-4">
          <span className="grid h-12 w-12 shrink-0 place-items-center rounded-2xl bg-white/20 sm:h-14 sm:w-14">
            <Icon name={SECTION_ICON[section]} size={28} />
          </span>
          <div className="min-w-0 flex-1">
            <h1 className="text-2xl font-black tracking-tight sm:text-3xl">{title}</h1>
            {subtitle && <p className={`mt-0.5 font-semibold ${t.bandMuted}`}>{subtitle}</p>}
          </div>
          {action}
        </div>
        {children}
      </div>
    )
  }
  return (
    <div className="flex items-start justify-between gap-4">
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

type Tone = 'stone' | 'brand'

const TONES: Record<Tone, string> = {
  stone: 'bg-stone-100 text-stone-600',
  brand: 'bg-brand-50 text-brand-700',
}

export function Badge({ children, tone = 'stone' }: { children: ReactNode; tone?: Tone }) {
  return <span className={`inline-flex items-center rounded-full px-2.5 py-0.5 text-xs font-bold ${TONES[tone]}`}>{children}</span>
}

export function ProgressBar({ value, max, label, className = 'bg-brand-500', size = 'md' }: { value: number; max: number; label: string; className?: string; size?: 'sm' | 'md' }) {
  const pct = max === 0 ? 0 : Math.round((value / max) * 100)
  return (
    <div
      role="progressbar"
      aria-label={label}
      aria-valuemin={0}
      aria-valuemax={max}
      aria-valuenow={value}
      className={(size === 'sm' ? 'mt-2 h-1.5' : 'h-3') + ' w-full overflow-hidden rounded-full bg-stone-200'}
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
  path: 'M6 20a2 2 0 1 1 0-4 2 2 0 0 1 0 4zM18 8a2 2 0 1 1 0-4 2 2 0 0 1 0 4zM8 18h7a3 3 0 0 0 0-6H9a3 3 0 0 1 0-6h7',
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

export const SECTION_ICON: Record<Section, IconName> = {
  home: 'home', learn: 'path', review: 'repeat', cards: 'cards', cases: 'cases', words: 'book', settings: 'settings',
}
