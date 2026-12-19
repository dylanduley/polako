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
              className={
                'rounded-full border-2 px-3 py-1 text-sm font-bold transition-colors ' +
                (on
                  ? 'border-brand-400 bg-brand-50 text-brand-700'
                  : 'border-stone-200 text-stone-500 hover:bg-stone-50')
              }
            >
              {labels[o]}
            </button>
          )
        })}
      </div>
    </fieldset>
  )
}
