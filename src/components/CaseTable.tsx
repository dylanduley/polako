import {
  CASE_HINTS,
  CASE_LABELS,
  allForms,
  practicableCases,
  type Case,
  type NounSpec,
  type Num,
} from '../engine/declension'
import { toCyrillic } from '../engine/transliterate'
import type { Script } from './VariantToggle'

interface Props {
  noun: NounSpec
  script: Script
  highlight?: { num: Num; case: Case }
}

export function CaseTable({ noun, script, highlight }: Props) {
  const show = (s: string) => (script === 'cyrillic' ? toCyrillic(s) : s)

  return (
    <table className="w-full border-collapse text-left text-sm">
      <thead>
        <tr className="border-b border-stone-200 text-stone-500">
          <th className="py-2 pr-3 font-medium">Case</th>
          <th className="py-2 pr-3 font-medium">Singular</th>
          <th className="py-2 font-medium">Plural</th>
        </tr>
      </thead>
      <tbody>
        {practicableCases(noun).map((c) => (
          <tr key={c} className="border-b border-stone-100">
            <th scope="row" className="py-2 pr-3 font-normal">
              <span className="font-medium">{CASE_LABELS[c]}</span>
              <span className="block text-xs text-stone-500">{CASE_HINTS[c]}</span>
            </th>
            {(['sg', 'pl'] as const).map((num) => {
              const active = highlight?.num === num && highlight.case === c
              return (
                <td
                  key={num}
                  className={
                    'py-2 pr-3 text-base ' +
                    (active
                      ? 'rounded-lg bg-brand-50 font-semibold text-brand-700'
                      : '')
                  }
                >
                  {allForms(noun, num, c).map(show).join(' / ')}
                </td>
              )
            })}
          </tr>
        ))}
      </tbody>
    </table>
  )
}
