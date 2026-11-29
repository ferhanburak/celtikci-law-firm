import { describe, it, expect, vi, beforeEach, afterEach } from 'vitest'

const sendMail = vi.fn()
const createTransport = vi.fn(() => ({ sendMail }))
vi.mock('nodemailer', () => ({ default: { createTransport } }))

const { default: handler, MAX_LENGTH, RATE_LIMIT, resetRateLimit } = await import('../../api/contact.js')

function makeRes() {
  const res = { statusCode: null, body: null }
  res.status = (c) => { res.statusCode = c; return res }
  res.json = (b) => { res.body = b; return res }
  return res
}

const valid = { name: 'Ayşe Yılmaz', email: 'ayse@example.com', phone: '0555', message: 'Merhaba' }
const post = (body) => ({ method: 'POST', body })
const ENV_KEYS = ['SMTP_HOST', 'SMTP_PORT', 'SMTP_SECURE', 'SMTP_USER', 'SMTP_PASS', 'CONTACT_TO']
let saved

beforeEach(() => {
  saved = Object.fromEntries(ENV_KEYS.map((k) => [k, process.env[k]]))
  ENV_KEYS.forEach((k) => delete process.env[k])
  process.env.SMTP_HOST = 'smtp.test'
  process.env.SMTP_USER = 'sender@test'
  process.env.SMTP_PASS = 'x'
  sendMail.mockReset().mockResolvedValue({})
  createTransport.mockClear()
  vi.spyOn(console, 'error').mockImplementation(() => {})
})
afterEach(() => {
  ENV_KEYS.forEach((k) => (saved[k] === undefined ? delete process.env[k] : (process.env[k] = saved[k])))
  vi.restoreAllMocks()
})

describe('CLT-WEB-010 contact handler HTTP method', () => {
  it.each(['GET', 'PUT', 'DELETE', 'OPTIONS', undefined])('rejects %s with 405', async (method) => {
    const res = makeRes()
    await handler({ method, body: valid }, res)
    expect(res.statusCode).toBe(405)
    expect(res.body.success).toBe(false)
    expect(sendMail).not.toHaveBeenCalled()
  })
})

describe('CLT-WEB-011 contact honeypot', () => {
  it('returns fake success and sends nothing when website is filled', async () => {
    const res = makeRes()
    await handler(post({ ...valid, website: 'http://spam.example' }), res)
    expect(res.statusCode).toBe(200)
    expect(res.body).toEqual({ success: true })
    expect(createTransport).not.toHaveBeenCalled()
    expect(sendMail).not.toHaveBeenCalled()
  })
  it('honeypot wins even when the other fields are invalid', async () => {
    const res = makeRes()
    await handler(post({ website: 'x' }), res)
    expect(res.statusCode).toBe(200)
    expect(sendMail).not.toHaveBeenCalled()
  })
  it('whitespace-only website does not trigger the trap', async () => {
    const res = makeRes()
    await handler(post({ ...valid, website: '   ' }), res)
    expect(sendMail).toHaveBeenCalledTimes(1)
  })
})

describe('CLT-WEB-012 contact required fields', () => {
  it.each([
    ['missing name', { ...valid, name: '' }],
    ['whitespace name', { ...valid, name: '   ' }],
    ['missing email', { ...valid, email: '' }],
    ['missing message', { ...valid, message: '' }],
    ['whitespace message', { ...valid, message: ' \n ' }],
    ['empty body', {}],
  ])('%s -> 422, no mail', async (_n, body) => {
    const res = makeRes()
    await handler(post(body), res)
    expect(res.statusCode).toBe(422)
    expect(res.body.success).toBe(false)
    expect(sendMail).not.toHaveBeenCalled()
  })
  it('undefined body does not crash and gives 422', async () => {
    const res = makeRes()
    await handler({ method: 'POST' }, res)
    expect(res.statusCode).toBe(422)
  })
})

describe('CLT-WEB-013 contact email validation', () => {
  it.each(['plain', 'a@b', 'a b@c.com', 'a@b c.com', '@x.com', 'a@.com', 'a@@b.com'])('rejects %s', async (email) => {
    const res = makeRes()
    await handler(post({ ...valid, email }), res)
    expect(res.statusCode).toBe(422)
    expect(sendMail).not.toHaveBeenCalled()
  })
  it.each(['a@b.co', 'first.last+tag@sub.example.com'])('accepts %s', async (email) => {
    const res = makeRes()
    await handler(post({ ...valid, email }), res)
    expect(res.statusCode).toBe(200)
  })
})

describe('CLT-WEB-014 contact mail content', () => {
  it('trims fields and builds subject, replyTo and body', async () => {
    const res = makeRes()
    await handler(post({ name: '  Ayşe  ', email: ' ayse@example.com ', phone: ' 0555 ', message: '  Merhaba  ' }), res)
    expect(res.statusCode).toBe(200)
    const mail = sendMail.mock.calls[0][0]
    expect(mail.subject).toBe('Web sitesi iletişim formu — Ayşe')
    expect(mail.replyTo).toEqual({ name: 'Ayşe', address: 'ayse@example.com' })
    expect(mail.text).toContain('Ad Soyad : Ayşe')
    expect(mail.text).toContain('E-posta  : ayse@example.com')
    expect(mail.text).toContain('Telefon  : 0555')
    expect(mail.text).toContain('Mesaj:\nMerhaba\n')
  })
  it('uses "-" when phone is empty', async () => {
    await handler(post({ ...valid, phone: '' }), makeRes())
    expect(sendMail.mock.calls[0][0].text).toContain('Telefon  : -')
  })
  it('sends from the SMTP user', async () => {
    await handler(post(valid), makeRes())
    expect(sendMail.mock.calls[0][0].from).toContain('<sender@test>')
  })
})

describe('CLT-WEB-015 contact SMTP configuration', () => {
  it('defaults: port 587, secure false, recipient anil@celtikci.av.tr', async () => {
    await handler(post(valid), makeRes())
    const cfg = createTransport.mock.calls[0][0]
    expect(cfg.port).toBe(587)
    expect(cfg.secure).toBe(false)
    expect(cfg.host).toBe('smtp.test')
    expect(cfg.auth).toEqual({ user: 'sender@test', pass: 'x' })
    expect(sendMail.mock.calls[0][0].to).toBe('anil@celtikci.av.tr')
  })
  it('reads port, secure and CONTACT_TO from the environment', async () => {
    process.env.SMTP_PORT = '465'
    process.env.SMTP_SECURE = 'true'
    process.env.CONTACT_TO = 'office@example.com'
    await handler(post(valid), makeRes())
    const cfg = createTransport.mock.calls[0][0]
    expect(cfg.port).toBe(465)
    expect(cfg.secure).toBe(true)
    expect(sendMail.mock.calls[0][0].to).toBe('office@example.com')
  })
  it('SMTP_SECURE other than "true" means false', async () => {
    process.env.SMTP_SECURE = 'TRUE'
    await handler(post(valid), makeRes())
    expect(createTransport.mock.calls[0][0].secure).toBe(false)
  })
})

describe('CLT-WEB-016 contact SMTP failure', () => {
  it('returns 500 with a generic message and does not leak the error', async () => {
    sendMail.mockRejectedValue(new Error('auth failed for sender@test pass=secret'))
    const res = makeRes()
    await handler(post(valid), res)
    expect(res.statusCode).toBe(500)
    expect(res.body.success).toBe(false)
    expect(JSON.stringify(res.body)).not.toContain('secret')
    expect(console.error).toHaveBeenCalled()
  })
  it('createTransport throwing is also handled as 500', async () => {
    createTransport.mockImplementationOnce(() => { throw new Error('boom') })
    const res = makeRes()
    await handler(post(valid), res)
    expect(res.statusCode).toBe(500)
  })
})

describe('CLT-WEB-017 contact non-string input', () => {
  it('rejects object-valued name instead of mailing "[object Object]"', async () => {
    const res = makeRes()
    await handler(post({ ...valid, name: { a: 1 } }), res)
    expect(res.statusCode).toBe(422)
  })
  it('rejects array-valued email', async () => {
    const res = makeRes()
    await handler(post({ ...valid, email: ['a@b.co', 'c@d.co'] }), res)
    expect(res.statusCode).toBe(422)
  })
})

describe('CLT-WEB-018 contact missing SMTP configuration', () => {
  it('does not send a mail from "undefined" when SMTP_USER is unset', async () => {
    delete process.env.SMTP_USER
    const res = makeRes()
    await handler(post(valid), res)
    const sent = sendMail.mock.calls[0]?.[0]
    expect(sent?.from ?? '').not.toContain('undefined')
    expect(res.statusCode).toBe(500)
  })
})

describe('CLT-WEB-026 contact field length limits', () => {
  it.each(Object.entries(MAX_LENGTH))('accepts %s at the limit (%i)', async (field, max) => {
    const value = field === 'email' ? `${'a'.repeat(max - 12)}@example.com` : 'a'.repeat(max)
    const res = makeRes()
    await handler(post({ ...valid, [field]: value }), res)
    expect(res.statusCode).toBe(200)
  })
  it.each(Object.entries(MAX_LENGTH))('rejects %s over the limit (%i) without sending', async (field, max) => {
    const value = field === 'email' ? `${'a'.repeat(max - 11)}@example.com` : 'a'.repeat(max + 1)
    const res = makeRes()
    await handler(post({ ...valid, [field]: value }), res)
    expect(res.statusCode).toBe(422)
    expect(sendMail).not.toHaveBeenCalled()
  })
})

describe('CLT-WEB-027 contact rate limit per IP', () => {
  const from = (ip) => ({ method: 'POST', body: valid, headers: { 'x-forwarded-for': `${ip}, 10.0.0.1` } })
  beforeEach(() => resetRateLimit())
  afterEach(() => { resetRateLimit(); vi.useRealTimers() })

  it('allows the first sends and answers 429 after the limit, without sending', async () => {
    for (let i = 0; i < RATE_LIMIT.max; i++) {
      const res = makeRes()
      await handler(from('203.0.113.5'), res)
      expect(res.statusCode).toBe(200)
    }
    const res = makeRes()
    await handler(from('203.0.113.5'), res)
    expect(res.statusCode).toBe(429)
    expect(res.body.success).toBe(false)
    expect(sendMail).toHaveBeenCalledTimes(RATE_LIMIT.max)
  })
  it('counts each IP separately', async () => {
    for (let i = 0; i <= RATE_LIMIT.max; i++) await handler(from('203.0.113.5'), makeRes())
    const res = makeRes()
    await handler(from('198.51.100.7'), res)
    expect(res.statusCode).toBe(200)
  })
  it('allows sending again after the window passes', async () => {
    vi.useFakeTimers()
    for (let i = 0; i <= RATE_LIMIT.max; i++) await handler(from('203.0.113.5'), makeRes())
    vi.advanceTimersByTime(RATE_LIMIT.windowMs)
    const res = makeRes()
    await handler(from('203.0.113.5'), res)
    expect(res.statusCode).toBe(200)
  })
  it('does not count honeypot hits, so bots still get the fake success', async () => {
    for (let i = 0; i <= RATE_LIMIT.max; i++) {
      const res = makeRes()
      await handler({ ...from('203.0.113.9'), body: { ...valid, website: 'x' } }, res)
      expect(res.statusCode).toBe(200)
    }
  })
  it('does not limit requests without an IP (local runs)', async () => {
    for (let i = 0; i <= RATE_LIMIT.max; i++) {
      const res = makeRes()
      await handler(post(valid), res)
      expect(res.statusCode).toBe(200)
    }
  })
})
