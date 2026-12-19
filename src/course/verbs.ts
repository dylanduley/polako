import { v, type Lesson, type Text, type Unit } from './types'

const gdjeCap = v('Gdje', 'Gdje', 'Gde')
const kamo = v('Kamo', 'Kuda', 'Kuda')

/* Present-tense verbs, question words and possessives. */

/** A conjugation table: [ja, ti, on/ona, mi, vi, oni]. */
function conjugation(forms: [string, string, string, string, string, string]): Array<[Text, string]> {
  const [ja, ti, on, mi, vi, oni] = forms
  return [
    [`ja ${ja}`, 'I'],
    [`ti ${ti}`, 'you'],
    [`on / ona ${on}`, 'he / she'],
    [`mi ${mi}`, 'we'],
    [`vi ${vi}`, 'you (plural, polite)'],
    [`oni / one ${oni}`, 'they'],
  ]
}

const govorisLi = v('Govoriš li hrvatski?', 'Govoriš li bosanski?', 'Govoriš li srpski?')
const razumijem = v('Ne razumijem.', 'Ne razumijem.', 'Ne razumem.')
const zivimU = v('Živim u Zagrebu.', 'Živim u Sarajevu.', 'Živim u Beogradu.')

export const VERBS_UNIT: Unit = {
  id: 'verbs',
  number: 0,
  native: 'Glagoli',
  title: 'Verbs: I have, I speak, I write',
  description: 'Imati (to have) and the three present-tense patterns that most verbs follow.',
  color: 'sky',
  lessons: [
    {
      id: 'verbs-imati',
      title: 'I have, I don’t have',
      description: 'imati and nemati',
      steps: [
        {
          kind: 'teach',
          title: 'Imati: to have',
          body: '*Imati* is one of the most used verbs. Its negative is a single word: *nemati* (not to have).',
          table: {
            head: ['Have · don’t have', 'Meaning'],
            rows: [
              ['ja imam · nemam', 'I have · don’t have'],
              ['ti imaš · nemaš', 'you have'],
              ['on / ona ima · nema', 'he / she has'],
              ['mi imamo · nemamo', 'we have'],
              ['vi imate · nemate', 'you have'],
              ['oni / one imaju · nemaju', 'they have'],
            ],
          },
          tip: 'After *imam*, a feminine noun in *-a* changes to *-u*: *Imam sestru* (I have a sister). Masculine things stay the same (*Imam auto*), but masculine people and animals add *-a*: *Imam brata*.',
        },
        { kind: 'fill', before: 'Ja', after: 'brata.', options: ['imam', 'ima', 'imaju'], answer: 0, translation: 'I have a brother.' },
        { kind: 'fill', before: 'Oni', after: 'kuću.', options: ['imamo', 'imaju', 'imate'], answer: 1, translation: 'They have a house.' },
        { kind: 'fill', before: 'Ona', after: 'sestru.', options: ['nema', 'nemam', 'nemaju'], answer: 0, translation: 'She doesn’t have a sister.' },
        {
          kind: 'match',
          pairs: [
            ['imam', 'I have'],
            ['nemaš', 'you don’t have'],
            ['imamo', 'we have'],
            ['nemaju', 'they don’t have'],
          ],
        },
        { kind: 'choice', prompt: 'What does this mean?', target: 'Imaš li brata?', options: ['Do you have a brother?', 'Is he your brother?', 'I have a brother.'], answer: 0, lang: 'en' },
        { kind: 'build', english: 'I have a sister.', answers: ['Imam sestru.', 'Ja imam sestru.'], extra: ['sestra', 'ima'] },
        { kind: 'type', prompt: 'Write “we don’t have” in {lang}.', answers: ['nemamo', 'mi nemamo'] },
      ],
    },
    {
      id: 'verbs-am',
      title: 'I read, I watch',
      description: 'Verbs with -am',
      steps: [
        {
          kind: 'teach',
          title: 'The -am pattern',
          body: 'Most verbs ending in *-ati* drop *-ti* and add these endings. *Imati* follows it too. Here is *čitati* (to read):',
          table: { head: ['Form', 'Who'], rows: conjugation(['čitam', 'čitaš', 'čita', 'čitamo', 'čitate', 'čitaju']) },
          tip: 'Others like it: *gledati* (watch), *slušati* (listen), *znati* (know), *igrati* (play), *pitati* (ask).',
        },
        {
          kind: 'teach',
          title: 'Saying “not”',
          body: 'Put *ne* in front of the verb, as a separate word: *Ne znam.* (I don’t know.) *Ne gledam televiziju.* (I don’t watch TV.)',
          table: {
            rows: [
              ['Ne znam.', 'I don’t know.'],
              ['Čitam knjigu.', 'I’m reading a book.'],
              [v('Slušamo glazbu.', 'Slušamo muziku.', 'Slušamo muziku.'), 'We’re listening to music.'],
            ],
          },
          tip: { hr: '“Music” is *glazba* in Croatian and *muzika* in Bosnian and Serbian.', bs: '“Music” is *muzika* in Bosnian and Serbian, and *glazba* in Croatian.', sr: '“Music” is *muzika* in Serbian and Bosnian, and *glazba* in Croatian.' },
        },
        { kind: 'fill', before: 'Mi', after: 'film.', options: ['gledamo', 'gledaju', 'gledam'], answer: 0, translation: 'We are watching a film.' },
        { kind: 'fill', before: 'Ti', after: 'knjigu.', options: ['čitaš', 'čita', 'čitate'], answer: 0, translation: 'You are reading a book.' },
        { kind: 'fill', before: 'Oni', after: 'tenis.', options: ['igra', 'igramo', 'igraju'], answer: 2, translation: 'They play tennis.' },
        {
          kind: 'match',
          pairs: [
            ['čitam', 'I read'],
            ['gledaš', 'you watch'],
            ['zna', 'he knows'],
            ['slušaju', 'they listen'],
          ],
        },
        { kind: 'build', english: 'I don’t know.', answers: ['Ne znam.', 'Ja ne znam.'], extra: ['zna', 'nisam'] },
        { kind: 'type', prompt: 'Write “we know” in {lang}.', answers: ['znamo', 'mi znamo'] },
      ],
    },
    {
      id: 'verbs-im',
      title: 'I speak, I live',
      description: 'Verbs with -im',
      steps: [
        {
          kind: 'teach',
          title: 'The -im pattern',
          body: 'Most verbs ending in *-iti*, and many in *-jeti*, follow this pattern. Here is *govoriti* (to speak):',
          table: { head: ['Form', 'Who'], rows: conjugation(['govorim', 'govoriš', 'govori', 'govorimo', 'govorite', 'govore']) },
          tip: v(
            'Others like it: *raditi* (work), *učiti* (learn), *živjeti* (live): *živim*, *voljeti* (love): *volim*.',
            'Others like it: *raditi* (work), *učiti* (learn), *živjeti* (live): *živim*, *voljeti* (love): *volim*.',
            'Others like it: *raditi* (work), *učiti* (learn), *živeti* (live): *živim*, *voleti* (love): *volim*.',
          ),
        },
        {
          kind: 'teach',
          title: 'Useful sentences',
          table: {
            rows: [
              [govorisLi, { hr: 'Do you speak Croatian?', bs: 'Do you speak Bosnian?', sr: 'Do you speak Serbian?' }],
              ['Govorim engleski.', 'I speak English.'],
              [v('Učim hrvatski.', 'Učim bosanski.', 'Učim srpski.'), { hr: 'I’m learning Croatian.', bs: 'I’m learning Bosnian.', sr: 'I’m learning Serbian.' }],
              [zivimU, { hr: 'I live in Zagreb.', bs: 'I live in Sarajevo.', sr: 'I live in Belgrade.' }],
              [razumijem, 'I don’t understand.'],
            ],
          },
          tip: 'After *u* (in), a city changes its ending: *Zagreb → u Zagrebu*, *Beograd → u Beogradu*. That is the locative case.',
        },
        { kind: 'fill', before: 'Ja', after: 'engleski.', options: ['govorim', 'govori', 'govore'], answer: 0, translation: 'I speak English.' },
        { kind: 'fill', before: gdjeCap, after: '?', options: ['radiš', 'radim', 'rade'], answer: 0, translation: 'Where do you work?' },
        { kind: 'fill', before: 'Mi', after: 'u Londonu.', options: ['živi', 'živimo', 'žive'], answer: 1, translation: 'We live in London.' },
        {
          kind: 'match',
          pairs: [
            ['govorim', 'I speak'],
            ['radiš', 'you work'],
            ['uči', 'she learns'],
            ['vole', 'they love'],
          ],
        },
        { kind: 'choice', prompt: 'What does this mean?', target: razumijem, options: ['I don’t understand.', 'I don’t know.', 'I don’t speak.'], answer: 0, lang: 'en' },
        { kind: 'build', english: 'I speak English.', answers: ['Govorim engleski.', 'Ja govorim engleski.'], extra: ['govori', 'je'] },
        { kind: 'type', prompt: 'Write “they speak” in {lang}.', answers: ['govore', 'oni govore', 'one govore'] },
      ],
    },
    {
      id: 'verbs-em',
      title: 'I write, I drink, I go',
      description: 'Verbs with -em',
      steps: [
        {
          kind: 'teach',
          title: 'The -em pattern',
          body: 'The third pattern has its own endings. The stem often changes, so learn the *ja* form with each verb. Here is *pisati* (to write):',
          table: { head: ['Form', 'Who'], rows: conjugation(['pišem', 'pišeš', 'piše', 'pišemo', 'pišete', 'pišu']) },
        },
        {
          kind: 'teach',
          title: 'Common -em verbs',
          table: {
            head: ['Verb · I…', 'Meaning'],
            rows: [
              ['piti · pijem', 'to drink'],
              ['jesti · jedem', 'to eat'],
              ['ići · idem', 'to go'],
              ['pisati · pišem', 'to write'],
            ],
          },
          tip: 'The *oni* form ends in *-u*: *pišu, piju, jedu, idu*.',
        },
        { kind: 'fill', before: 'Ja', after: 'kavu.', options: ['pijem', 'pije', 'piju'], answer: 0, translation: 'I’m drinking coffee.' },
        { kind: 'fill', before: kamo, after: '?', options: ['ideš', 'idem', 'idu'], answer: 0, translation: 'Where are you going?' },
        { kind: 'fill', before: 'Oni', after: 'pismo.', options: ['pišemo', 'piše', 'pišu'], answer: 2, translation: 'They are writing a letter.' },
        {
          kind: 'match',
          pairs: [
            ['jedem', 'I eat'],
            ['piješ', 'you drink'],
            ['ide', 'he goes'],
            ['pišemo', 'we write'],
          ],
        },
        { kind: 'build', english: 'We are going home.', answers: ['Idemo kući.', 'Mi idemo kući.'], extra: ['ide', 'kuća'] },
        { kind: 'type', prompt: 'Write “I eat” in {lang}.', answers: ['jedem', 'ja jedem'] },
      ],
    },
  ],
}

// ───────────── question words (added to the questions unit) ─────────────

const tko = v('tko', 'ko', 'ko')
const sto = v('što', 'šta', 'šta')
const gdje = v('gdje', 'gdje', 'gde')

export const QUESTION_WORDS_LESSON: Lesson = {
  id: 'questions-words',
  title: 'Who, what, where?',
  description: 'Question words and “what’s your name?”',
  steps: [
    {
      kind: 'teach',
      title: 'Question words',
      table: {
        rows: [
          [tko, 'who'],
          [sto, 'what'],
          [gdje, 'where'],
          ['kada', 'when'],
          ['kako', 'how'],
          ['zašto', 'why'],
          ['koliko', 'how much, how many'],
          ['odakle', 'where from'],
        ],
      },
      tip: 'Croatian says *tko* and *što*; Bosnian and Serbian say *ko* and *šta*.',
    },
    {
      kind: 'teach',
      title: 'Questions you will hear',
      table: {
        rows: [
          ['Kako se zoveš?', 'What’s your name? (lit. how do you call yourself)'],
          ['Zovem se Ana.', 'My name is Ana.'],
          [v('Tko je to?', 'Ko je to?', 'Ko je to?'), 'Who is that?'],
          [v('Što je ovo?', 'Šta je ovo?', 'Šta je ovo?'), 'What is this?'],
          [v('Gdje si?', 'Gdje si?', 'Gde si?'), 'Where are you?'],
          ['Zašto?', 'Why?'],
        ],
      },
      tip: 'Polite form: *Kako se zovete?*',
    },
    {
      kind: 'match',
      pairs: [
        [tko, 'who'],
        [sto, 'what'],
        [gdje, 'where'],
        ['kada', 'when'],
        ['zašto', 'why'],
      ],
    },
    { kind: 'choice', prompt: 'What does this mean?', target: 'Kako se zoveš?', options: ['What’s your name?', 'How are you?', 'Where are you from?'], answer: 0, lang: 'en' },
    { kind: 'choice', prompt: 'How do you say “how much”?', options: ['koliko', 'kako', 'kada'], answer: 0, lang: 'target' },
    { kind: 'fill', before: '', after: 'je to?', options: [tko, 'kada', 'zašto'], answer: 0, translation: 'Who is that?' },
    { kind: 'build', english: 'My name is Marko.', answers: ['Zovem se Marko.'], extra: ['zoveš', 'je'] },
    { kind: 'type', prompt: 'Write “how” in {lang}.', answers: ['kako'] },
  ],
}

// ───────────── possessives (added to the family unit) ─────────────

export const POSSESSIVES_LESSON: Lesson = {
  id: 'family-possessives',
  title: 'My, your, our',
  description: 'All the possessives',
  steps: [
    {
      kind: 'teach',
      title: 'Whose is it?',
      body: 'Every possessive agrees with the thing owned, like *moj / moja*. Neuter takes *-e* or *-o*.',
      table: {
        head: ['m · f · n', 'Meaning'],
        rows: [
          ['moj · moja · moje', 'my'],
          ['tvoj · tvoja · tvoje', 'your (one person, informal)'],
          ['njegov · njegova · njegovo', 'his'],
          [v('njezin · njezina · njezino', 'njen · njena · njeno', 'njen · njena · njeno'), 'her'],
          ['naš · naša · naše', 'our'],
          ['vaš · vaša · vaše', 'your (plural, polite)'],
          ['njihov · njihova · njihovo', 'their'],
        ],
      },
      tip: v(
        'Croatian also uses *njen, njena, njeno* for “her”, especially in speech.',
        'Croatian uses *njezin, njezina, njezino* for “her”.',
        'Croatian uses *njezin, njezina, njezino* for “her”.',
      ),
    },
    { kind: 'fill', before: 'Ovo je', after: 'brat.', options: ['tvoj', 'tvoja', 'tvoje'], answer: 0, translation: 'This is your brother.' },
    { kind: 'fill', before: 'Ovo je', after: 'kuća.', options: ['naš', 'naša', 'naše'], answer: 1, translation: 'This is our house.' },
    { kind: 'fill', before: 'Ovo je', after: 'selo.', options: ['moj', 'moja', 'moje'], answer: 2, translation: 'This is my village.' },
    {
      kind: 'match',
      pairs: [
        ['njegov', 'his'],
        [v('njezin', 'njen', 'njen'), 'her'],
        ['naš', 'our'],
        ['njihov', 'their'],
      ],
    },
    { kind: 'build', english: 'This is their sister.', answers: ['Ovo je njihova sestra.'], extra: ['njihov', 'su'] },
    { kind: 'type', prompt: 'Write “your sister” (to a friend) in {lang}.', answers: ['tvoja sestra'] },
  ],
}

