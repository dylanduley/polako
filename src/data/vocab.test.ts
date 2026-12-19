import test from 'node:test'
import assert from 'node:assert/strict'
import { VOCAB, resolve, type Variant } from './vocab'
import { decline, practicableCases, CASES, NUMBERS } from '../engine/declension'

const VARIANTS: Variant[] = ['hr', 'bs', 'sr']

test('ids are unique', () => {
  const ids = VOCAB.map((e) => e.id)
  assert.equal(new Set(ids).size, ids.length)
})

test('every entry declines to 14 non-empty forms in every variant', () => {
  for (const entry of VOCAB) {
    for (const v of VARIANTS) {
      const p = decline(resolve(entry, v))
      for (const num of NUMBERS) {
        for (const c of CASES) {
          assert.ok(p[num][c].length > 0, `${entry.id}/${v}/${num}.${c} is empty`)
        }
      }
    }
  }
})

test('vocative is practised only for animate nouns', () => {
  const by = (id: string) => resolve(VOCAB.find((e) => e.id === id)!, 'hr')
  assert.ok(practicableCases(by('friend')).includes('voc'))
  assert.ok(practicableCases(by('woman')).includes('voc'))
  assert.ok(!practicableCases(by('train')).includes('voc'))
  assert.ok(!practicableCases(by('sea')).includes('voc'))
})

test('variant spot checks', () => {
  const by = (id: string) => VOCAB.find((e) => e.id === id)!
  assert.equal(decline(resolve(by('milk'), 'hr')).sg.gen, 'mlijeka')
  assert.equal(decline(resolve(by('milk'), 'sr')).sg.gen, 'mleka')
  assert.equal(decline(resolve(by('bread'), 'sr')).pl.nom, 'hlebovi')
  assert.equal(decline(resolve(by('bread'), 'hr')).pl.nom, 'kruhovi')
  assert.equal(decline(resolve(by('thousand'), 'sr')).sg.acc, 'hiljadu')
  assert.equal(decline(resolve(by('train'), 'hr')).sg.ins, 'vlakom')
  assert.equal(decline(resolve(by('theatre'), 'sr')).sg.loc, 'pozorištu')
  assert.equal(decline(resolve(by('football'), 'sr')).sg.gen, 'fudbala')
  assert.equal(decline(resolve(by('coffee'), 'bs')).sg.acc, 'kahvu')
  assert.equal(decline(resolve(by('wednesday'), 'sr')).sg.ins, 'sredom')
  assert.equal(decline(resolve(by('flower'), 'hr')).pl.nom, 'cvjetovi')
  assert.equal(decline(resolve(by('flower'), 'sr')).pl.nom, 'cvetovi')
})

test('vocatives checked against the Croaticum grammar tables', () => {
  const p = (id: string) => decline(resolve(VOCAB.find((e) => e.id === id)!, 'hr'))
  assert.equal(p('mom').sg.voc, 'mama')
  assert.equal(p('teacher-f').sg.voc, 'učiteljice')
  assert.equal(p('actress').sg.voc, 'glumice')
  assert.equal(p('croat-f').sg.voc, 'Hrvatice')
  assert.equal(p('sister').sg.voc, 'sestro')
  assert.equal(p('aunt').sg.voc, 'teto')
})

test('irregular plurals and fleeting vowels in the notes vocabulary', () => {
  const p = (id: string) => decline(resolve(VOCAB.find((e) => e.id === id)!, 'hr'))
  assert.equal(p('pupil').pl.nom, 'đaci')
  assert.equal(p('croat').pl.nom, 'Hrvati')
  assert.deepEqual([p('monday').sg.gen, p('monday').pl.nom, p('monday').pl.gen], ['ponedjeljka', 'ponedjeljci', 'ponedjeljaka'])
  assert.deepEqual([p('american').sg.gen, p('american').pl.nom, p('american').sg.voc], ['Amerikanca', 'Amerikanci', 'Amerikanče'])
  assert.deepEqual([p('tea').sg.ins, p('tea').pl.nom], ['čajem', 'čajevi'])
  assert.deepEqual([p('pen').sg.dat, p('pen').pl.gen], ['olovci', 'olovki'])
  assert.deepEqual([p('spring').sg.ins, p('spring').sg.gen], ['proljećem', 'proljeća'])
  assert.deepEqual([p('driver').sg.voc, p('driver').sg.ins], ['vozaču', 'vozačem'])
})
