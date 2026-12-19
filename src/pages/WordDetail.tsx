import { LANGUAGE_NAMES, TOPIC_LABELS, VOCAB, resolve, type Variant } from '../data/vocab'
import { CaseTable } from '../components/CaseTable'
import { Badge, Card, Icon, GENDER_LABELS, PAGE, SectionTitle, btnPrimary, linkClass } from '../components/ui'
import { Link } from '../router'
import { useApp } from '../state'

const VARIANTS: Variant[] = ['hr', 'bs', 'sr']

export function WordDetail({ id }: { id: string }) {
  const { variant, script, show } = useApp()
  const entry = VOCAB.find((e) => e.id === id)

  if (!entry) {
    return (
      <Card className="text-center">
        <p className="text-lg font-semibold">Word not found</p>
        <p className="mt-2"><Link to="/words" className={linkClass}>Back to all words</Link></p>
      </Card>
    )
  }

  const noun = resolve(entry, variant)
  const forms = VARIANTS.map((v) => ({ v, lemma: resolve(entry, v).lemma }))
  const differ = new Set(forms.map((f) => f.lemma)).size > 1

  return (
    <div className={PAGE}>
      <Link to="/words" className="inline-flex items-center gap-1.5 font-bold text-stone-500 hover:text-stone-700">
        <Icon name="back" size={18} /> All words
      </Link>

      <div>
        <div className="mb-2 flex flex-wrap gap-2">
          <Badge tone="brand">{TOPIC_LABELS[entry.topic]}</Badge>
          <Badge>{GENDER_LABELS[noun.gender]}</Badge>
          {noun.animate && <Badge>Animate</Badge>}
        </div>
        <h1 className="text-3xl font-bold tracking-tight">{show(noun.lemma)}</h1>
        <p className="text-stone-600">{entry.gloss}</p>
      </div>

      {differ && (
        <section aria-labelledby="variants-heading">
          <SectionTitle><span id="variants-heading">In Croatian, Bosnian and Serbian</span></SectionTitle>
          <ul className="grid grid-cols-3 gap-3 sm:gap-4">
            {forms.map(({ v, lemma }) => (
              <li
                key={v}
                className={
                  'rounded-2xl border-2 p-4 ' +
                  (v === variant
                    ? 'border-brand-400 bg-brand-50'
                    : 'border-stone-200 bg-white')
                }
              >
                <p className="text-xs font-bold text-stone-500">{LANGUAGE_NAMES[v]}</p>
                <p className="font-semibold">{show(lemma)}</p>
              </li>
            ))}
          </ul>
        </section>
      )}

      <section aria-labelledby="forms-heading">
        <SectionTitle><span id="forms-heading">All forms ({LANGUAGE_NAMES[variant]})</span></SectionTitle>
        <Card>
          <CaseTable noun={noun} script={script} />
        </Card>
      </section>

      <Link to={`/practice?word=${entry.id}`} className={btnPrimary}>Practise this word</Link>
    </div>
  )
}
