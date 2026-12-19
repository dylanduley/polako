import { v, type Gloss, type Lesson, type Step, type Text } from './types'

/*
 * Vocabulary lessons. Each is a word list; the exercises (matching, choice in
 * both directions, typing) are generated from it, so adding a word is one line.
 */

type Word = [Text, string]

/** The first part of "spavati · spavam" (for typing answers), per variant. */
function firstPart(text: Text): Text {
  const cut = (s: string) => s.split(' · ')[0]
  return typeof text === 'string' ? cut(text) : { hr: cut(text.hr), bs: text.bs && cut(text.bs), sr: text.sr && cut(text.sr) }
}

function chunk<T>(items: T[], size: number): T[][] {
  const out: T[][] = []
  for (let i = 0; i < items.length; i += size) out.push(items.slice(i, i + size))
  // Fold a too-small last chunk into the previous one.
  if (out.length > 1 && out[out.length - 1].length < 4) out[out.length - 2].push(...out.pop()!)
  return out
}

function rotate<T>(items: T[], by: number): T[] {
  const k = by % items.length
  return [...items.slice(k), ...items.slice(0, k)]
}

export function wordLesson(id: string, title: string, description: string, words: Word[], tip?: Gloss, head?: [string, string]): Lesson {
  const steps: Step[] = []
  const parts = chunk(words, 7)
  parts.forEach((part, p) => {
    steps.push({
      kind: 'teach',
      title: parts.length > 1 ? `${title} (${p + 1}/${parts.length})` : title,
      table: { head, rows: part },
      tip: p === 0 ? tip : undefined,
    })
    // Matching: groups of 4 (a group of fewer than 3 joins the previous one).
    const groups: Word[][] = []
    for (let i = 0; i < part.length; i += 4) groups.push(part.slice(i, i + 4))
    if (groups.length > 1 && groups[groups.length - 1].length < 3) groups[groups.length - 2].push(...groups.pop()!)
    for (const g of groups) steps.push({ kind: 'match', pairs: g.map(([t, en]) => [t, en]) })

    // Language → English, English → language, and one typed answer.
    const pickThree = (i: number) => [i, (i + 1) % part.length, (i + 2) % part.length]
    const a = pickThree(0)
    const ra = rotate(a, p % 3)
    steps.push({ kind: 'choice', prompt: 'What does this mean?', target: part[0][0], options: ra.map((i) => part[i][1]), answer: ra.indexOf(0), lang: 'en' })
    const b = pickThree(2)
    const rb = rotate(b, (p + 1) % 3)
    steps.push({ kind: 'choice', prompt: `How do you say “${part[2][1]}”?`, options: rb.map((i) => part[i][0]), answer: rb.indexOf(2), lang: 'target' })
    steps.push({ kind: 'type', prompt: `Write “${part[1][1]}” in {lang}.`, answers: [firstPart(part[1][0])] })
  })
  return { id, title, description, steps }
}

// ───────────── word lists ─────────────

export const ADJECTIVES = wordLesson('words-adjectives', 'Describing words', 'Big, small, good, bad, tired, hungry…', [
  ['dobar', 'good'],
  ['loš', 'bad'],
  ['velik', 'big'],
  ['mali', 'small'],
  ['nov', 'new'],
  ['star', 'old'],
  ['mlad', 'young'],
  [v('lijep', 'lijep', 'lep'), 'beautiful'],
  ['ružan', 'ugly'],
  ['skup', 'expensive'],
  ['jeftin', 'cheap'],
  ['topao', 'warm'],
  ['hladan', 'cold'],
  ['brz', 'fast'],
  ['spor', 'slow'],
  [v('lagan', 'lak', 'lak'), 'easy, light'],
  ['težak', 'difficult, heavy'],
  ['visok', 'tall, high'],
  ['nizak', 'short, low'],
  [v('sretan', 'sretan', 'srećan'), 'happy'],
  ['tužan', 'sad'],
  ['umoran', 'tired'],
  ['gladan', 'hungry'],
  ['žedan', 'thirsty'],
], 'These are the masculine forms. Remember the endings: *umoran* (m), *umorna* (f), *umorno* (n). A woman says *Umorna sam* (I am tired).')

export const BODY = wordLesson('words-body', 'The body', 'Head, eyes, hands…', [
  ['glava', 'head'],
  ['oko', 'eye'],
  [v('uho', 'uho', 'uvo'), 'ear'],
  ['nos', 'nose'],
  ['usta', 'mouth'],
  ['kosa', 'hair'],
  ['zub', 'tooth'],
  ['ruka', 'hand, arm'],
  ['noga', 'leg, foot'],
  ['prst', 'finger'],
  ['leđa', 'back'],
  [v('trbuh', 'stomak', 'stomak'), 'stomach, belly'],
  ['srce', 'heart'],
], 'Some plurals are irregular: *oko → oči* (eyes), *uho → uši* (ears). *Usta* and *leđa* are always plural.')

export const CLOTHES = wordLesson('words-clothes', 'Clothes', 'What to wear', [
  ['majica', 'T-shirt'],
  ['košulja', 'shirt'],
  [v('hlače', 'hlače', 'pantalone'), 'trousers'],
  ['haljina', 'dress'],
  ['suknja', 'skirt'],
  ['džemper', 'jumper, sweater'],
  ['jakna', 'jacket'],
  ['kaput', 'coat'],
  ['cipele', 'shoes'],
  ['čarape', 'socks'],
  ['kapa', 'hat, cap'],
  ['šal', 'scarf'],
])

export const ANIMALS = wordLesson('words-animals', 'Animals', 'Pets and farm animals', [
  ['pas', 'dog'],
  ['mačka', 'cat'],
  ['konj', 'horse'],
  ['krava', 'cow'],
  ['svinja', 'pig'],
  ['ovca', 'sheep'],
  ['kokoš', 'hen'],
  ['ptica', 'bird'],
  ['riba', 'fish'],
  ['miš', 'mouse'],
  ['zec', 'rabbit'],
  [v('medvjed', 'medvjed', 'medved'), 'bear'],
])

export const COMMON_VERBS = wordLesson(
  'words-verbs',
  'Everyday verbs',
  'Sleep, cook, travel, wait…',
  [
    ['spavati · spavam', 'to sleep'],
    [v('kuhati · kuham', 'kuhati · kuham', 'kuvati · kuvam'), 'to cook'],
    ['putovati · putujem', 'to travel'],
    ['plivati · plivam', 'to swim'],
    ['trčati · trčim', 'to run'],
    [v('pjevati · pjevam', 'pjevati · pjevam', 'pevati · pevam'), 'to sing'],
    ['plesati · plešem', 'to dance'],
    ['čekati · čekam', 'to wait'],
    ['kupovati · kupujem', 'to buy'],
    ['plaćati · plaćam', 'to pay'],
    ['otvoriti · otvorim', 'to open'],
    ['zatvoriti · zatvorim', 'to close'],
    [v('sjediti · sjedim', 'sjediti · sjedim', 'sedeti · sedim'), 'to sit'],
    ['misliti · mislim', 'to think'],
    [v('htjeti · hoću', 'htjeti · hoću', 'hteti · hoću'), 'to want'],
    ['moći · mogu', 'to be able to, can'],
    [v('razumjeti · razumijem', 'razumjeti · razumijem', 'razumeti · razumem'), 'to understand'],
  ],
  'Each verb is shown with its *ja* form, so you know which pattern it follows. Some are irregular: *hoću* (I want), *mogu* (I can).',
  ['Verb · I…', 'Meaning'],
)

export const TIME_WORDS = wordLesson('words-time', 'When and how often', 'Always, often, in the morning…', [
  ['sada', 'now'],
  [v('uvijek', 'uvijek', 'uvek'), 'always'],
  ['često', 'often'],
  ['ponekad', 'sometimes'],
  ['nikad', 'never'],
  ['rano', 'early'],
  ['kasno', 'late'],
  [v('ujutro', 'ujutro', 'ujutru'), 'in the morning'],
  ['popodne', 'in the afternoon'],
  [v('navečer', 'navečer', 'uveče'), 'in the evening'],
  ['noću', 'at night'],
  ['dan', 'day'],
  [v('tjedan', 'sedmica', 'nedelja'), 'week'],
  [v('mjesec', 'mjesec', 'mesec'), 'month'],
  ['godina', 'year'],
], {
  hr: '“Week” is *tjedan* in Croatian. Bosnian and Serbian say *sedmica*; Serbian also says *nedelja*, which also means Sunday.',
  bs: '“Week” is *sedmica* in Bosnian (Croatian: *tjedan*).',
  sr: '“Week” is *nedelja* or *sedmica* in Serbian. *Nedelja* also means Sunday, so context matters. (Croatian: *tjedan*.)',
})

export const PLACES = wordLesson('words-places', 'Places in town', 'Bank, pharmacy, market…', [
  ['banka', 'bank'],
  [v('trgovina', 'prodavnica', 'prodavnica'), 'shop'],
  [v('ljekarna', 'apoteka', 'apoteka'), 'pharmacy'],
  ['bolnica', 'hospital'],
  [v('tržnica', 'pijaca', 'pijaca'), 'market'],
  ['trg', 'square'],
  ['park', 'park'],
  ['muzej', 'museum'],
  [v('kino', 'kino', 'bioskop'), 'cinema'],
  ['restoran', 'restaurant'],
  ['crkva', 'church'],
  ['džamija', 'mosque'],
  [v('zračna luka', 'aerodrom', 'aerodrom'), 'airport'],
  ['stanica', 'station, stop'],
])

export const FOOD_MORE = wordLesson('words-food', 'More food', 'Fruit, vegetables, salt and sugar', [
  ['voće', 'fruit'],
  ['povrće', 'vegetables'],
  ['jabuka', 'apple'],
  [v('krumpir', 'krompir', 'krompir'), 'potato'],
  [v('rajčica', 'paradajz', 'paradajz'), 'tomato'],
  ['luk', 'onion'],
  [v('mrkva', 'mrkva', 'šargarepa'), 'carrot'],
  [v('riža', 'riža', 'pirinač'), 'rice'],
  [v('sol', 'so', 'so'), 'salt'],
  [v('papar', 'biber', 'biber'), 'pepper'],
  ['šećer', 'sugar'],
  ['kolač', 'cake'],
  ['sladoled', 'ice cream'],
  ['čokolada', 'chocolate'],
])

export const WORD_LESSONS = [ADJECTIVES, BODY, CLOTHES, ANIMALS, COMMON_VERBS, TIME_WORDS, PLACES, FOOD_MORE]
