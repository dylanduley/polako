import { chipClass } from './ui'

interface Props<T extends string> {
  legend: string
  options: readonly T[]
  labels: Record<T, string>
  selected: readonly T[]
  onToggle: (value: T) => void
}

/** A row of toggle chips (multi-select). */
export function ChipFilter<T extends string>({ legend, options, labels, selected, onToggle }: Props<T>) {
  return (
    <fieldset>
      <legend className="mb-2 text-sm font-bold text-stone-600">{legend}</legend>
      <div className="flex flex-wrap gap-2">
        {options.map((o) => {
          const on = selected.includes(o)
          return (
            <button
              key={o}
              type="button"
              aria-pressed={on}
              onClick={() => onToggle(o)}
              className={chipClass(on)}
            >
              {labels[o]}
            </button>
          )
        })}
      </div>
    </fieldset>
  )
}
