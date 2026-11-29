// Celtikci Law Firm — İletişim formu e-posta uç noktası (Vercel Serverless Function)
//
// Üçüncü parti bir form servisine (Formspree, EmailJS vb.) bağımlı değildir,
// bu yüzden günlük/aylık gönderim kotasına takılmaz — kendi e-posta kutunuzun
// (anil@celtikci.av.tr) SMTP sunucusu üzerinden doğrudan gönderir.
//
// Gerekli ortam değişkenleri (Vercel → Project Settings → Environment Variables):
//   SMTP_HOST    — mail sunucunuzun adresi (ör. mail.celtikci.av.tr)
//   SMTP_PORT    — genelde 465 (SSL) ya da 587 (STARTTLS)
//   SMTP_SECURE  — 465 kullanıyorsan "true", 587 kullanıyorsan "false"
//   SMTP_USER    — genelde anil@celtikci.av.tr
//   SMTP_PASS    — o e-posta kutusunun şifresi
//   CONTACT_TO   — (opsiyonel) formun gideceği adres, boşsa anil@celtikci.av.tr kullanılır

import nodemailer from 'nodemailer'

const EMAIL_RE = /^[^\s@]+@[^\s@]+\.[^\s@]+$/
const SEND_ERROR =
  'Mesaj gönderilemedi. Lütfen daha sonra tekrar deneyin veya doğrudan anil@celtikci.av.tr adresine yazın.'

// Form alanları metin olmalı. Nesne veya dizi gelirse null döner; aksi halde
// String() onu maile "[object Object]" olarak yazardı.
function textField(value) {
  if (value === undefined || value === null) return ''
  return typeof value === 'string' ? value.trim() : null
}

// Alan uzunluk sınırları. Formdaki maxLength değerleriyle aynı (src/pages/Contact.jsx).
export const MAX_LENGTH = { name: 100, email: 254, phone: 30, message: 5000 }

// Aynı IP adresinden 10 dakikada en çok 5 gönderim. Sayaç her sunucu örneğinin
// belleğinde tutulur: Vercel aynı anda birden fazla örnek çalıştırabildiği ve
// örnekler yeniden başlayabildiği için bu kesin bir sınır değil, tek kaynaktan
// gelen seri denemeleri yavaşlatır.
export const RATE_LIMIT = { max: 5, windowMs: 10 * 60 * 1000 }
const recentByIp = new Map()

function clientIp(req) {
  const forwarded = req.headers?.['x-forwarded-for']
  const first = Array.isArray(forwarded) ? forwarded[0] : forwarded
  return String(first || req.headers?.['x-real-ip'] || '').split(',')[0].trim()
}

function overRateLimit(ip, now = Date.now()) {
  // IP bilinmiyorsa (yerel çalıştırma, testler) sınır uygulanmaz.
  if (!ip) return false
  if (recentByIp.size > 1000) {
    for (const [key, times] of recentByIp) {
      if (times.every((t) => now - t >= RATE_LIMIT.windowMs)) recentByIp.delete(key)
    }
  }
  const times = (recentByIp.get(ip) ?? []).filter((t) => now - t < RATE_LIMIT.windowMs)
  if (times.length >= RATE_LIMIT.max) {
    recentByIp.set(ip, times)
    return true
  }
  times.push(now)
  recentByIp.set(ip, times)
  return false
}

export function resetRateLimit() {
  recentByIp.clear()
}

export default async function handler(req, res) {
  if (req.method !== 'POST') {
    res.status(405).json({ success: false, error: 'Yalnızca POST istekleri kabul edilir.' })
    return
  }

  const body = req.body || {}
  const website = String(body.website || '').trim()

  // Basit bot tuzağı: gizli alan doluysa sessizce başarı dön, mail gönderme.
  if (website !== '') {
    res.status(200).json({ success: true })
    return
  }

  if (overRateLimit(clientIp(req))) {
    res.status(429).json({ success: false, error: 'Çok fazla deneme. Lütfen birkaç dakika sonra tekrar deneyin.' })
    return
  }

  const name = textField(body.name)
  const email = textField(body.email)
  const phone = textField(body.phone)
  const message = textField(body.message)

  const tooLong =
    name?.length > MAX_LENGTH.name ||
    email?.length > MAX_LENGTH.email ||
    phone?.length > MAX_LENGTH.phone ||
    message?.length > MAX_LENGTH.message

  if (!name || !email || !EMAIL_RE.test(email) || phone === null || !message || tooLong) {
    res.status(422).json({ success: false, error: 'Eksik veya hatalı bilgi.' })
    return
  }

  // SMTP ayarı eksikse gönderimi hiç deneme: gönderen "<undefined>" olurdu.
  const missing = ['SMTP_HOST', 'SMTP_USER', 'SMTP_PASS'].filter((key) => !process.env[key])
  if (missing.length) {
    console.error('contact.js eksik SMTP ayarı:', missing.join(', '))
    res.status(500).json({ success: false, error: SEND_ERROR })
    return
  }

  try {
    const transporter = nodemailer.createTransport({
      host: process.env.SMTP_HOST,
      port: Number(process.env.SMTP_PORT || 587),
      secure: process.env.SMTP_SECURE === 'true',
      auth: {
        user: process.env.SMTP_USER,
        pass: process.env.SMTP_PASS,
      },
    })

    await transporter.sendMail({
      from: `"Celtikci Law Firm Web Sitesi" <${process.env.SMTP_USER}>`,
      to: process.env.CONTACT_TO || 'anil@celtikci.av.tr',
      replyTo: { name, address: email },
      subject: `Web sitesi iletişim formu — ${name}`,
      text:
        `Web sitesi iletişim formundan yeni bir mesaj alındı:\n\n` +
        `Ad Soyad : ${name}\n` +
        `E-posta  : ${email}\n` +
        `Telefon  : ${phone || '-'}\n\n` +
        `Mesaj:\n${message}\n`,
    })

    res.status(200).json({ success: true })
  } catch (err) {
    console.error('contact.js mail gönderim hatası:', err);
    res.status(500).json({ success: false, error: SEND_ERROR })
  }
}
