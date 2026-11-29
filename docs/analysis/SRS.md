> Otomatik üretildi, kontrol edilmedi.

# Yazılım Gereksinim Belirtimi (SRS) — Celtikci Law Firm web sitesi

ISO/IEC/IEEE 29148'e göre. Gereksinimler kodun bugün yaptığını anlatır; tahminler "(çıkarım)" ile işaretlidir.

## 1. Giriş
- **Amaç:** Büronun tanıtım sitesinin ve iletişim formunun davranışını belirtmek.
- **Kapsam:** React/Vite tek sayfa uygulaması (`src/`) ve Vercel sunucusuz fonksiyonu (`api/contact.js`).
- **Tanımlar:** SMTP: e-posta gönderim protokolü. Honeypot: botların doldurduğu gizli alan. i18n: çok dillilik.

## 2. Genel tanım
- **Ürün:** Av. Anıl Çeltikci'nin hukuk bürosu için iki sayfalı çift dilli (TR/EN) site; form mesajları büro e-postasına gider.
- **Kullanıcı sınıfları:** Ziyaretçi/müvekkil adayı; büro (mesajı alan). Giriş/hesap yok.
- **Kısıtlar:** Vercel dağıtımı; SMTP sunucusu büroya ait; veritabanı yok.
- **Varsayımlar:** SMTP ortam değişkenleri Vercel'de tanımlıdır (çıkarım).

## 3. Fonksiyonel gereksinimler

| ID | Açıklama | Kabul ölçütü | Kaynak | Kartlar |
| --- | --- | --- | --- | --- |
| FR-001 | İletişim ucu yalnızca POST kabul eder. | Diğer metotlar 405 | api/contact.js | CLT-WEB-010 |
| FR-002 | Bot tuzağı dolu gelirse mail gönderilmez, istemciye başarı döner. | 200, mail yok | api/contact.js | CLT-WEB-006, 011 |
| FR-003 | Ad, geçerli e-posta ve mesaj zorunludur; metin olmayan değerler reddedilir. | Eksikte 422; nesne/dizi 422 | api/contact.js | CLT-WEB-003, 007, 012, 013, 017 |
| FR-004 | Geçerli istek büroya, Reply-To ziyaretçi olacak biçimde mail edilir. | `sendMail` doğru alanlarla | api/contact.js | CLT-WEB-001, 005, 009, 014 |
| FR-005 | SMTP ayarı ortam değişkenlerinden okunur (port 587, alıcı varsayılanı anil@celtikci.av.tr). | Varsayılan ve geçersiz kılma | api/contact.js | CLT-WEB-015 |
| FR-006 | Gönderim hatasında 500 ve genel mesaj; yapılandırma eksikse gönderim denenmez. | 500, ayrıntı sızmaz | api/contact.js | CLT-WEB-008, 016, 018 |
| FR-007 | Tüm metinler TR ve EN olarak bulunur. | Aynı anahtarlar, boş yok | src/i18n/translations.js | CLT-WEB-019, 020 |
| FR-008 | Dil localStorage'da saklanır; varsayılan TR. | Geçersiz kayıtta TR | src/i18n/LanguageContext.jsx | CLT-WEB-021, 022, 023 |
| FR-009 | Üst menü ve dil anahtarı sunulur. | Bağlantılar ve aria-pressed | src/components/Header.jsx | CLT-WEB-024 |
| FR-010 | İletişim sayfası formu gönderir ve sonucu gösterir. | Başarı/hata mesajı | src/pages/Contact.jsx | CLT-WEB-001, 025 |
| FR-011 | Ana sayfa tanıtım ve randevu bağlantısı gösterir. | Sayfa açılır | src/pages/Home.jsx | CLT-WEB-002, 004 |
| FR-012 | Rota değişince sayfa en üste kayar. | scrollTo(0,0) | src/components/ScrollToTop.jsx | test yok |

## 4. Fonksiyonel olmayan gereksinimler
- **NFR-001 Güvenlik:** SMTP bilgileri yalnızca ortam değişkenlerinde (SMTP_HOST, SMTP_PORT, SMTP_SECURE, SMTP_USER, SMTP_PASS, CONTACT_TO); hata ayrıntıları istemciye verilmez (CLT-WEB-016).
- **NFR-002 Gizlilik:** Form verisi yalnızca büro e-postasına gider, saklanmaz (çıkarım). Çerez/analitik yoktur; yalnızca `celtikci-lang` localStorage anahtarı.
- **NFR-003 Performans:** Sunucusuz fonksiyon istek başına SMTP bağlantısı açar; hız sınırı yok (çıkarım, risk).
- **NFR-004 Erişilebilirlik:** Etiketli form alanları, `aria-pressed` dil düğmeleri, `html lang` güncellenir. Kontrast ve klavye testi yapılmadı.
- **NFR-005 Yerelleştirme:** TR varsayılan, EN ikinci dil.

## 5. Dış arayüzler
- **UI:** `/` ve `/iletisim`.
- **API:** `POST /api/contact` — gövde `{name,email,phone,message,website}`; yanıt `{success:boolean,error?:string}` (200/405/422/500).
- **Üçüncü taraf:** SMTP sunucusu (nodemailer), Vercel.

## 6. İzlenebilirlik matrisi

| FR | Kartlar | Durum |
| --- | --- | --- |
| FR-001 | CLT-WEB-010 | geçti |
| FR-002 | CLT-WEB-006, 011 | geçti |
| FR-003 | CLT-WEB-003, 007, 012, 013, 017 | **017 başarısız** |
| FR-004 | CLT-WEB-001, 005, 009, 014 | geçti |
| FR-005 | CLT-WEB-015 | geçti |
| FR-006 | CLT-WEB-008, 016, 018 | **018 başarısız** |
| FR-007 | CLT-WEB-019, 020 | geçti |
| FR-008 | CLT-WEB-021, 022, 023 | geçti |
| FR-009 | CLT-WEB-024 | geçti |
| FR-010 | CLT-WEB-001, 025 | geçti (gönderim akışı yalnızca hub'da) |
| FR-011 | CLT-WEB-002, 004 | geçti |
| FR-012 | — | **test yok** |
