> Otomatik üretildi, kontrol edilmedi.

# Yazılım Tasarım Belgesi (SDD) — Celtikci Law Firm web sitesi

IEEE 1016'ya göre.

## 1. Giriş
Statik React uygulaması ve tek bir sunucusuz fonksiyondan oluşan basit bir site. Veritabanı yoktur.

## 2. Mimari

Bağlam diyagramı — kaynak: `vercel.json`, `api/contact.js`. Güvenilirlik: **kesin**.

```mermaid
flowchart LR
  V[Ziyaretçi] --> S[Celtikci web sitesi\nVercel]
  S -->|SMTP| M[(Büro posta sunucusu)]
  M --> B[Büro: anil@celtikci.av.tr]
```

Konteyner diyagramı — kaynak: `package.json`, `vite.config.js`. Güvenilirlik: **kesin**.

```mermaid
flowchart TB
  subgraph Vercel
    SPA[React SPA\nVite, react-router]
    API[api/contact.js\nsunucusuz fonksiyon]
  end
  SPA -->|POST /api/contact JSON| API
  API -->|nodemailer| SMTP[(SMTP)]
```

## 3. Bileşenler

Kaynak: `src/`. Güvenilirlik: **çıkarım** (sınıf diyagramı bileşen ilişkilerini özetler).

- **App:** Rotalar, `LanguageProvider`, `BrowserRouter`.
- **LanguageContext:** dil durumu, localStorage, `t` sözlüğü. Bağımlılık: translations.js.
- **Header / Footer:** gezinme; `useLanguage`.
- **Pages Home, Contact:** ekranlar; Contact `fetch('/api/contact')` çağırır.
- **api/contact.js:** doğrulama + nodemailer.

```mermaid
classDiagram
  App --> LanguageProvider
  App --> Header
  App --> Footer
  App --> Home
  App --> Contact
  Header ..> useLanguage
  Footer ..> useLanguage
  Home ..> useLanguage
  Contact ..> useLanguage
  LanguageProvider --> translations
  Contact ..> ContactHandler : POST /api/contact
  ContactHandler ..> nodemailer
```

## 4. Veri tasarımı
Kalıcı veri yok; Firestore/Supabase kullanılmıyor (`facts.json`). İstemci tarafında tek anahtar: `localStorage['celtikci-lang']` ∈ {tr, en}. Güvenlik kuralı/RLS yok.

```mermaid
erDiagram
  CONTACT_REQUEST {
    string name
    string email
    string phone
    string message
    string website "bot tuzağı"
  }
```
Kaynak: `api/contact.js`. İstek gövdesi şeması; saklanmaz. Güvenilirlik: **kesin**.

## 5. Arayüz tasarımı
| Rota | Açıklama |
| --- | --- |
| `/` | Home |
| `/iletisim` | Contact (form) |
| `POST /api/contact` | Girdi `{name,email,phone?,message,website?}`; çıktı `{success,error?}`; 200, 405, 422, 500 |

`vercel.json`: `/api/` dışındaki tüm yollar `index.html`'e yönlenir.

## 6. Dinamik görünüm

Form gönderimi — kaynak: `Contact.jsx`, `api/contact.js`. Güvenilirlik: **kesin**.

```mermaid
sequenceDiagram
  participant V as Ziyaretçi
  participant C as Contact.jsx
  participant A as api/contact.js
  participant S as SMTP
  V->>C: Formu doldurur
  C->>A: POST JSON
  alt website dolu
    A-->>C: 200 success (mail yok)
  else geçersiz
    A-->>C: 422
  else geçerli
    A->>S: sendMail
    S-->>A: tamam / hata
    A-->>C: 200 veya 500
  end
  C-->>V: başarı / hata mesajı
```

Dil seçimi — kaynak: `LanguageContext.jsx`. Güvenilirlik: **kesin**.

```mermaid
sequenceDiagram
  Ziyaretçi->>Header: EN'e tıklar
  Header->>LanguageProvider: setLang('en')
  LanguageProvider->>localStorage: celtikci-lang=en
  LanguageProvider->>document: html lang=en
```

## 7. Güvenlik tasarımı
- Kimlik doğrulama yok; uç herkese açık.
- Bot koruması yalnızca honeypot; CAPTCHA ve hız sınırı yok.
- SMTP gizli bilgileri yalnızca ortam değişkenleri; hata istemciye genel mesajla döner.
- Reply-To `{name,address}` nesnesi olarak verilir; ad adresi değiştiremez (CLT-WEB-009).
- React çıktıyı kaçışlar; `dangerouslySetInnerHTML` kullanılmıyor (çıkarım, tam tarama yapılmadı).

## 8. Kararlar, riskler ve teknik borç
- **Risk (CLT-WEB-017):** Nesne değerli alanlar `[object Object]` olarak maile girer.
- **Risk (CLT-WEB-018):** SMTP ayarı eksikse `<undefined>` göndericisiyle deneme yapılır.
- **Risk:** Hız sınırı ve uzunluk sınırı yok; spam/posta kutusu doldurma mümkün.
- **Borç:** Kullanılmayan bileşenler (About, Hero, Services, WhyUs, PageHeader, eski Contact, pages/About).
- **Borç:** Etkileşim testleri için jsdom/Testing Library yok; `vitest.config.mjs`'e `esbuild.jsx: 'automatic'` eklendi (JSX testleri için).
- **Karar:** Üçüncü taraf form servisi yerine kendi SMTP'si (kaynak: dosya başı yorumu).
