import { gloss, type TeachStep } from '../course/types'
import { useApp } from '../state'
import { Icon, Rich } from './ui'

/** An explanation card, used in lessons and in the unit guidebook. */
export function TeachCard({ step, compact = false }: { step: TeachStep; compact?: boolean }) {
  const { say, variant } = useApp()
  return (
    <div className={compact ? 'space-y-4' : 'space-y-5'}>
      <h2 className={(compact ? 'text-xl' : 'text-2xl sm:text-3xl') + ' font-black tracking-tight text-stone-900'}>{step.title}</h2>

      {step.body && (
        <p className="text-lg leading-relaxed text-stone-600">
          <Rich text={gloss(step.body, variant)} />
        </p>
      )}

      {step.table && (
        <div className="overflow-hidden rounded-2xl border-2 border-stone-200 bg-white">
          <table className="w-full text-left">
            {step.table.head && (
              <thead className="bg-stone-50 text-xs font-extrabold uppercase tracking-wider text-stone-400">
                <tr>
                  <th className="px-4 py-2.5">{step.table.head[0]}</th>
                  <th className="px-4 py-2.5">{step.table.head[1]}</th>
                </tr>
              </thead>
            )}
            <tbody className="divide-y-2 divide-stone-100">
              {step.table.rows.map(([target, meaning], i) => (
                <tr key={i}>
                  <td className="px-4 py-2.5 align-middle">
                    <span className="text-lg font-extrabold text-stone-900">{say(target)}</span>
                  </td>
                  <td className="px-4 py-2.5 align-middle text-stone-600">{gloss(meaning, variant)}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      )}

      {step.tip && (
        <div className="flex gap-3 rounded-2xl border-2 border-linden-200 bg-linden-50 p-4 text-linden-950">
          <Icon name="bulb" className="mt-0.5 shrink-0 text-linden-500" />
          <p className="leading-relaxed">
            <Rich text={gloss(step.tip, variant)} />
          </p>
        </div>
      )}
    </div>
  )
}
