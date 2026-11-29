import { describe, it, expect, beforeEach, afterEach, vi } from 'vitest'
import { renderToStaticMarkup } from 'react-dom/server'
import { LanguageProvider, useLanguage } from '../../src/i18n/LanguageContext.jsx'
import { translations } from '../../src/i18n/translations.js'

function Probe() {
  const { lang, t } = useLanguage()
  return <span>{lang}|{t.nav.contact}</span>
}
const render = () => renderToStaticMarkup(<LanguageProvider><Probe /></LanguageProvider>)

function stubStorage(impl) {
  vi.stubGlobal('localStorage', impl)
}

afterEach(() => vi.unstubAllGlobals())
beforeEach(() => stubStorage({ getItem: () => null, setItem: () => {} }))

describe('CLT-WEB-021 LanguageProvider initial language', () => {
  it('defaults to tr when nothing is stored', () => {
    expect(render()).toContain(`tr|${translations.tr.nav.contact}`)
  })
  it('restores a saved en', () => {
    stubStorage({ getItem: () => 'en', setItem: () => {} })
    expect(render()).toContain(`en|${translations.en.nav.contact}`)
  })
  it('restores a saved tr', () => {
    stubStorage({ getItem: () => 'tr', setItem: () => {} })
    expect(render()).toContain('tr|')
  })
})

describe('CLT-WEB-022 LanguageProvider invalid or unavailable storage', () => {
  it.each(['de', '', 'EN', '{}'])('falls back to tr for stored value %j', (v) => {
    stubStorage({ getItem: () => v, setItem: () => {} })
    expect(render()).toContain('tr|')
  })
  it('falls back to tr when localStorage throws', () => {
    stubStorage({ getItem: () => { throw new Error('denied') }, setItem: () => {} })
    expect(render()).toContain('tr|')
  })
})

describe('CLT-WEB-023 useLanguage outside provider', () => {
  it('throws a descriptive error', () => {
    vi.spyOn(console, 'error').mockImplementation(() => {})
    expect(() => renderToStaticMarkup(<Probe />)).toThrow(/LanguageProvider/)
  })
})
