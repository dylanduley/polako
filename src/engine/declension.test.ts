import test from 'node:test'
import assert from 'node:assert/strict'
import { allForms, decline, form, type NounSpec } from './declension'

const grad: NounSpec = { lemma: 'grad', gender: 'm' }
const student: NounSpec = { lemma: 'student', gender: 'm', animate: true, genPl: 'studenata' }
const pas: NounSpec = { lemma: 'pas', gender: 'm', animate: true, stem: 'ps', plInfix: '' }
const momak: NounSpec = { lemma: 'momak', gender: 'm', animate: true, stem: 'momk' }
const prijatelj: NounSpec = { lemma: 'prijatelj', gender: 'm', animate: true }
const vuk: NounSpec = { lemma: 'vuk', gender: 'm', animate: true }

test('masculine inanimate: grad', () => {
  const p = decline(grad)
  assert.deepEqual(p.sg, {
    nom: 'grad', gen: 'grada', dat: 'gradu', acc: 'grad', voc: 'grade', loc: 'gradu', ins: 'gradom',
  })
  assert.deepEqual(p.pl, {
    nom: 'gradovi', gen: 'gradova', dat: 'gradovima', acc: 'gradove',
    voc: 'gradovi', loc: 'gradovima', ins: 'gradovima',
  })
})

test('masculine animate: accusative = genitive, polysyllabic plural has no infix', () => {
  const p = decline(student)
  assert.equal(p.sg.acc, 'studenta')
  assert.equal(p.sg.voc, 'studente')
  assert.deepEqual([p.pl.nom, p.pl.gen, p.pl.dat, p.pl.acc], ['studenti', 'studenata', 'studentima', 'studente'])
})

test('fleeting a: pas -> psa, plural psi, genitive plural restores the a', () => {
  const p = decline(pas)
  assert.deepEqual([p.sg.gen, p.sg.dat, p.sg.acc, p.sg.voc, p.sg.ins], ['psa', 'psu', 'psa', 'pse', 'psom'])
  assert.deepEqual([p.pl.nom, p.pl.gen, p.pl.dat, p.pl.acc], ['psi', 'pasa', 'psima', 'pse'])
})

test('fleeting a with sibilarization and palatalization: momak', () => {
  const p = decline(momak)
  assert.deepEqual([p.sg.gen, p.sg.voc, p.sg.ins], ['momka', 'momče', 'momkom'])
  assert.deepEqual([p.pl.nom, p.pl.gen, p.pl.dat, p.pl.acc], ['momci', 'momaka', 'momcima', 'momke'])
})

test('soft stem: prijatelj takes -u vocative and -em instrumental', () => {
  const p = decline(prijatelj)
  assert.deepEqual([p.sg.voc, p.sg.ins], ['prijatelju', 'prijateljem'])
  assert.deepEqual([p.pl.nom, p.pl.gen, p.pl.dat], ['prijatelji', 'prijatelja', 'prijateljima'])
})

test('monosyllable takes -ov-, no sibilarization before an infix: vuk', () => {
  const p = decline(vuk)
  assert.equal(p.sg.voc, 'vuče')
  assert.equal(p.pl.nom, 'vukovi')
})

test('soft monosyllable takes -ev-', () => {
  assert.equal(form({ lemma: 'nož', gender: 'm' }, 'pl', 'nom'), 'noževi')
})

test('stems in -c: glumac -> glumče, glumcem, glumci, glumaca', () => {
  const glumac: NounSpec = { lemma: 'glumac', gender: 'm', animate: true, stem: 'glumc' }
  const p = decline(glumac)
  assert.deepEqual([p.sg.gen, p.sg.voc, p.sg.ins], ['glumca', 'glumče', 'glumcem'])
  assert.deepEqual([p.pl.nom, p.pl.gen, p.pl.dat, p.pl.acc], ['glumci', 'glumaca', 'glumcima', 'glumce'])
  // otac needs no hand-written vocative any more
  assert.equal(form({ lemma: 'otac', gender: 'm', animate: true, stem: 'oc' }, 'sg', 'voc'), 'oče')
})

test('feminine -a: žena', () => {
  const p = decline({ lemma: 'žena', gender: 'f' })
  assert.deepEqual(p.sg, {
    nom: 'žena', gen: 'žene', dat: 'ženi', acc: 'ženu', voc: 'ženo', loc: 'ženi', ins: 'ženom',
  })
  assert.deepEqual(p.pl, {
    nom: 'žene', gen: 'žena', dat: 'ženama', acc: 'žene', voc: 'žene', loc: 'ženama', ins: 'ženama',
  })
})

test('feminine vocative: -ica takes -e, others take -o', () => {
  assert.equal(form({ lemma: 'učiteljica', gender: 'f', animate: true }, 'sg', 'voc'), 'učiteljice')
  assert.equal(form({ lemma: 'gospođica', gender: 'f', animate: true }, 'sg', 'voc'), 'gospođice')
  assert.equal(form({ lemma: 'Hrvatica', gender: 'f', animate: true }, 'sg', 'voc'), 'Hrvatice')
  assert.equal(form({ lemma: 'sestra', gender: 'f', animate: true }, 'sg', 'voc'), 'sestro')
  assert.equal(form({ lemma: 'žena', gender: 'f', animate: true }, 'sg', 'voc'), 'ženo')
})

test('alternatives are accepted forms after the main one', () => {
  const pas: NounSpec = { lemma: 'pas', gender: 'm', animate: true, stem: 'ps', plInfix: '', alternatives: { sg: { voc: ['psu'] } } }
  assert.deepEqual(allForms(pas, 'sg', 'voc'), ['pse', 'psu'])
  assert.deepEqual(allForms(pas, 'sg', 'gen'), ['psa'])
})

test('feminine sibilarization in dative/locative: ruka, knjiga, snaha', () => {
  assert.equal(form({ lemma: 'ruka', gender: 'f' }, 'sg', 'dat'), 'ruci')
  assert.equal(form({ lemma: 'knjiga', gender: 'f' }, 'sg', 'loc'), 'knjizi')
  assert.equal(form({ lemma: 'snaha', gender: 'f' }, 'sg', 'dat'), 'snasi')
})

test('feminine genitive plural override: majka -> majki', () => {
  const majka: NounSpec = { lemma: 'majka', gender: 'f', genPl: 'majki' }
  assert.equal(form(majka, 'pl', 'gen'), 'majki')
  assert.equal(form(majka, 'sg', 'dat'), 'majci')
  assert.equal(form(majka, 'pl', 'dat'), 'majkama')
})

test('neuter -o: selo', () => {
  const p = decline({ lemma: 'selo', gender: 'n' })
  assert.deepEqual(p.sg, {
    nom: 'selo', gen: 'sela', dat: 'selu', acc: 'selo', voc: 'selo', loc: 'selu', ins: 'selom',
  })
  assert.deepEqual(p.pl, {
    nom: 'sela', gen: 'sela', dat: 'selima', acc: 'sela', voc: 'sela', loc: 'selima', ins: 'selima',
  })
})

test('neuter -e uses -em: more, polje, kazalište', () => {
  assert.equal(form({ lemma: 'more', gender: 'n' }, 'sg', 'ins'), 'morem')
  assert.equal(form({ lemma: 'polje', gender: 'n' }, 'sg', 'ins'), 'poljem')
  assert.equal(form({ lemma: 'polje', gender: 'n' }, 'pl', 'gen'), 'polja')
  assert.equal(form({ lemma: 'kazalište', gender: 'n' }, 'sg', 'gen'), 'kazališta')
})

test('same paradigm works on ijekavian and ekavian lemmas', () => {
  assert.equal(form({ lemma: 'mlijeko', gender: 'n' }, 'sg', 'gen'), 'mlijeka')
  assert.equal(form({ lemma: 'mleko', gender: 'n' }, 'sg', 'gen'), 'mleka')
})

test('overrides win over rules', () => {
  const otac: NounSpec = {
    lemma: 'otac', gender: 'm', animate: true, stem: 'oc',
    overrides: { sg: { voc: 'oče' }, pl: { gen: 'otaca' } },
  }
  assert.equal(form(otac, 'sg', 'voc'), 'oče')
  assert.equal(form(otac, 'sg', 'ins'), 'ocem')
  assert.equal(form(otac, 'pl', 'gen'), 'otaca')
})

test('unsupported shapes throw instead of returning nonsense', () => {
  assert.throws(() => decline({ lemma: 'stvar', gender: 'f' }), /Feminine paradigm/)
  assert.throws(() => decline({ lemma: 'stol', gender: 'n' }), /Neuter paradigm/)
})
