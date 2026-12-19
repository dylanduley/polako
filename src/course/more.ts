import { v, type Lesson, type Unit } from './types'

/* Lessons and units built from the learner's course notes, plus closely related material. */

const lijep = v('lijep', 'lijep', 'lep')
const lijepa = v('lijepa', 'lijepa', 'lepa')
const lijepo = v('lijepo', 'lijepo', 'lepo')
const gdje = (rest: string) => v(`Gdje ${rest}`, `Gdje ${rest}`, `Gde ${rest}`)

// ───────────── greetings ─────────────

export const TAXI_LESSON: Lesson = {
  id: 'greetings-3',
  title: 'In a taxi',
  description: 'A first conversation',
  steps: [
    {
      kind: 'teach',
      title: 'Pablo takes a taxi',
      body: 'Pablo has just arrived and gets into a taxi. Read the conversation, then practise the phrases.',
      table: {
        rows: [
          [v('Dobra večer!', 'Dobra večer!', 'Dobro veče!'), 'Pablo: Good evening!'],
          [gdje('je hotel Dubrovnik, molim vas?'), 'Pablo: Where is the Hotel Dubrovnik, please?'],
          ['Blizu je. Uđite!', 'Driver: It’s close. Get in!'],
          ['Jeste li stranac?', 'Driver: Are you a foreigner?'],
          ['Da, ja sam Čileanac. Ovo mi je prvi put.', 'Pablo: Yes, I’m Chilean. It’s my first time.'],
          [v('Ugodan boravak! Laku noć!', 'Ugodan boravak! Laku noć!', 'Prijatan boravak! Laku noć!'), 'Driver: Enjoy your stay! Good night!'],
        ],
      },
      tip: '*Uđite* (get in, come in) is polite because the driver says *vi* to a stranger. To a friend: *Uđi!*',
    },
    {
      kind: 'teach',
      title: 'Useful phrases',
      table: {
        rows: [
          [v('Ugodan boravak u Hrvatskoj!', 'Ugodan boravak u Bosni i Hercegovini!', 'Prijatan boravak u Srbiji!'), { hr: 'Have a pleasant stay in Croatia!', bs: 'Have a pleasant stay in Bosnia and Herzegovina!', sr: 'Have a pleasant stay in Serbia!' }],
          ['Laku noć!', 'Good night!'],
          [v('Lijepo spavaj!', 'Lijepo spavaj!', 'Lepo spavaj!'), 'Sleep well! (to a friend)'],
          ['Ovo mi je prvi put.', 'It’s my first time.'],
          ['Molim vas…', 'Please… (polite)'],
        ],
      },
    },
    {
      kind: 'choice',
      prompt: 'What does this mean?',
      target: 'Blizu je.',
      options: ['It’s close.', 'It’s late.', 'Get in!'],
      answer: 0,
      lang: 'en',
    },
    {
      kind: 'choice',
      prompt: 'What does this mean?',
      target: 'Jeste li stranac?',
      options: ['Are you tired?', 'Are you a foreigner?', 'Are you a student?'],
      answer: 1,
      lang: 'en',
    },
    {
      kind: 'match',
      pairs: [
        ['Uđite!', 'Get in!'],
        ['Laku noć!', 'Good night!'],
        ['Ovo mi je prvi put.', 'It’s my first time.'],
        [v('Lijepo spavaj!', 'Lijepo spavaj!', 'Lepo spavaj!'), 'Sleep well!'],
      ],
    },
    {
      kind: 'choice',
      prompt: 'The driver wishes you a pleasant stay. What does he say?',
      options: [v('Ugodan boravak!', 'Ugodan boravak!', 'Prijatan boravak!'), 'Dobro jutro!', 'Blizu je.'],
      answer: 0,
      lang: 'target',
    },
    { kind: 'build', english: 'Where is the hotel?', answers: [gdje('je hotel?')], extra: ['sam', 'blizu'] },
    { kind: 'build', english: 'Yes, I am Chilean.', answers: ['Da, ja sam Čileanac.', 'Da, Čileanac sam.'], extra: ['si', 'je'] },
  ],
}

// ───────────── family ─────────────

export const FAMILY_MORE_STEPS: Lesson['steps'] = [
  {
    kind: 'teach',
    title: 'More family and friends',
    table: {
      rows: [
        ['ujak', 'uncle (your mother’s brother)'],
        ['teta', 'aunt'],
        ['prijatelj', 'friend (a man)'],
        ['prijateljica', 'friend (a woman)'],
      ],
    },
    tip: 'There are different words for uncles: *ujak* is your mother’s brother; your father’s brother is *stric*.',
  },
  {
    kind: 'choice',
    prompt: 'Your mother’s brother is your…',
    options: ['ujak', 'brat', 'tata'],
    answer: 0,
    lang: 'target',
  },
  { kind: 'choice', prompt: 'Ana is my friend. She is my…', options: ['prijatelj', 'prijateljica'], answer: 1, lang: 'target' },
]

export const ADJECTIVES_LESSON: Lesson = {
  id: 'family-3',
  title: 'Lijep, lijepa, lijepo',
  description: 'Describing things: adjectives agree',
  steps: [
    {
      kind: 'teach',
      title: 'Adjectives match the noun',
      body: 'Like *moj / moja*, adjectives change with the noun’s gender: no ending for masculine, *-a* for feminine, *-o* for neuter.',
      table: {
        head: ['Adjective + noun', 'Meaning'],
        rows: [
          [v('lijep grad', 'lijep grad', 'lep grad'), 'a beautiful city (m)'],
          [v('lijepa kuća', 'lijepa kuća', 'lepa kuća'), 'a beautiful house (f)'],
          [v('lijepo more', 'lijepo more', 'lepo more'), 'a beautiful sea (n)'],
          ['nov grad · nova kuća · novo selo', 'a new city · house · village'],
        ],
      },
      tip: 'Remember the gender hints: most masculine nouns end in a consonant, feminine in *-a*, neuter in *-o* or *-e*.',
    },
    { kind: 'fill', before: '', after: 'kuća', options: [lijep, lijepa, lijepo], answer: 1, translation: 'a beautiful house' },
    { kind: 'fill', before: '', after: 'grad', options: [lijep, lijepa, lijepo], answer: 0, translation: 'a beautiful city' },
    { kind: 'fill', before: '', after: 'more', options: [lijep, lijepa, lijepo], answer: 2, translation: 'a beautiful sea' },
    { kind: 'fill', before: 'Ovo je', after: 'selo.', options: ['nov', 'nova', 'novo'], answer: 2, translation: 'This is a new village.' },
    {
      kind: 'build',
      english: 'This is a beautiful house.',
      answers: [v('Ovo je lijepa kuća.', 'Ovo je lijepa kuća.', 'Ovo je lepa kuća.')],
      extra: [lijep, lijepo],
    },
    {
      kind: 'type',
      prompt: 'Write “a beautiful city” in {lang}.',
      answers: [v('lijep grad', 'lijep grad', 'lep grad')],
    },
  ],
}

// ───────────── jobs ─────────────

const cvjecarnica = v('cvjećarnica', 'cvjećarnica', 'cvećara')
const mesnica = v('mesnica', 'mesnica', 'mesara')

export const JOBS_MORE_LESSON: Lesson = {
  id: 'jobs-more',
  title: 'More jobs',
  description: 'From postman to programmer',
  steps: [
    {
      kind: 'teach',
      title: 'Jobs, masculine and feminine',
      table: {
        head: ['Masculine / feminine', 'Meaning'],
        rows: [
          ['poštar / poštarica', 'postman / postwoman'],
          ['policajac / policajka', 'police officer'],
          ['programer / programerka', 'programmer'],
          ['frizer / frizerka', 'hairdresser'],
          ['pilot / pilotkinja', 'pilot'],
          [v('prodavač / prodavačica', 'prodavač / prodavačica', 'prodavac / prodavačica'), 'shop assistant'],
          ['vozač / vozačica', 'driver'],
          ['plesač / plesačica', 'dancer'],
          ['političar / političarka', 'politician'],
          [v('znanstvenik / znanstvenica', 'naučnik / naučnica', 'naučnik / naučnica'), 'scientist'],
        ],
      },
    },
    {
      kind: 'teach',
      title: 'Jobs usually said in one form',
      body: 'Some job titles are mostly used in the masculine form.',
      table: {
        rows: [
          ['automehaničar', 'car mechanic'],
          ['vatrogasac', 'firefighter'],
          ['mesar', 'butcher'],
          ['pekar', 'baker'],
          ['vinar', 'winemaker'],
          [v('cvjećar / cvjećarka', 'cvjećar / cvjećarka', 'cvećar / cvećarka'), 'florist'],
        ],
      },
      tip: '*Informatičar / informatičarka* (IT specialist) is another common word for someone who works with computers.',
    },
    {
      kind: 'match',
      pairs: [
        ['frizerka', 'hairdresser (f)'],
        ['poštar', 'postman'],
        ['vatrogasac', 'firefighter'],
        ['pekar', 'baker'],
      ],
    },
    { kind: 'choice', prompt: 'Which is the feminine of *pilot*?', options: ['pilotka', 'pilotkinja', 'pilotica'], answer: 1, lang: 'target' },
    { kind: 'choice', prompt: 'Which is the feminine of *policajac*?', options: ['policajka', 'policajica', 'policajkinja'], answer: 0, lang: 'target' },
    {
      kind: 'match',
      pairs: [
        ['plesač', 'dancer'],
        ['programer', 'programmer'],
        ['vozač', 'driver'],
        ['mesar', 'butcher'],
      ],
    },
    { kind: 'build', english: 'She is a programmer.', answers: ['Ona je programerka.', 'Programerka je.'], extra: ['programer', 'sam'] },
    { kind: 'type', prompt: 'Write “hairdresser” (a man) in {lang}.', answers: ['frizer'] },
  ],
}

export const JOBS_PLACES_LESSON: Lesson = {
  id: 'jobs-places',
  title: 'Where do they work?',
  description: 'Shops and workplaces',
  steps: [
    {
      kind: 'teach',
      title: 'Places in town',
      table: {
        head: ['Place', 'Meaning'],
        rows: [
          ['pošta', 'post office'],
          ['policija', 'police (station)'],
          ['frizerski salon', 'hair salon'],
          [mesnica, 'butcher’s shop'],
          ['pekara', 'bakery'],
          ['vinarija', 'winery'],
          [cvjecarnica, 'flower shop'],
        ],
      },
      tip: v(
        '*Hrvatska pošta* is the Croatian postal service. Croatian also says *pekarnica* for a bakery.',
        '*Pošta* is both the post office and the post itself.',
        '*Pošta* is both the post office and the post itself.',
      ),
    },
    {
      kind: 'teach',
      title: '“Works in…”',
      body: '*Radi u…* means “works in…”. After *u* (in), a place ending in *-a* changes it to *-i*: *pošta → u pošti*. This is the locative case.',
      table: {
        rows: [
          ['Poštar radi u pošti.', 'The postman works at the post office.'],
          ['Pekar radi u pekari.', 'The baker works in the bakery.'],
          ['Vinar radi u vinariji.', 'The winemaker works at the winery.'],
        ],
      },
    },
    {
      kind: 'match',
      pairs: [
        ['pekar', 'bakery'],
        ['mesar', 'butcher’s shop'],
        ['frizer', 'hair salon'],
        ['vinar', 'winery'],
      ],
    },
    { kind: 'choice', prompt: 'Where does a florist work?', options: [cvjecarnica, 'pekara', 'pošta'], answer: 0, lang: 'target' },
    { kind: 'choice', prompt: 'What does this mean?', target: mesnica, options: ['butcher’s shop', 'bakery', 'winery'], answer: 0, lang: 'en' },
    { kind: 'fill', before: 'Poštar radi u', after: '.', options: ['pošta', 'pošti'], answer: 1, translation: 'The postman works at the post office.' },
    { kind: 'fill', before: 'Pekar radi u', after: '.', options: ['pekari', 'pekara'], answer: 0, translation: 'The baker works in the bakery.' },
    { kind: 'build', english: 'The baker works in the bakery.', answers: ['Pekar radi u pekari.'], extra: ['pekara', 'je'] },
  ],
}

export const FLOWERS_LESSON: Lesson = {
  id: 'jobs-flowers',
  title: 'At the flower shop',
  description: 'Flowers, and asking for things',
  steps: [
    {
      kind: 'teach',
      title: 'Flowers',
      table: {
        rows: [
          [v('cvijet', 'cvijet', 'cvet'), 'a flower'],
          [v('cvijeće', 'cvijeće', 'cveće'), 'flowers (all together, like “a bunch of flowers”)'],
          ['ruža', 'rose'],
          ['tulipan', 'tulip'],
          ['orhideja', 'orchid'],
          ['lavanda', 'lavender'],
          ['ljubičica', 'violet'],
          ['suncokret', 'sunflower'],
        ],
      },
      tip: v(
        '*Cvijeće* is a collective noun: it means flowers in general. For a number of separate flowers the plural is *cvjetovi*. A violet is also called *ljubica*.',
        '*Cvijeće* is a collective noun: it means flowers in general. For a number of separate flowers the plural is *cvjetovi*.',
        '*Cveće* is a collective noun: it means flowers in general. For a number of separate flowers the plural is *cvetovi*.',
      ),
    },
    {
      kind: 'teach',
      title: 'Asking for something',
      table: {
        rows: [
          ['Jedna ruža, molim.', 'One rose, please.'],
          ['Jedan tulipan, molim.', 'One tulip, please.'],
          [v('Ovo je lijepo cvijeće!', 'Ovo je lijepo cvijeće!', 'Ovo je lepo cveće!'), 'These are beautiful flowers!'],
        ],
      },
      tip: '“One” agrees too: *jedan* (m), *jedna* (f), *jedno* (n).',
    },
    {
      kind: 'match',
      pairs: [
        ['ruža', 'rose'],
        ['suncokret', 'sunflower'],
        ['ljubičica', 'violet'],
        ['tulipan', 'tulip'],
      ],
    },
    { kind: 'choice', prompt: 'What does this mean?', target: 'orhideja', options: ['orchid', 'lavender', 'tulip'], answer: 0, lang: 'en' },
    { kind: 'fill', before: '', after: 'ruža, molim.', options: ['Jedan', 'Jedna', 'Jedno'], answer: 1, translation: 'One rose, please.' },
    { kind: 'fill', before: '', after: 'tulipan, molim.', options: ['Jedan', 'Jedna', 'Jedno'], answer: 0, translation: 'One tulip, please.' },
    { kind: 'build', english: 'One rose, please.', answers: ['Jedna ruža, molim.'], extra: ['jedan', 'je'] },
    { kind: 'type', prompt: 'Write “lavender” in {lang}.', answers: ['lavanda'] },
  ],
}

// ───────────── nationalities ─────────────

export const NATIONALITIES_MORE_LESSON: Lesson = {
  id: 'nationalities-more',
  title: 'More nationalities',
  description: 'Countries, cities and “what nationality are you?”',
  steps: [
    {
      kind: 'teach',
      title: 'What nationality are you?',
      table: {
        rows: [
          [v('Što ste po nacionalnosti?', 'Šta ste po nacionalnosti?', 'Šta ste po nacionalnosti?'), 'What is your nationality? (polite)'],
          ['Ja sam Hrvatica.', 'I’m Croatian. (a woman)'],
          ['Dylan je Amerikanac.', 'Dylan is American.'],
          ['Marko je Bosanac.', 'Marko is Bosnian.'],
        ],
      },
    },
    {
      kind: 'teach',
      title: 'More nationalities',
      table: {
        head: ['Masculine / feminine', 'Meaning'],
        rows: [
          ['Makedonac / Makedonka', 'Macedonian'],
          ['Grk / Grkinja', 'Greek'],
          ['Japanac / Japanka', 'Japanese'],
          ['Austrijanac / Austrijanka', 'Austrian'],
          ['Čileanac / Čileanka', 'Chilean'],
          ['stranac / strankinja', 'foreigner'],
        ],
      },
    },
    {
      kind: 'teach',
      title: 'People from a city',
      body: 'There are words for the people of a city, too.',
      table: {
        head: ['Masculine / feminine', 'Meaning'],
        rows: [
          ['Zagrepčanin / Zagrepčanka', 'someone from Zagreb'],
          ['Beograđanin / Beograđanka', 'someone from Belgrade'],
          ['Sarajlija / Sarajka', 'someone from Sarajevo'],
          ['stanovnik / stanovnica', 'resident, inhabitant'],
        ],
      },
    },
    {
      kind: 'match',
      pairs: [
        ['Grkinja', 'Greek (f)'],
        ['Japanac', 'Japanese (m)'],
        ['Austrijanka', 'Austrian (f)'],
        ['Makedonac', 'Macedonian (m)'],
      ],
    },
    { kind: 'choice', prompt: 'Ivana is from Zagreb. She is a…', options: ['Zagrepčanin', 'Zagrepčanka'], answer: 1, lang: 'target' },
    {
      kind: 'choice',
      prompt: 'What does this mean?',
      target: v('Što ste po nacionalnosti?', 'Šta ste po nacionalnosti?', 'Šta ste po nacionalnosti?'),
      options: ['What is your nationality?', 'Where do you live?', 'What do you do?'],
      answer: 0,
      lang: 'en',
    },
    { kind: 'build', english: 'Dylan is American.', answers: ['Dylan je Amerikanac.'], extra: ['Amerikanka', 'sam'] },
    { kind: 'type', prompt: 'Write “Greek” (a man) in {lang}.', answers: ['Grk'] },
  ],
}

// ───────────── days and seasons ─────────────

const days = {
  mon: v('ponedjeljak', 'ponedjeljak', 'ponedeljak'),
  tue: 'utorak',
  wed: v('srijeda', 'srijeda', 'sreda'),
  thu: 'četvrtak',
  fri: 'petak',
  sat: 'subota',
  sun: v('nedjelja', 'nedjelja', 'nedelja'),
}

export const TIME_UNIT: Unit = {
  id: 'time',
  number: 8,
  native: 'Dani i godišnja doba',
  title: 'Days and seasons',
  description: 'The days of the week, today and tomorrow, and the four seasons.',
  color: 'cyan',
  lessons: [
    {
      id: 'time-1',
      title: 'Days of the week',
      description: 'Monday to Sunday',
      steps: [
        {
          kind: 'teach',
          title: 'The week',
          table: {
            rows: [
              [days.mon, 'Monday'],
              [days.tue, 'Tuesday'],
              [days.wed, 'Wednesday'],
              [days.thu, 'Thursday'],
              [days.fri, 'Friday'],
              [days.sat, 'Saturday'],
              [days.sun, 'Sunday'],
            ],
          },
          tip: 'Days are written with a small letter. *Utorak* (Tuesday) is “the second day”; *četvrtak* “the fourth”; *petak* “the fifth”.',
        },
        {
          kind: 'match',
          pairs: [
            [days.mon, 'Monday'],
            [days.wed, 'Wednesday'],
            [days.fri, 'Friday'],
            [days.sun, 'Sunday'],
          ],
        },
        { kind: 'choice', prompt: 'What does this mean?', target: days.tue, options: ['Tuesday', 'Thursday', 'Saturday'], answer: 0, lang: 'en' },
        { kind: 'choice', prompt: 'Which day is Thursday?', options: [days.thu, days.tue, days.sat], answer: 0, lang: 'target' },
        { kind: 'choice', prompt: 'Which day comes after *petak*?', options: [days.sat, days.sun, days.mon], answer: 0, lang: 'target' },
        { kind: 'type', prompt: 'Write “Saturday” in {lang}.', answers: ['subota'] },
        { kind: 'type', prompt: 'Write “Monday” in {lang}.', answers: [days.mon] },
      ],
    },
    {
      id: 'time-2',
      title: 'Today and tomorrow',
      description: 'danas, sutra, jučer',
      steps: [
        {
          kind: 'teach',
          title: 'Today, tomorrow, yesterday',
          table: {
            rows: [
              ['danas', 'today'],
              ['sutra', 'tomorrow'],
              [v('jučer', 'jučer', 'juče'), 'yesterday'],
              [v('Danas je ponedjeljak.', 'Danas je ponedjeljak.', 'Danas je ponedeljak.'), 'Today is Monday.'],
              ['Sutra je utorak.', 'Tomorrow is Tuesday.'],
            ],
          },
          tip: 'Serbian says *juče*. Bosnian uses both *jučer* and *juče*.',
        },
        { kind: 'choice', prompt: 'What does this mean?', target: 'sutra', options: ['tomorrow', 'today', 'yesterday'], answer: 0, lang: 'en' },
        { kind: 'fill', before: 'Danas je petak. Sutra je', after: '.', options: [days.sat, days.thu, days.sun], answer: 0, translation: 'Today is Friday. Tomorrow is Saturday.' },
        { kind: 'fill', before: 'Danas je', after: '. Sutra je četvrtak.', options: [days.wed, days.fri, days.mon], answer: 0, translation: 'Today is Wednesday. Tomorrow is Thursday.' },
        { kind: 'build', english: 'Today is Sunday.', answers: [v('Danas je nedjelja.', 'Danas je nedjelja.', 'Danas je nedelja.')], extra: ['sutra', 'sam'] },
        { kind: 'build', english: 'Tomorrow is Tuesday.', answers: ['Sutra je utorak.'], extra: ['danas', 'si'] },
        { kind: 'type', prompt: 'Write “today” in {lang}.', answers: ['danas'] },
      ],
    },
    {
      id: 'time-3',
      title: 'The four seasons',
      description: 'Godišnja doba',
      steps: [
        {
          kind: 'teach',
          title: 'Seasons',
          table: {
            rows: [
              [v('proljeće', 'proljeće', 'proleće'), 'spring'],
              [v('ljeto', 'ljeto', 'leto'), 'summer'],
              ['jesen', 'autumn, fall'],
              ['zima', 'winter'],
            ],
          },
          tip: 'Genders: *proljeće* and *ljeto* are neuter, *jesen* and *zima* are feminine. So: *lijepo ljeto*, *lijepa zima*.',
        },
        {
          kind: 'match',
          pairs: [
            [v('proljeće', 'proljeće', 'proleće'), 'spring'],
            [v('ljeto', 'ljeto', 'leto'), 'summer'],
            ['jesen', 'autumn'],
            ['zima', 'winter'],
          ],
        },
        { kind: 'choice', prompt: 'Which season is cold and snowy?', options: ['zima', 'jesen', v('ljeto', 'ljeto', 'leto')], answer: 0, lang: 'target' },
        { kind: 'choice', prompt: 'What does this mean?', target: 'jesen', options: ['autumn', 'spring', 'summer'], answer: 0, lang: 'en' },
        {
          kind: 'fill',
          before: 'Ovo je',
          after: v('ljeto.', 'ljeto.', 'leto.'),
          options: [lijep, lijepa, lijepo],
          answer: 2,
          translation: 'This is a beautiful summer.',
          explain: '*Ljeto* is neuter, so the adjective ends in *-o*.',
        },
        { kind: 'type', prompt: 'Write “spring” in {lang}.', answers: [v('proljeće', 'proljeće', 'proleće')] },
      ],
    },
  ],
}

// ───────────── sport and famous people ─────────────

const nogomet = v('nogomet', 'fudbal', 'fudbal')

export const SPORT_UNIT: Unit = {
  id: 'sport',
  number: 9,
  native: 'Sport i slavni ljudi',
  title: 'Sport and famous people',
  description: 'Sports, “I love…”, and a few famous names.',
  color: 'fuchsia',
  lessons: [
    {
      id: 'sport-1',
      title: 'I love football',
      description: 'Sports and “volim”',
      steps: [
        {
          kind: 'teach',
          title: 'Sports',
          table: {
            rows: [
              [nogomet, 'football (soccer)'],
              ['košarka', 'basketball'],
              ['odbojka', 'volleyball'],
              ['rukomet', 'handball'],
              ['tenis', 'tennis'],
              ['noga', 'foot, leg'],
            ],
          },
          tip: v(
            'Croatian *nogomet* comes from *noga* (foot) + *met* (throw), much like English “foot-ball”.',
            'Bosnian and Serbian say *fudbal*, borrowed from English “football”. Croatian builds its own word: *nogomet*, from *noga* (foot).',
            'Serbian and Bosnian say *fudbal*, borrowed from English “football”. Croatian builds its own word: *nogomet*, from *noga* (foot).',
          ),
        },
        {
          kind: 'teach',
          title: '“I love…” and “I play…”',
          body: '*Volim* means “I love”, *igram* means “I play”. After them, a feminine noun in *-a* changes to *-u* (the accusative). Masculine things stay the same.',
          table: {
            rows: [
              [v('Volim nogomet.', 'Volim fudbal.', 'Volim fudbal.'), 'I love football.'],
              ['Volim košarku.', 'I love basketball.'],
              ['Igram odbojku.', 'I play volleyball.'],
              ['Igram tenis.', 'I play tennis.'],
            ],
          },
        },
        {
          kind: 'match',
          pairs: [
            ['košarka', 'basketball'],
            ['odbojka', 'volleyball'],
            ['rukomet', 'handball'],
            [nogomet, 'football'],
          ],
        },
        { kind: 'fill', before: 'Volim', after: '.', options: ['košarka', 'košarku'], answer: 1, translation: 'I love basketball.' },
        { kind: 'fill', before: 'Igram', after: '.', options: ['tenis', 'tenisu'], answer: 0, translation: 'I play tennis.', explain: '*Tenis* is masculine, so it does not change.' },
        { kind: 'build', english: 'I love football.', answers: [v('Volim nogomet.', 'Volim fudbal.', 'Volim fudbal.')], extra: ['igram', 'košarku'] },
        { kind: 'build', english: 'I play volleyball.', answers: ['Igram odbojku.'], extra: ['odbojka', 'volim'] },
      ],
    },
    {
      id: 'sport-2',
      title: 'Famous people',
      description: 'Who is who?',
      steps: [
        {
          kind: 'teach',
          title: 'Famous names',
          body: 'Some well-known people from the region, and what they do or did.',
          table: {
            rows: [
              [v('Luka Modrić · nogometaš', 'Luka Modrić · fudbaler', 'Luka Modrić · fudbaler'), 'footballer'],
              ['Janica Kostelić · skijašica', 'skier (f)'],
              [v('Oliver Dragojević · pjevač', 'Oliver Dragojević · pjevač', 'Oliver Dragojević · pevač'), 'singer (m)'],
              [v('Josipa Lisac · pjevačica', 'Josipa Lisac · pjevačica', 'Josipa Lisac · pevačica'), 'singer (f)'],
              [v('Nikola Tesla · izumitelj', 'Nikola Tesla · pronalazač', 'Nikola Tesla · pronalazač'), 'inventor'],
            ],
          },
          tip: { hr: 'Athlete: *sportaš* (m), *sportašica* (f).', bs: 'Athlete: *sportista* (m), *sportistkinja* (f).', sr: 'Athlete: *sportista* (m), *sportistkinja* (f).' },
        },
        {
          kind: 'choice',
          prompt: 'Janica is a skier. How do you answer?',
          target: v('Je li Janica pjevačica?', 'Da li je Janica pjevačica?', 'Da li je Janica pevačica?'),
          options: ['Ne, skijašica je.', 'Da, jest.', 'Ne, nisam.'],
          answer: 0,
          lang: 'target',
        },
        {
          kind: 'choice',
          prompt: 'Luka Modrić plays football. He is a…',
          options: [v('nogometaš', 'fudbaler', 'fudbaler'), 'skijaš', v('pjevač', 'pjevač', 'pevač')],
          answer: 0,
          lang: 'target',
        },
        {
          kind: 'match',
          pairs: [
            ['skijašica', 'skier (f)'],
            [v('pjevač', 'pjevač', 'pevač'), 'singer (m)'],
            [v('izumitelj', 'pronalazač', 'pronalazač'), 'inventor'],
            [v('nogometaš', 'fudbaler', 'fudbaler'), 'footballer'],
          ],
        },
        { kind: 'build', english: 'Josipa is a singer.', answers: [v('Josipa je pjevačica.', 'Josipa je pjevačica.', 'Josipa je pevačica.')], extra: [v('pjevač', 'pjevač', 'pevač'), 'sam'] },
        { kind: 'type', prompt: 'Write “athlete” (a man) in {lang}.', answers: [v('sportaš', 'sportista', 'sportista')] },
      ],
    },
  ],
}

