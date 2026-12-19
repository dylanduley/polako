import { v, type Lesson, type Unit } from './types'

/* Telling the time and months (added to the days unit); colours, weather and the home. */

export const CLOCK_LESSON: Lesson = {
  id: 'time-clock',
  title: 'What time is it?',
  description: 'Hours, half past, “at eight”',
  steps: [
    {
      kind: 'teach',
      title: 'Telling the time',
      body: '*Sat* means “hour” (and “clock”). It follows the number rule from the Numbers unit: *1 sat*, *2–4 sata*, *5+ sati*.',
      table: {
        rows: [
          ['Koliko je sati?', 'What time is it?'],
          ['Jedan je sat.', 'It’s one o’clock.'],
          ['Dva su sata.', 'It’s two o’clock.'],
          ['Pet je sati.', 'It’s five o’clock.'],
          ['u osam sati', 'at eight o’clock'],
          ['u podne · u ponoć', 'at noon · at midnight'],
        ],
      },
    },
    {
      kind: 'teach',
      title: 'Half past: a trap',
      body: '*Pola* (half) counts towards the next hour: *pola tri* is “half to three”, which means 2:30.',
      table: {
        rows: [
          ['pola tri', '2:30'],
          ['pola osam', '7:30'],
          ['tri i petnaest', '3:15'],
        ],
      },
      tip: 'English speakers often read *pola tri* as 3:30 and turn up an hour late!',
    },
    { kind: 'choice', prompt: 'What time is *pola osam*?', options: ['7:30', '8:30', '8:00'], answer: 0, lang: 'en', explain: '*Pola osam* is half to eight: 7:30.' },
    { kind: 'fill', before: 'Pet je', after: '.', options: ['sat', 'sata', 'sati'], answer: 2, translation: 'It’s five o’clock.' },
    { kind: 'fill', before: 'Tri su', after: '.', options: ['sat', 'sata', 'sati'], answer: 1, translation: 'It’s three o’clock.' },
    { kind: 'choice', prompt: 'What does this mean?', target: 'Koliko je sati?', options: ['What time is it?', 'How many hours?', 'How old are you?'], answer: 0, lang: 'en' },
    { kind: 'build', english: 'at eight o’clock', answers: ['u osam sati'], extra: ['sata', 'pola'] },
    { kind: 'type', prompt: 'Write “2:30” the local way, in words.', answers: ['pola tri'] },
  ],
}

const MONTHS: Array<[string, string, string, string]> = [
  // [hr, bs, sr, English]
  ['siječanj', 'januar', 'januar', 'January'],
  ['veljača', 'februar', 'februar', 'February'],
  ['ožujak', 'mart', 'mart', 'March'],
  ['travanj', 'april', 'april', 'April'],
  ['svibanj', 'maj', 'maj', 'May'],
  ['lipanj', 'juni', 'jun', 'June'],
  ['srpanj', 'juli', 'jul', 'July'],
  ['kolovoz', 'august', 'avgust', 'August'],
  ['rujan', 'septembar', 'septembar', 'September'],
  ['listopad', 'oktobar', 'oktobar', 'October'],
  ['studeni', 'novembar', 'novembar', 'November'],
  ['prosinac', 'decembar', 'decembar', 'December'],
]
const month = (i: number) => v(MONTHS[i][0], MONTHS[i][1], MONTHS[i][2])

export const MONTHS_LESSON: Lesson = {
  id: 'time-months',
  title: 'Months',
  description: 'January to December',
  steps: [
    {
      kind: 'teach',
      title: 'The months',
      table: { rows: MONTHS.map((m, i) => [month(i), m[3]]) },
      tip: {
        hr: 'Croatian has its own month names, many from nature: *lipanj* from *lipa* (lime tree), *listopad* “leaf-fall”. Bosnian and Serbian use the international names (*januar, februar…*), and most Croatians understand those too.',
        bs: 'Bosnian uses the international names. Croatian has its own: *siječanj, veljača, ožujak…* (for example *listopad*, “leaf-fall”, is October).',
        sr: 'Serbian uses the international names. Croatian has its own: *siječanj, veljača, ožujak…* (for example *listopad*, “leaf-fall”, is October).',
      },
    },
    {
      kind: 'match',
      pairs: [
        [month(0), 'January'],
        [month(3), 'April'],
        [month(6), 'July'],
        [month(9), 'October'],
      ],
    },
    {
      kind: 'match',
      pairs: [
        [month(1), 'February'],
        [month(4), 'May'],
        [month(7), 'August'],
        [month(11), 'December'],
      ],
    },
    { kind: 'choice', prompt: 'Which month is March?', options: [month(2), month(4), month(10)], answer: 0, lang: 'target' },
    { kind: 'choice', prompt: 'What does this mean?', target: month(5), options: ['June', 'July', 'January'], answer: 0, lang: 'en' },
    { kind: 'build', english: 'It is September now.', answers: [v('Sad je rujan.', 'Sad je septembar.', 'Sad je septembar.')], extra: ['su', 'sati'] },
    { kind: 'type', prompt: 'Write “November” in {lang}.', answers: [month(10)] },
  ],
}

// ───────────── colours, weather, home ─────────────

const bijel = v('bijel', 'bijel', 'beo')
const vrijeme = v('Kakvo je vrijeme?', 'Kakvo je vrijeme?', 'Kakvo je vreme?')
const snijeg = v('Pada snijeg.', 'Pada snijeg.', 'Pada sneg.')
const kupaonica = v('kupaonica', 'kupatilo', 'kupatilo')
const stol = v('stol', 'sto', 'sto')

export const WORLD_UNIT: Unit = {
  id: 'world',
  number: 0,
  native: 'Svijet oko nas',
  title: 'Colours, weather and home',
  description: 'Describe colours, talk about the weather, and name the rooms of your home.',
  color: 'violet',
  lessons: [
    {
      id: 'world-colours',
      title: 'Colours',
      description: 'Red, blue, green…',
      steps: [
        {
          kind: 'teach',
          title: 'Colours',
          body: 'Colours are adjectives, so they agree with the noun, like *lijep / lijepa / lijepo*.',
          table: {
            head: ['m · f · n', 'Meaning'],
            rows: [
              ['crven · crvena · crveno', 'red'],
              ['plav · plava · plavo', 'blue'],
              ['zelen · zelena · zeleno', 'green'],
              ['žut · žuta · žuto', 'yellow'],
              ['crn · crna · crno', 'black'],
              [v('bijel · bijela · bijelo', 'bijel · bijela · bijelo', 'beo · bela · belo'), 'white'],
              ['siv · siva · sivo', 'grey'],
            ],
          },
          tip: 'Ask *Koje je boje?* (What colour is it?)',
        },
        { kind: 'fill', before: '', after: 'ruža', options: ['crven', 'crvena', 'crveno'], answer: 1, translation: 'a red rose' },
        { kind: 'fill', before: '', after: 'more', options: ['plav', 'plava', 'plavo'], answer: 2, translation: 'a blue sea' },
        { kind: 'fill', before: 'Trava je', after: '.', options: ['zelen', 'zelena', 'zeleno'], answer: 1, translation: 'The grass is green.' },
        {
          kind: 'match',
          pairs: [
            ['crven', 'red'],
            ['žut', 'yellow'],
            ['crn', 'black'],
            [bijel, 'white'],
          ],
        },
        { kind: 'build', english: 'The sunflower is yellow.', answers: ['Suncokret je žut.'], extra: ['žuta', 'su'] },
        { kind: 'type', prompt: 'Write “green” (masculine) in {lang}.', answers: ['zelen'] },
      ],
    },
    {
      id: 'world-weather',
      title: 'The weather',
      description: 'Sun, rain and snow',
      steps: [
        {
          kind: 'teach',
          title: 'What’s the weather like?',
          table: {
            rows: [
              [vrijeme, 'What’s the weather like?'],
              ['Sunčano je.', 'It’s sunny.'],
              ['Oblačno je.', 'It’s cloudy.'],
              ['Pada kiša.', 'It’s raining. (lit. rain falls)'],
              [snijeg, 'It’s snowing.'],
              ['Toplo je. · Hladno je.', 'It’s warm. · It’s cold.'],
              [v('Vjetrovito je.', 'Vjetrovito je.', 'Vetrovito je.'), 'It’s windy.'],
            ],
          },
          tip: 'Weather sentences need no “it”: *Hladno je* is literally “cold is”.',
        },
        { kind: 'choice', prompt: 'What does this mean?', target: 'Pada kiša.', options: ['It’s raining.', 'It’s snowing.', 'It’s windy.'], answer: 0, lang: 'en' },
        { kind: 'choice', prompt: 'It is very cold. What do you say?', options: ['Hladno je.', 'Toplo je.', 'Sunčano je.'], answer: 0, lang: 'target' },
        {
          kind: 'match',
          pairs: [
            ['Sunčano je.', 'It’s sunny.'],
            ['Oblačno je.', 'It’s cloudy.'],
            ['Toplo je.', 'It’s warm.'],
            [snijeg, 'It’s snowing.'],
          ],
        },
        { kind: 'build', english: 'What’s the weather like?', answers: [vrijeme], extra: ['su', 'kakva'] },
        { kind: 'type', prompt: 'Write “It’s cold.” in {lang}.', answers: ['Hladno je.'] },
      ],
    },
    {
      id: 'world-home',
      title: 'At home',
      description: 'Rooms and furniture',
      steps: [
        {
          kind: 'teach',
          title: 'Rooms',
          table: {
            rows: [
              ['kuća · stan', 'house · flat, apartment'],
              ['soba', 'room'],
              ['kuhinja', 'kitchen'],
              [kupaonica, 'bathroom'],
              ['spavaća soba', 'bedroom'],
              [v('dnevni boravak', 'dnevna soba', 'dnevna soba'), 'living room'],
            ],
          },
        },
        {
          kind: 'teach',
          title: 'Furniture',
          table: {
            rows: [
              [stol, 'table'],
              ['stolica', 'chair'],
              ['krevet', 'bed'],
              ['prozor', 'window'],
              ['vrata', 'door'],
            ],
          },
          tip: '*Vrata* (door) is always plural: *Vrata su otvorena* (the door is open).',
        },
        {
          kind: 'match',
          pairs: [
            ['kuhinja', 'kitchen'],
            ['krevet', 'bed'],
            ['stolica', 'chair'],
            ['prozor', 'window'],
          ],
        },
        { kind: 'choice', prompt: 'What does this mean?', target: kupaonica, options: ['bathroom', 'kitchen', 'bedroom'], answer: 0, lang: 'en' },
        { kind: 'fill', before: 'Živim u', after: '.', options: ['stanu', 'stan', 'stana'], answer: 0, translation: 'I live in a flat.' },
        { kind: 'build', english: 'This is my room.', answers: ['Ovo je moja soba.'], extra: ['moj', 'sobu'] },
        { kind: 'type', prompt: 'Write “table” in {lang}.', answers: [stol] },
      ],
    },
  ],
}
