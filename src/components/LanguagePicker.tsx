import { LANGUAGE_INFO, LANGUAGE_NAMES, VARIANTS, VARIANT_LABELS } from '../data/vocab'
import { useApp } from '../state'
import { Icon } from './ui'

/**
 * The one place to choose Croatian, Bosnian or Serbian (Home and Settings both use it).
 * The selected card is clearly marked, and the example words below change with the choice,
 * so a switch is visible straight away.
 */
export function LanguagePicker({ heading = 'I’m learning' }: { heading?: string }) {
  const { variant, setVariant, show } = useApp()
  const info = LANGUAGE_INFO[variant]

  return (
    <div>
      <p id="language-picker-heading" className="text-sm font-extrabold text-stone-700">
        {heading}
      </p>
      <div role="radiogroup" aria-labelledby="language-picker-heading" className="mt-2 grid gap-2 sm:grid-cols-3 sm:gap-3">
        {VARIANTS.map((v) => {
          const active = v === variant
          return (
            <button
              key={v}
              type="button"
              role="radio"
              aria-checked={active}
              onClick={() => setVariant(v)}
              className={
                'relative flex items-center gap-3 rounded-2xl border-2 border-b-4 px-3 py-2.5 text-left transition sm:block ' +
                (active
                  ? 'border-brand-500 bg-brand-50 ring-2 ring-brand-200'
                  : 'border-stone-200 bg-white hover:border-stone-300 hover:bg-stone-50')
              }
            >
              <span
                aria-hidden
                className={
                  'grid h-5 w-5 shrink-0 place-items-center rounded-full border-2 sm:absolute sm:right-2.5 sm:top-2.5 ' +
                  (active ? 'border-brand-600 bg-brand-600 text-white' : 'border-stone-300 bg-white')
                }
              >
                {active && <Icon name="check" size={12} />}
              </span>
              <span className="min-w-0 flex-1">
                <span className={'block font-black sm:pr-6 ' + (active ? 'text-brand-700' : 'text-stone-800')}>{LANGUAGE_NAMES[v]}</span>
                <span className="block text-xs font-bold text-stone-500">{VARIANT_LABELS[v]}</span>
              </span>
              <span className="shrink-0 text-xs text-stone-400 max-[359px]:hidden sm:mt-1 sm:block">{LANGUAGE_INFO[v].note}</span>
            </button>
          )
        })}
      </div>

      <div className="mt-3 rounded-2xl border-2 border-brand-100 bg-white p-3" aria-live="polite">
        <p className="text-xs font-extrabold uppercase tracking-widest text-brand-600">In {LANGUAGE_NAMES[variant]}</p>
        <p className="mt-1 flex flex-wrap gap-x-4 gap-y-1">
          {info.samples.map(([word, english]) => (
            <span key={english} className="whitespace-nowrap">
              <span className="font-black text-stone-900">{show(word)}</span>{' '}
              <span className="text-sm text-stone-500">{english}</span>
            </span>
          ))}
        </p>
      </div>
    </div>
  )
}
