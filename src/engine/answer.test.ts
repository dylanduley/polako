import test from 'node:test'
import assert from 'node:assert/strict'
import { gradeAnswer, normalize, stripDiacritics } from './answer'

test('exact and case-insensitive answers are correct', () => {
  assert.equal(gradeAnswer('gradova', 'gradova'), 'correct')
  assert.equal(gradeAnswer('  Gradova ', 'gradova'), 'correct')
})

test('Cyrillic input is accepted for Latin expected answers and vice versa', () => {
  assert.equal(gradeAnswer('градова', 'gradova'), 'correct')
  assert.equal(gradeAnswer('gradova', 'градова'), 'correct')
})

test('missing diacritics are flagged, not marked wrong', () => {
  assert.equal(gradeAnswer('momce', 'momče'), 'diacritics')
  assert.equal(gradeAnswer('djak', 'đak'), 'diacritics')
  assert.equal(gradeAnswer('kazaliste', 'kazalište'), 'diacritics')
})

test('wrong and empty answers', () => {
  assert.equal(gradeAnswer('gradu', 'grada'), 'wrong')
  assert.equal(gradeAnswer('', 'grada'), 'wrong')
})

test('decomposed unicode (c + combining caron) is normalised', () => {
  assert.equal(normalize('mom\u0063\u030Ce'), 'momče')
})

test('stripDiacritics', () => {
  assert.equal(stripDiacritics('čćšžđ'), 'ccszdj')
})
