import type { NounSpec } from '../engine/declension'

export type Variant = 'hr' | 'bs' | 'sr'

/** Serbian can be shown in either script; Croatian and Bosnian are always Latin. */
export type Script = 'latin' | 'cyrillic'

/** The language's own name for itself. Shown under the English name, never on its own. */
export const VARIANT_LABELS: Record<Variant, string> = {
  hr: 'Hrvatski',
  bs: 'Bosanski',
  sr: 'Srpski',
}

/** The English name: the main label everywhere in the app. */
export const LANGUAGE_NAMES: Record<Variant, string> = {
  hr: 'Croatian',
  bs: 'Bosnian',
  sr: 'Serbian',
}

export const VARIANTS: Variant[] = ['hr', 'bs', 'sr']

/** Short description plus a few everyday words that differ, so a switch is visible straight away. */
export const LANGUAGE_INFO: Record<Variant, { note: string; samples: Array<[word: string, english: string]> }> = {
  hr: { note: 'Latin script · mlijeko', samples: [['kruh', 'bread'], ['mlijeko', 'milk'], ['tko?', 'who?'], ['tjedan', 'week']] },
  bs: { note: 'Latin script · mlijeko', samples: [['hljeb', 'bread'], ['mlijeko', 'milk'], ['ko?', 'who?'], ['sedmica', 'week']] },
  sr: { note: 'Latin or Cyrillic · mleko', samples: [['hleb', 'bread'], ['mleko', 'milk'], ['ko?', 'who?'], ['nedelja', 'week']] },
}

export type Topic =
  | 'family'
  | 'people'
  | 'nationalities'
  | 'places'
  | 'time'
  | 'food'
  | 'nature'
  | 'things'
  | 'sport'

export const TOPIC_LABELS: Record<Topic, string> = {
  family: 'Family',
  people: 'People & jobs',
  nationalities: 'Nationalities',
  places: 'Places',
  time: 'Days & seasons',
  food: 'Food & drink',
  nature: 'Nature & animals',
  things: 'Things',
  sport: 'Sport',
}

export const TOPICS = Object.keys(TOPIC_LABELS) as Topic[]

export interface Entry {
  /** Stable id, independent of variant (used as the SRS key). */
  id: string
  topic: Topic
  gloss: string
  /** Croatian is the base; bs and sr only need to be given where they differ. */
  hr: NounSpec
  bs?: NounSpec
  sr?: NounSpec
}

const m = (lemma: string, extra: Partial<NounSpec> = {}): NounSpec => ({ lemma, gender: 'm', ...extra })
const f = (lemma: string, extra: Partial<NounSpec> = {}): NounSpec => ({ lemma, gender: 'f', ...extra })
const n = (lemma: string, extra: Partial<NounSpec> = {}): NounSpec => ({ lemma, gender: 'n', ...extra })

export const VOCAB: Entry[] = [
  // ---------- family ----------
  // Two-syllable family words like mama keep -a in the vocative: Mama!
  { id: 'mom', topic: 'family', gloss: 'mom', hr: f('mama', { animate: true, overrides: { sg: { voc: 'mama' } } }) },
  { id: 'sister', topic: 'family', gloss: 'sister', hr: f('sestra', { animate: true, genPl: 'sestara' }) },
  { id: 'mother', topic: 'family', gloss: 'mother', hr: f('majka', { animate: true, genPl: 'majki' }) },
  { id: 'aunt', topic: 'family', gloss: 'aunt', hr: f('teta', { animate: true }) },
  { id: 'uncle', topic: 'family', gloss: 'uncle (maternal)', hr: m('ujak', { animate: true }) },
  { id: 'friend', topic: 'family', gloss: 'friend', hr: m('prijatelj', { animate: true }) },

  // ---------- people & jobs ----------
  { id: 'student', topic: 'people', gloss: 'student', hr: m('student', { animate: true, genPl: 'studenata' }) },
  { id: 'pupil', topic: 'people', gloss: 'pupil, schoolboy', hr: m('đak', { animate: true, plInfix: '' }) },
  { id: 'woman', topic: 'people', gloss: 'woman, wife', hr: f('žena', { animate: true }) },
  { id: 'boy', topic: 'people', gloss: 'lad, young man', hr: m('momak', { animate: true, stem: 'momk' }) },
  { id: 'teacher', topic: 'people', gloss: 'teacher (m)', hr: m('učitelj', { animate: true }) },
  { id: 'teacher-f', topic: 'people', gloss: 'teacher (f)', hr: f('učiteljica', { animate: true }) },
  {
    id: 'doctor',
    topic: 'people',
    gloss: 'doctor (m)',
    hr: m('liječnik', { animate: true }),
    bs: m('doktor', { animate: true }),
    sr: m('doktor', { animate: true }),
  },
  { id: 'singer', topic: 'people', gloss: 'singer (m)', hr: m('pjevač', { animate: true }) },
  { id: 'singer-f', topic: 'people', gloss: 'singer (f)', hr: f('pjevačica', { animate: true }) },
  { id: 'pilot', topic: 'people', gloss: 'pilot', hr: m('pilot', { animate: true }) },
  { id: 'actor', topic: 'people', gloss: 'actor', hr: m('glumac', { animate: true, stem: 'glumc' }) },
  { id: 'actress', topic: 'people', gloss: 'actress', hr: f('glumica', { animate: true }) },
  { id: 'driver', topic: 'people', gloss: 'driver', hr: m('vozač', { animate: true }) },
  { id: 'scientist', topic: 'people', gloss: 'scientist', hr: m('znanstvenik', { animate: true }) },

  // ---------- nationalities ----------
  { id: 'croat', topic: 'nationalities', gloss: 'Croat (m)', hr: m('Hrvat', { animate: true, plInfix: '' }) },
  { id: 'croat-f', topic: 'nationalities', gloss: 'Croat (f)', hr: f('Hrvatica', { animate: true }) },
  {
    id: 'american',
    topic: 'nationalities',
    gloss: 'American (m)',
    hr: m('Amerikanac', { animate: true, stem: 'Amerikanc' }),
  },

  // ---------- places ----------
  { id: 'city', topic: 'places', gloss: 'city, town', hr: m('grad') },
  { id: 'village', topic: 'places', gloss: 'village', hr: n('selo') },
  { id: 'country', topic: 'places', gloss: 'state, country', hr: f('država') },
  { id: 'school', topic: 'places', gloss: 'school', hr: f('škola') },
  { id: 'street', topic: 'places', gloss: 'street', hr: f('ulica') },
  { id: 'post-office', topic: 'places', gloss: 'post office', hr: f('pošta') },
  { id: 'police', topic: 'places', gloss: 'police', hr: f('policija') },
  { id: 'bakery', topic: 'places', gloss: 'bakery', hr: f('pekara') },
  { id: 'hotel', topic: 'places', gloss: 'hotel', hr: m('hotel') },
  { id: 'house', topic: 'places', gloss: 'house, home', hr: f('kuća') },
  {
    id: 'theatre',
    topic: 'places',
    gloss: 'theatre',
    hr: n('kazalište'),
    bs: n('pozorište'),
    sr: n('pozorište'),
  },

  // ---------- days & seasons ----------
  { id: 'monday', topic: 'time', gloss: 'Monday', hr: m('ponedjeljak', { stem: 'ponedjeljk' }) },
  { id: 'tuesday', topic: 'time', gloss: 'Tuesday', hr: m('utorak', { stem: 'utork' }) },
  { id: 'wednesday', topic: 'time', gloss: 'Wednesday', hr: f('srijeda'), sr: f('sreda') },
  { id: 'summer', topic: 'time', gloss: 'summer', hr: n('ljeto'), sr: n('leto') },
  { id: 'winter', topic: 'time', gloss: 'winter', hr: f('zima') },
  { id: 'spring', topic: 'time', gloss: 'spring', hr: n('proljeće'), sr: n('proleće') },
  {
    id: 'thousand',
    topic: 'time',
    gloss: 'thousand',
    hr: f('tisuća'),
    bs: f('hiljada'),
    sr: f('hiljada'),
  },

  // ---------- food & drink ----------
  { id: 'bread', topic: 'food', gloss: 'bread', hr: m('kruh'), bs: m('hljeb'), sr: m('hleb') },
  {
    id: 'milk',
    topic: 'food',
    gloss: 'milk',
    hr: n('mlijeko'),
    bs: n('mlijeko'),
    sr: n('mleko'),
  },
  { id: 'coffee', topic: 'food', gloss: 'coffee', hr: f('kava'), bs: f('kahva'), sr: f('kafa') },
  { id: 'tea', topic: 'food', gloss: 'tea', hr: m('čaj') },
  { id: 'beer', topic: 'food', gloss: 'beer', hr: n('pivo') },
  { id: 'wine', topic: 'food', gloss: 'wine', hr: n('vino') },
  { id: 'juice', topic: 'food', gloss: 'juice', hr: m('sok') },
  { id: 'pineapple', topic: 'food', gloss: 'pineapple', hr: m('ananas') },

  // ---------- nature & animals ----------
  // Vocative: grammars give pse; the Croaticum textbook gives psu. Both are accepted.
  { id: 'dog', topic: 'nature', gloss: 'dog', hr: m('pas', { animate: true, stem: 'ps', plInfix: '', alternatives: { sg: { voc: ['psu'] } } }) },
  { id: 'wolf', topic: 'nature', gloss: 'wolf', hr: m('vuk', { animate: true }) },
  { id: 'sea', topic: 'nature', gloss: 'sea', hr: n('more') },
  { id: 'field', topic: 'nature', gloss: 'field', hr: n('polje') },
  {
    id: 'flower',
    topic: 'nature',
    gloss: 'flower',
    // the vowel shortens in the plural: cvijet -> cvjetovi
    hr: m('cvijet', {
      overrides: {
        pl: { nom: 'cvjetovi', gen: 'cvjetova', dat: 'cvjetovima', acc: 'cvjetove', voc: 'cvjetovi', loc: 'cvjetovima', ins: 'cvjetovima' },
      },
    }),
    sr: m('cvet'),
  },
  { id: 'rose', topic: 'nature', gloss: 'rose', hr: f('ruža') },
  { id: 'tulip', topic: 'nature', gloss: 'tulip', hr: m('tulipan') },
  { id: 'orchid', topic: 'nature', gloss: 'orchid', hr: f('orhideja') },
  { id: 'lavender', topic: 'nature', gloss: 'lavender', hr: f('lavanda') },
  { id: 'violet', topic: 'nature', gloss: 'violet', hr: f('ljubičica') },
  { id: 'sunflower', topic: 'nature', gloss: 'sunflower', hr: m('suncokret') },

  // ---------- things ----------
  { id: 'book', topic: 'things', gloss: 'book', hr: f('knjiga') },
  { id: 'pen', topic: 'things', gloss: 'pen', hr: f('olovka', { genPl: 'olovki', alternatives: { pl: { gen: ['olovaka'] } } }) },
  { id: 'receipt', topic: 'things', gloss: 'receipt, bill', hr: m('račun') },
  { id: 'pocket', topic: 'things', gloss: 'pocket', hr: m('džep') },
  { id: 'film', topic: 'things', gloss: 'film', hr: m('film') },
  { id: 'train', topic: 'things', gloss: 'train', hr: m('vlak'), bs: m('voz'), sr: m('voz') },
  { id: 'tram', topic: 'things', gloss: 'tram', hr: m('tramvaj') },

  // ---------- sport ----------
  { id: 'football', topic: 'sport', gloss: 'football', hr: m('nogomet'), bs: m('fudbal'), sr: m('fudbal') },
  { id: 'basketball', topic: 'sport', gloss: 'basketball', hr: f('košarka', { genPl: 'košarki' }) },
  { id: 'volleyball', topic: 'sport', gloss: 'volleyball', hr: f('odbojka', { genPl: 'odbojki' }) },
  { id: 'foot', topic: 'sport', gloss: 'foot, leg', hr: f('noga') },
]

export function resolve(entry: Entry, variant: Variant): NounSpec {
  return entry[variant] ?? entry.hr
}
