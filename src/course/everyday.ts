import { v, type Unit } from './types'

/* Numbers, café and shopping, getting around town. */

const dvije = (word: string, wordSr: string, wordBs = word) => v(`dvije ${word}`, `dvije ${wordBs}`, `dve ${wordSr}`)
const kava = v('kava', 'kahva', 'kafa')
const kavu = v('kavu', 'kahvu', 'kafu')
const cijena = v('To košta pet eura.', 'To košta pet maraka.', 'To košta pet dinara.')

// ───────────── numbers ─────────────

export const NUMBERS_UNIT: Unit = {
  id: 'numbers',
  number: 0,
  native: 'Brojevi',
  title: 'Numbers',
  description: 'Counting to 100, your age, prices, and how nouns change after numbers.',
  color: 'fuchsia',
  lessons: [
    {
      id: 'numbers-1',
      title: '0 to 10',
      description: 'nula to deset',
      steps: [
        {
          kind: 'teach',
          title: 'Zero to ten',
          table: {
            rows: [
              ['nula', '0'],
              ['jedan', '1'],
              ['dva', '2'],
              ['tri', '3'],
              ['četiri', '4'],
              ['pet', '5'],
              ['šest', '6'],
              ['sedam', '7'],
              ['osam', '8'],
              ['devet', '9'],
              ['deset', '10'],
            ],
          },
          tip: 'The same in Croatian, Bosnian and Serbian. *Jedan* and *dva* change with gender: you will see how in lesson 3.',
        },
        {
          kind: 'match',
          pairs: [
            ['tri', '3'],
            ['sedam', '7'],
            ['pet', '5'],
            ['devet', '9'],
          ],
        },
        { kind: 'choice', prompt: 'What number is this?', target: 'četiri', options: ['4', '14', '40'], answer: 0, lang: 'en' },
        { kind: 'choice', prompt: 'How do you say 8?', options: ['osam', 'šest', 'sedam'], answer: 0, lang: 'target' },
        {
          kind: 'match',
          pairs: [
            ['jedan', '1'],
            ['dva', '2'],
            ['šest', '6'],
            ['deset', '10'],
          ],
        },
        { kind: 'type', prompt: 'Write the number 6 as a word.', answers: ['šest'] },
        { kind: 'type', prompt: 'Write the number 10 as a word.', answers: ['deset'] },
      ],
    },
    {
      id: 'numbers-2',
      title: '11 to 100',
      description: 'Teens, tens, and your age',
      steps: [
        {
          kind: 'teach',
          title: 'Teens and tens',
          body: 'Teens add *-naest* (“on ten”). Tens add *-deset* (“ten”). The *-deset* forms merge with some numbers: *četrdeset*, *pedeset*, *šezdeset*.',
          table: {
            rows: [
              ['jedanaest · dvanaest · trinaest', '11 · 12 · 13'],
              ['četrnaest · petnaest · šesnaest', '14 · 15 · 16'],
              ['sedamnaest · osamnaest · devetnaest', '17 · 18 · 19'],
              ['dvadeset · trideset · četrdeset', '20 · 30 · 40'],
              ['pedeset · šezdeset · sedamdeset', '50 · 60 · 70'],
              ['osamdeset · devedeset · sto', '80 · 90 · 100'],
            ],
          },
          tip: { hr: 'Join tens and units: *dvadeset i jedan* or *dvadeset jedan* (21).', bs: 'Join tens and units: *dvadeset jedan* (21). *Dvadeset i jedan* is also heard.', sr: 'Join tens and units: *dvadeset jedan* (21).' },
        },
        {
          kind: 'teach',
          title: 'How old are you?',
          table: {
            rows: [
              ['Koliko imaš godina?', 'How old are you? (lit. how many years do you have)'],
              ['Imam dvadeset godina.', 'I’m 20.'],
              ['Imam trideset pet godina.', 'I’m 35.'],
            ],
          },
          tip: { hr: 'Ages ending in 2, 3 or 4 take *godine*: *Imam dvadeset dvije godine*. You will see why in the next lesson.', bs: 'Ages ending in 2, 3 or 4 take *godine*: *Imam dvadeset dvije godine*. You will see why in the next lesson.', sr: 'Ages ending in 2, 3 or 4 take *godine*: *Imam dvadeset dve godine*. You will see why in the next lesson.' },
        },
        {
          kind: 'match',
          pairs: [
            ['dvanaest', '12'],
            ['dvadeset', '20'],
            ['pedeset', '50'],
            ['sto', '100'],
          ],
        },
        { kind: 'choice', prompt: 'What number is this?', target: 'četrnaest', options: ['14', '40', '4'], answer: 0, lang: 'en' },
        { kind: 'choice', prompt: 'How do you say 60?', options: ['šezdeset', 'šesnaest', 'šest'], answer: 0, lang: 'target' },
        { kind: 'build', english: 'I am 30 (years old).', answers: ['Imam trideset godina.'], extra: ['godine', 'sam'] },
        { kind: 'type', prompt: 'Write the number 15 as a word.', answers: ['petnaest'] },
      ],
    },
    {
      id: 'numbers-3',
      title: 'One coffee, two coffees',
      description: 'Nouns after numbers, and prices',
      steps: [
        {
          kind: 'teach',
          title: 'The noun changes after a number',
          body: 'After *1*, the noun stays as it is. After *2, 3, 4*, it takes a short form. After *5* and up, it takes the genitive plural. “One” and “two” also have feminine forms.',
          table: {
            head: ['Masculine (sok) · feminine', 'Meaning'],
            rows: [
              [v('jedan sok · jedna kava', 'jedan sok · jedna kahva', 'jedan sok · jedna kafa'), '1 juice · 1 coffee'],
              [v('dva soka · dvije kave', 'dva soka · dvije kahve', 'dva soka · dve kafe'), '2 juices · 2 coffees'],
              [v('tri soka · tri kave', 'tri soka · tri kahve', 'tri soka · tri kafe'), '3 juices · 3 coffees'],
              [v('pet sokova · pet kava', 'pet sokova · pet kahva', 'pet sokova · pet kafa'), '5 juices · 5 coffees'],
            ],
          },
          tip: { hr: 'Feminine “two” is *dvije* in Croatian and Bosnian, *dve* in Serbian.', bs: 'Feminine “two” is *dvije* in Bosnian and Croatian, *dve* in Serbian.', sr: 'Feminine “two” is *dve* in Serbian, *dvije* in Croatian and Bosnian.' },
        },
        {
          kind: 'teach',
          title: 'Prices',
          table: {
            rows: [
              ['Koliko košta?', 'How much is it?'],
              [cijena, { hr: 'It costs five euros.', bs: 'It costs five marks (KM).', sr: 'It costs five dinars.' }],
              ['To je skupo.', 'That’s expensive.'],
              ['To je jeftino.', 'That’s cheap.'],
            ],
          },
          tip: { hr: 'Croatia uses the euro: *jedan euro, dva eura, pet eura*.', bs: 'Bosnia and Herzegovina uses the convertible mark (KM): *jedna marka, dvije marke, pet maraka*.', sr: 'Serbia uses the dinar: *jedan dinar, dva dinara, pet dinara*.' },
        },
        {
          kind: 'fill',
          before: '',
          after: kava,
          options: ['jedan', 'jedna', 'jedno'],
          answer: 1,
          translation: 'one coffee',
        },
        { kind: 'fill', before: 'dva', after: '', options: ['sok', 'soka', 'sokova'], answer: 1, translation: 'two juices' },
        { kind: 'fill', before: 'pet', after: '', options: ['sok', 'soka', 'sokova'], answer: 2, translation: 'five juices' },
        {
          kind: 'choice',
          prompt: 'How do you say “two coffees”?',
          options: [dvije('kave', 'kafe', 'kahve'), v('dva kava', 'dva kahva', 'dva kafa'), v('dvije kava', 'dvije kahva', 'dve kafa')],
          answer: 0,
          lang: 'target',
        },
        { kind: 'choice', prompt: 'What does this mean?', target: 'Koliko košta?', options: ['How much is it?', 'How many are there?', 'How old are you?'], answer: 0, lang: 'en' },
        { kind: 'build', english: 'That’s expensive.', answers: ['To je skupo.'], extra: ['jeftino', 'sam'] },
      ],
    },
  ],
}

// ───────────── café, food, shopping ─────────────


export const CAFE_UNIT: Unit = {
  id: 'cafe',
  number: 0,
  native: 'U kafiću',
  title: 'Café, food and shopping',
  description: 'Food and drink, ordering politely, and paying.',
  color: 'coral',
  lessons: [
    {
      id: 'cafe-1',
      title: 'Food and drink',
      description: 'What’s on the menu',
      steps: [
        {
          kind: 'teach',
          title: 'Drinks',
          table: {
            rows: [
              [kava, 'coffee'],
              ['čaj', 'tea'],
              ['voda', 'water'],
              ['sok', 'juice'],
              [v('mlijeko', 'mlijeko', 'mleko'), 'milk'],
              ['pivo · vino', 'beer · wine'],
            ],
          },
        },
        {
          kind: 'teach',
          title: 'Food',
          table: {
            rows: [
              [v('kruh', 'hljeb', 'hleb'), 'bread'],
              ['sir', 'cheese'],
              ['jaje', 'egg'],
              ['meso', 'meat'],
              ['riba', 'fish'],
              ['salata', 'salad'],
              [v('juha', 'supa', 'supa'), 'soup'],
            ],
          },
          tip: '*Ćevapi* (grilled minced meat) are a favourite across the region, served with bread and chopped onion.',
        },
        {
          kind: 'match',
          pairs: [
            ['voda', 'water'],
            ['riba', 'fish'],
            ['sir', 'cheese'],
            ['meso', 'meat'],
          ],
        },
        { kind: 'choice', prompt: 'What does this mean?', target: 'jaje', options: ['egg', 'juice', 'salad'], answer: 0, lang: 'en' },
        { kind: 'choice', prompt: 'How do you say “soup”?', options: [v('juha', 'supa', 'supa'), 'salata', 'sok'], answer: 0, lang: 'target' },
        {
          kind: 'match',
          pairs: [
            [kava, 'coffee'],
            [v('kruh', 'hljeb', 'hleb'), 'bread'],
            ['pivo', 'beer'],
            ['salata', 'salad'],
          ],
        },
        { kind: 'type', prompt: 'Write “water” in {lang}.', answers: ['voda'] },
      ],
    },
    {
      id: 'cafe-2',
      title: 'Ordering',
      description: 'One coffee, please',
      steps: [
        {
          kind: 'teach',
          title: 'Ordering politely',
          table: {
            rows: [
              ['Izvolite?', 'What can I get you? / Here you are.'],
              [v('Jednu kavu, molim.', 'Jednu kahvu, molim.', 'Jednu kafu, molim.'), 'One coffee, please.'],
              [v('Htio bih čaj.', 'Htio bih čaj.', 'Hteo bih čaj.'), 'I would like a tea. (said by a man)'],
              [v('Htjela bih vodu.', 'Htjela bih vodu.', 'Htela bih vodu.'), 'I would like water. (said by a woman)'],
              ['Račun, molim.', 'The bill, please.'],
              ['To je sve, hvala.', 'That’s all, thanks.'],
            ],
          },
          tip: 'When you order something feminine, it changes from *-a* to *-u*: *voda → vodu*. That is the accusative, which you saw with *volim* and *imam*.',
        },
        {
          kind: 'choice',
          prompt: 'The waiter says this. What does it mean?',
          target: 'Izvolite?',
          options: ['What can I get you?', 'Goodbye!', 'Are you a foreigner?'],
          answer: 0,
          lang: 'en',
        },
        { kind: 'fill', before: 'Jednu', after: ', molim.', options: [kavu, kava], answer: 0, translation: 'One coffee, please.' },
        { kind: 'fill', before: 'Mineralnu', after: ', molim.', options: ['vodu', 'voda'], answer: 0, translation: 'Mineral water, please.' },
        {
          kind: 'choice',
          prompt: 'You are a woman. How do you say “I would like a tea”?',
          options: [v('Htjela bih čaj.', 'Htjela bih čaj.', 'Htela bih čaj.'), v('Htio bih čaj.', 'Htio bih čaj.', 'Hteo bih čaj.')],
          answer: 0,
          lang: 'target',
        },
        { kind: 'build', english: 'The bill, please.', answers: ['Račun, molim.'], extra: ['hvala', 'sve'] },
        { kind: 'build', english: 'That’s all, thanks.', answers: ['To je sve, hvala.'], extra: ['molim', 'račun'] },
        { kind: 'type', prompt: 'Write “The bill, please.” in {lang}.', answers: ['Račun, molim.'] },
      ],
    },
    {
      id: 'cafe-3',
      title: 'In a shop',
      description: 'Asking and paying',
      steps: [
        {
          kind: 'teach',
          title: 'In a shop',
          table: {
            rows: [
              [v('Imate li kruha?', 'Imate li hljeba?', 'Imate li hleba?'), 'Do you have (any) bread?'],
              ['Nemamo, žao mi je.', 'We don’t, I’m sorry.'],
              ['Koliko košta ovo?', 'How much does this cost?'],
              [cijena, { hr: 'It costs five euros.', bs: 'It costs five marks (KM).', sr: 'It costs five dinars.' }],
              ['Mogu li platiti karticom?', 'Can I pay by card?'],
            ],
          },
        },
        {
          kind: 'choice',
          prompt: 'What does this mean?',
          target: 'Mogu li platiti karticom?',
          options: ['Can I pay by card?', 'Can I have the bill?', 'Do you have a card?'],
          answer: 0,
          lang: 'en',
        },
        { kind: 'choice', prompt: 'The shop is out of bread. What do they say?', options: ['Nemamo, žao mi je.', 'Izvolite!', 'To je jeftino.'], answer: 0, lang: 'target' },
        {
          kind: 'match',
          pairs: [
            ['skupo', 'expensive'],
            ['jeftino', 'cheap'],
            ['Koliko košta?', 'How much is it?'],
            ['žao mi je', 'I’m sorry'],
          ],
        },
        { kind: 'build', english: 'Do you have water?', answers: ['Imate li vodu?', 'Imate li vode?'], extra: ['imam', 'voda'] },
        { kind: 'type', prompt: 'Write “How much is it?” in {lang}.', answers: ['Koliko košta?', 'Koliko to košta?'] },
      ],
    },
  ],
}

// ───────────── getting around ─────────────

const gdjeSi = v('Gdje si?', 'Gdje si?', 'Gde si?')
const lijevo = v('lijevo', 'lijevo', 'levo')

export const TOWN_UNIT: Unit = {
  id: 'town',
  number: 0,
  native: 'U gradu',
  title: 'Getting around',
  description: 'Where you are, where you are going, directions and transport.',
  color: 'teal',
  lessons: [
    {
      id: 'town-1',
      title: 'Where are you?',
      description: 'u and na + place',
      steps: [
        {
          kind: 'teach',
          title: 'At a place: u and na',
          body: 'To say where you are, use *u* (in) or *na* (on, at) and change the ending (the locative): feminine *-a* becomes *-i*; masculine and neuter add *-u*.',
          table: {
            rows: [
              ['u školi', 'at school (škola)'],
              ['u gradu', 'in town (grad)'],
              ['na poslu', 'at work (posao)'],
              ['na moru', 'at the seaside (more)'],
              ['kod kuće', 'at home'],
            ],
          },
          tip: 'Which preposition a place takes has to be learned: *u školi*, but *na poslu*, *na fakultetu* (at university), *na moru*.',
        },
        { kind: 'choice', prompt: 'What does this mean?', target: gdjeSi, options: ['Where are you?', 'Who are you?', 'How are you?'], answer: 0, lang: 'en' },
        { kind: 'fill', before: 'Ja sam u', after: '.', options: ['školi', 'škola', 'školu'], answer: 0, translation: 'I’m at school.' },
        { kind: 'fill', before: 'Ana je na', after: '.', options: ['moru', 'more', 'mora'], answer: 0, translation: 'Ana is at the seaside.' },
        {
          kind: 'match',
          pairs: [
            ['u školi', 'at school'],
            ['na poslu', 'at work'],
            ['kod kuće', 'at home'],
            ['u gradu', 'in town'],
          ],
        },
        { kind: 'build', english: 'I am at work.', answers: ['Ja sam na poslu.', 'Na poslu sam.'], extra: ['u', 'posao'] },
        { kind: 'type', prompt: 'Write “in town” in {lang}.', answers: ['u gradu'] },
      ],
    },
    {
      id: 'town-2',
      title: 'Where are you going?',
      description: 'ići + u / na',
      steps: [
        {
          kind: 'teach',
          title: 'Going somewhere',
          body: 'With movement (*idem* = I go), *u* and *na* take the accusative instead: feminine *-a* becomes *-u*, and masculine things stay the same. So *u školi* is “at school”, but *u školu* is “to school”.',
          table: {
            rows: [
              ['Idem u školu.', 'I’m going to school.'],
              ['Idem u grad.', 'I’m going into town.'],
              ['Idem na posao.', 'I’m going to work.'],
              ['Idem kući.', 'I’m going home.'],
              [v('Kamo ideš?', 'Kuda ideš?', 'Kuda ideš?'), 'Where are you going?'],
            ],
          },
          tip: 'Croatian asks *Kamo?* (where to?); Bosnian and Serbian ask *Kuda?*',
        },
        {
          kind: 'choice',
          prompt: 'Which means “I’m going to school”?',
          options: ['Idem u školu.', 'Idem u školi.', 'Sam u školu.'],
          answer: 0,
          lang: 'target',
          explain: 'Movement towards a place takes the accusative: *u školu*.',
        },
        { kind: 'fill', before: 'Idem na', after: '.', options: ['posao', 'poslu'], answer: 0, translation: 'I’m going to work.' },
        { kind: 'fill', before: 'Ja sam na', after: '.', options: ['posao', 'poslu'], answer: 1, translation: 'I’m at work.' },
        { kind: 'fill', before: 'Idemo u', after: '.', options: ['grad', 'gradu'], answer: 0, translation: 'We’re going into town.' },
        { kind: 'build', english: 'I’m going home.', answers: ['Idem kući.', 'Ja idem kući.'], extra: ['kuća', 'sam'] },
        { kind: 'type', prompt: 'Write “I’m going to school.” in {lang}.', answers: ['Idem u školu.', 'Ja idem u školu.'] },
      ],
    },
    {
      id: 'town-3',
      title: 'Directions and transport',
      description: 'Left, right, by bus',
      steps: [
        {
          kind: 'teach',
          title: 'Directions',
          table: {
            rows: [
              [lijevo, 'left'],
              ['desno', 'right'],
              ['ravno', 'straight on'],
              ['blizu · daleko', 'near · far'],
              [v('Skrenite lijevo.', 'Skrenite lijevo.', 'Skrenite levo.'), 'Turn left. (polite)'],
              ['Idite ravno.', 'Go straight on. (polite)'],
            ],
          },
        },
        {
          kind: 'teach',
          title: 'Getting there',
          body: 'To say how you travel, the vehicle takes the instrumental ending *-om*: *autobus → autobusom*.',
          table: {
            rows: [
              ['autobus · autobusom', 'bus · by bus'],
              ['tramvaj · tramvajem', 'tram · by tram'],
              [v('vlak · vlakom', 'voz · vozom', 'voz · vozom'), 'train · by train'],
              ['taksi · taksijem', 'taxi · by taxi'],
              [v('pješice', 'pješke', 'peške'), 'on foot'],
            ],
          },
        },
        {
          kind: 'match',
          pairs: [
            [lijevo, 'left'],
            ['desno', 'right'],
            ['ravno', 'straight on'],
            ['daleko', 'far'],
          ],
        },
        { kind: 'choice', prompt: 'What does this mean?', target: 'Idem autobusom.', options: ['I’m going by bus.', 'I’m waiting for the bus.', 'The bus is near.'], answer: 0, lang: 'en' },
        { kind: 'choice', prompt: 'How do you say “Turn right.” politely?', options: ['Skrenite desno.', 'Idite ravno.', v('Skrenite lijevo.', 'Skrenite lijevo.', 'Skrenite levo.')], answer: 0, lang: 'target' },
        { kind: 'build', english: 'It’s near.', answers: ['Blizu je.'], extra: ['daleko', 'sam'] },
        { kind: 'type', prompt: 'Write “right” (the direction) in {lang}.', answers: ['desno'] },
      ],
    },
  ],
}

