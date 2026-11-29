import { describe, it, expect } from 'vitest'
import { translations } from '../../src/i18n/translations.js'

function shape(v) {
  if (Array.isArray(v)) return v.map(shape)
  if (v && typeof v === 'object') return Object.fromEntries(Object.keys(v).sort().map((k) => [k, shape(v[k])]))
  return typeof v
}
function leaves(v, path = '') {
  if (Array.isArray(v)) return v.flatMap((x, i) => leaves(x, `${path}[${i}]`))
  if (v && typeof v === 'object') return Object.entries(v).flatMap(([k, x]) => leaves(x, `${path}.${k}`))
  return [[path, v]]
}

describe('CLT-WEB-019 translations tr/en parity', () => {
  it('has exactly tr and en', () => {
    expect(Object.keys(translations).sort()).toEqual(['en', 'tr'])
  })
  it('tr and en have the same key structure and array lengths', () => {
    expect(shape(translations.en)).toEqual(shape(translations.tr))
  })
})

describe('CLT-WEB-020 translations have no empty text', () => {
  it.each(['tr', 'en'])('%s has no empty or non-string leaves', (lang) => {
    for (const [path, v] of leaves(translations[lang])) {
      expect(typeof v, path).toBe('string')
      expect(v.trim().length, path).toBeGreaterThan(0)
    }
  })
})
