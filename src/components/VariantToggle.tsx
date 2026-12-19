import { VARIANT_LABELS, type Variant } from '../data/vocab'

export type Script = 'latin' | 'cyrillic'

interface SegmentedProps<T extends string> {
  label: string
  value: T
  options: ReadonlyArray<{ value: T; label: string }>
  onChange: (value: T) => void
  disabled?: boolean
}

function Segmented<T extends string>({ label, value, options, onChange, disabled = false }: SegmentedProps<T>) {
  return (
    <div
      role="radiogroup"
      aria-label={label}
      aria-disabled={disabled}
      className={'inline-flex rounded-2xl border-2 border-stone-200 bg-stone-100 p-1 ' + (disabled ? 'opacity-50' : '')}
    >
      {options.map((o) => (
        <button
          key={o.value}
          type="button"
          role="radio"
          aria-checked={o.value === value}
          disabled={disabled}
          onClick={() => onChange(o.value)}
          className={
            'rounded-xl px-3 py-1.5 text-sm font-bold transition-colors ' +
            (o.value === value
              ? 'bg-white text-brand-700 shadow-sm'
              : 'text-stone-500 hover:text-stone-800')
          }
        >
          {o.label}
        </button>
      ))}
    </div>
  )
}

const VARIANT_OPTIONS = (Object.keys(VARIANT_LABELS) as Variant[]).map((v) => ({
  value: v,
  label: VARIANT_LABELS[v],
}))

export function VariantToggle(props: { value: Variant; onChange: (v: Variant) => void }) {
  return <Segmented label="Language variant" options={VARIANT_OPTIONS} {...props} />
}

const SCRIPT_OPTIONS = [
  { value: 'latin', label: 'Latinica' },
  { value: 'cyrillic', label: 'Ћирилица' },
] as const

export function ScriptToggle(props: { value: Script; onChange: (s: Script) => void; disabled?: boolean }) {
  return <Segmented label="Script" options={SCRIPT_OPTIONS} {...props} />
}
