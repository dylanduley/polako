import test from 'node:test'
import assert from 'node:assert/strict'
import { toCyrillic, toLatin, hasCyrillic } from './transliterate'

test('Latin -> Cyrillic: basics', () => {
  assert.equal(toCyrillic('grad'), 'град')
  assert.equal(toCyrillic('hleb'), 'хлеб')
  assert.equal(toCyrillic('čaša'), 'чаша')
  assert.equal(toCyrillic('đak'), 'ђак')
})

test('Latin -> Cyrillic: digraphs lj, nj, dž become single letters', () => {
  assert.equal(toCyrillic('ljubav'), 'љубав')
  assert.equal(toCyrillic('knjiga'), 'књига')
  assert.equal(toCyrillic('džep'), 'џеп')
})

test('Latin -> Cyrillic: capitalisation, including digraphs', () => {
  assert.equal(toCyrillic('Ljubav'), 'Љубав')
  assert.equal(toCyrillic('LJUBAV'), 'ЉУБАВ')
  assert.equal(toCyrillic('Njegoš'), 'Његош')
  assert.equal(toCyrillic('Beograd'), 'Београд')
})

test('Latin -> Cyrillic: n+j and d+ž that are NOT digraphs', () => {
  assert.equal(toCyrillic('injekcija'), 'инјекција')
  assert.equal(toCyrillic('konjunkcija'), 'конјункција')
})

test('Latin -> Cyrillic: unknown characters pass through', () => {
  assert.equal(toCyrillic('grad, 2026!'), 'град, 2026!')
})

test('Cyrillic -> Latin: basics and digraphs', () => {
  assert.equal(toLatin('град'), 'grad')
  assert.equal(toLatin('књига'), 'knjiga')
  assert.equal(toLatin('љубав'), 'ljubav')
  assert.equal(toLatin('џеп'), 'džep')
  assert.equal(toLatin('ђак'), 'đak')
})

test('Cyrillic -> Latin: capitalisation of digraph letters', () => {
  assert.equal(toLatin('Љубав'), 'Ljubav')
  assert.equal(toLatin('ЉУБАВ'), 'LJUBAV')
  assert.equal(toLatin('Његош'), 'Njegoš')
})

test('round trip over ordinary words', () => {
  const words = ['mlijeko', 'mleko', 'kazalište', 'pozorište', 'tisuća', 'hiljada', 'prijatelj', 'noćas', 'džungla']
  for (const w of words) {
    assert.equal(toLatin(toCyrillic(w)), w)
  }
})

test('hasCyrillic', () => {
  assert.equal(hasCyrillic('град'), true)
  assert.equal(hasCyrillic('grad'), false)
})
