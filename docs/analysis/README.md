---
analyzed_commit: 512a71a036b908c35172833f8a5d3cb2bdac5128
analyzed_at: 2026-11-29
---

> Otomatik üretildi, kontrol edilmedi.

# Celtikci Law Firm — devir paketi

## Genel bakış
React 18 + Vite tek sayfa uygulaması (TR/EN) ve Vercel sunucusuz iletişim fonksiyonu. Veritabanı yok.

## Lokalde çalıştırma
```
npm install
npm run dev     # http://localhost:5173
npm test        # vitest, test-results/test-hub-unit.json yazar
```
`/api/contact` yerelde Vite ile çalışmaz; `vercel dev` gerekir. Ortam değişkenleri (yalnızca adlar): `SMTP_HOST`, `SMTP_PORT`, `SMTP_SECURE`, `SMTP_USER`, `SMTP_PASS`, `CONTACT_TO` (isteğe bağlı).

## Kod haritası
- `src/App.jsx`, `src/main.jsx` — giriş ve rotalar
- `src/pages/` — Home, Contact (kullanılan); About kullanılmıyor
- `src/components/` — Header, Footer, Logo, ScrollToTop (kullanılan); diğerleri kullanılmıyor
- `src/i18n/` — çeviriler ve dil bağlamı
- `api/contact.js` — e-posta ucu
- `tests/unit/` — birim testleri; `tests/catalog/` — test kartları

## Deploy
Vercel; `vercel.json` SPA yönlendirmesi yapar. Ortam değişkenleri Vercel proje ayarlarından girilir.

## Belgeler
[functions.md](functions.md) · [TEST-REPORT.md](TEST-REPORT.md) · [SRS.md](SRS.md) · [SDD.md](SDD.md)
