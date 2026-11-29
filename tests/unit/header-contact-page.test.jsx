import { describe, it, expect, afterEach, vi } from 'vitest'
import { renderToStaticMarkup } from 'react-dom/server'
import { StaticRouter } from 'react-router-dom/server.js'
import { LanguageProvider } from '../../src/i18n/LanguageContext.jsx'
import Header from '../../src/components/Header.jsx'
import Contact from '../../src/pages/Contact.jsx'
import { translations } from '../../src/i18n/translations.js'

afterEach(() => vi.unstubAllGlobals())

function html(ui, { lang = 'tr', url = '/' } = {}) {
  vi.stubGlobal('localStorage', { getItem: () => lang, setItem: () => {} })
  return renderToStaticMarkup(
    <LanguageProvider><StaticRouter location={url}>{ui}</StaticRouter></LanguageProvider>
  )
}

describe('CLT-WEB-024 Header navigation and language switch', () => {
  it.each(['tr', 'en'])('shows %s labels and links to / and /iletisim', (lang) => {
    const out = html(<Header />, { lang })
    expect(out).toContain(translations[lang].nav.home)
    expect(out).toContain(translations[lang].nav.contact)
    expect(out).toContain('href="/iletisim"')
    expect(out).toContain('href="/"')
  })
  it('marks only the active language button as pressed', () => {
    const out = html(<Header />, { lang: 'en' })
    expect(out).toMatch(/aria-pressed="true"[^>]*>EN</)
    expect(out).toMatch(/aria-pressed="false"[^>]*>TR</)
  })
})

describe('CLT-WEB-025 Contact page form markup', () => {
  const out = html(<Contact />, { url: '/iletisim' })
  it('has required name, email and message fields and an email-typed input', () => {
    expect(out).toMatch(/<input[^>]*name="name"[^>]*required/)
    expect(out).toMatch(/<input[^>]*type="email"[^>]*required/)
    expect(out).toMatch(/<textarea[^>]*name="message"[^>]*required/)
  })
  it('phone is optional', () => {
    expect(out).not.toMatch(/<input[^>]*name="phone"[^>]*required/)
  })
  it('honeypot is hidden from users and assistive tech and skipped by tab', () => {
    const m = out.match(/<input[^>]*name="website"[^>]*>/)[0]
    expect(m).toContain('aria-hidden="true"')
    expect(m).toContain('tabindex="-1"')
    expect(m).toMatch(/autocomplete="off"/i)
  })
  it('shows neither success nor error message initially', () => {
    expect(out).not.toContain(translations.tr.contact.form.success)
    expect(out).not.toContain(translations.tr.contact.form.errorGeneric)
  })
})
