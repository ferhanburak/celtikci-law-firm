# Test raporu: celtikci

> Otomatik üretildi · 2026-11-30

## Özet

Bütün çalışan testler geçti.

| Durum | Sayı |
| --- | --- |
| geçti | 27 |
| **toplam** | **27** |

## Çözülmesi gerekenler

Yok.

## Testler

### CLT-WEB-001

**İletişim formu doğru verilerle gönderiliyor**

- **Durum:** geçti
- **Öncelik:** kritik
- **Ortam:** local

**Amaç**

Ziyaretçinin büroya ulaşmasının ana yolu iletişim formu. Form bozulursa müşteri kaybı olur ve kimse fark etmez.

**Adımlar**

1. Ana sayfayı aç, iletişim bölümüne git.
2. Ad, e-posta ve mesaj alanlarını geçerli verilerle doldur.
3. Gönder'e bas.

### CLT-WEB-002

**Ana sayfa açılıyor**

- **Durum:** geçti
- **Öncelik:** kritik
- **Ortam:** local

**Amaç**

Ana sayfa sitenin giriş noktası. Build veya yönlendirme hatası ilk burada görünür.

**Adımlar**

1. Ana sayfayı aç.

### CLT-WEB-003

**İletişim formu geçersiz veriyi reddediyor**

- **Durum:** geçti
- **Öncelik:** yüksek
- **Ortam:** local

**Amaç**

Eksik veya hatalı bilgiyle gönderim yapılmasını önlemek.

**Adımlar**

1. İletişim sayfasını aç, formu boş gönder.
2. Ad ve mesajı doldur, geçersiz e-posta yazıp gönder.

### CLT-WEB-004

**Canlı site smoke testi**

- **Durum:** geçti
- **Öncelik:** kritik
- **Ortam:** production

**Amaç**

celtikci.av.tr adresinin ayakta olduğunu ve iletişim sayfasının doğrudan açıldığını tam set çalıştırıldığında doğrulamak.

**Adımlar**

1. Canlı ana sayfayı aç.
2. `/iletisim` adresini doğrudan aç.

### CLT-WEB-005

**E-posta fonksiyonu geçerli mesajı gönderiyor**

- **Durum:** geçti
- **Öncelik:** kritik
- **Ortam:** local

**Amaç**

Formdan gelen mesajın doğru içerikle büroya iletildiğini doğrulamak.

**Adımlar**

1. `api/contact.js` fonksiyonunu geçerli verilerle çağır.

### CLT-WEB-006

**Bot tuzağı e-posta göndermiyor**

- **Durum:** geçti
- **Öncelik:** yüksek
- **Ortam:** local

**Amaç**

Gizli alanı dolduran botların büroya spam göndermesini önlemek.

**Adımlar**

1. Fonksiyonu `website` alanı dolu olarak çağır.

### CLT-WEB-007

**E-posta fonksiyonu geçersiz isteği reddediyor**

- **Durum:** geçti
- **Öncelik:** yüksek
- **Ortam:** local

**Amaç**

Tarayıcı doğrulaması atlansa bile eksik veya hatalı verinin e-postaya dönüşmesini önlemek.

**Adımlar**

1. Fonksiyonu GET ile çağır.
2. Eksik ad, geçersiz e-posta, eksik mesaj ve boş gövdeyle çağır.

### CLT-WEB-008

**SMTP hatası güvenli hata mesajı döndürüyor**

- **Durum:** geçti
- **Öncelik:** kritik
- **Ortam:** local

**Amaç**

Mail sunucusu hata verdiğinde ziyaretçinin bilgilendirilmesini ve sunucu ayrıntılarının sızmamasını sağlamak.

**Adımlar**

1. Taklit SMTP gönderimini hata verecek şekilde ayarla.
2. Fonksiyonu geçerli verilerle çağır.

### CLT-WEB-009

**Özel karakterli ad Reply-To adresini bozmuyor**

- **Durum:** geçti
- **Öncelik:** yüksek
- **Ortam:** local

**Amaç**

Büro maili yanıtladığında cevabın formu dolduran ziyaretçiye gitmesini sağlamak.

**Adımlar**

1. Fonksiyonu virgül, e-posta benzeri metin veya tırnak içeren adlarla çağır.

### CLT-WEB-010

**Contact API yalnızca POST kabul ediyor**

- **Durum:** geçti
- **Öncelik:** yüksek
- **Fonksiyon:** `api/contact.js#handler`
- **Gereksinim:** FR-001
- **Ortam:** unit

**Amaç**

İletişim ucu yanlışlıkla GET/PUT ile tetiklenmemeli.

**Beklenen durum**

- GET, PUT, DELETE, OPTIONS ve metodu olmayan istek 405 döner
- `success: false` ve hata mesajı döner
- Mail gönderilmez

**Adımlar**

1. Her metot için handler çağrılır.

### CLT-WEB-011

**Bot tuzağı (website alanı) mail göndermiyor**

- **Durum:** geçti
- **Öncelik:** yüksek
- **Fonksiyon:** `api/contact.js#handler`
- **Gereksinim:** FR-002
- **Ortam:** unit

**Amaç**

Spam botları büro posta kutusunu doldurmamalı.

**Beklenen durum**

- `website` doluysa 200 ve `success: true` döner
- Taşıyıcı oluşturulmaz, mail gönderilmez
- Diğer alanlar geçersiz olsa da tuzak önce çalışır
- Yalnızca boşluktan oluşan `website` tuzağı tetiklemez

**Adımlar**

1. Dolu, geçersiz alanlı ve boşluklu `website` ile çağır.

### CLT-WEB-012

**Zorunlu alanlar eksikse 422 dönüyor**

- **Durum:** geçti
- **Öncelik:** kritik
- **Fonksiyon:** `api/contact.js#handler`
- **Gereksinim:** FR-003
- **Ortam:** unit

**Amaç**

Boş mesajlar mail olarak gitmemeli.

**Beklenen durum**

- Ad, e-posta veya mesaj boş/boşluk ise 422
- Boş gövde ve gövdesiz istek çökmez, 422 döner
- Mail gönderilmez

**Adımlar**

1. Her eksik alan kombinasyonuyla çağır.

### CLT-WEB-013

**E-posta doğrulaması geçersiz adresleri reddediyor**

- **Durum:** geçti
- **Öncelik:** yüksek
- **Fonksiyon:** `api/contact.js#handler`
- **Gereksinim:** FR-003
- **Ortam:** unit

**Amaç**

Geçersiz adrese yanıt verilemez; Reply-To bozulur.

**Beklenen durum**

- `plain`, `a@b`, boşluklu, çift `@` gibi adresler 422
- `a@b.co` ve `first.last+tag@sub.example.com` kabul edilir

**Adımlar**

1. Geçerli/geçersiz adres listesiyle çağır.

### CLT-WEB-014

**Mail içeriği ve başlıkları doğru kuruluyor**

- **Durum:** geçti
- **Öncelik:** yüksek
- **Fonksiyon:** `api/contact.js#handler`
- **Gereksinim:** FR-004
- **Ortam:** unit

**Amaç**

Büronun aldığı mailin doğru ve okunabilir olması gerekir.

**Beklenen durum**

- Alanlar kırpılır
- Konu `Web sitesi iletişim formu — <ad>`
- replyTo ad ve adres ayrı alanlardır
- Telefon boşsa `-` yazılır
- Gönderen SMTP_USER adresidir

**Adımlar**

1. Boşluklu alanlarla çağırıp `sendMail` argümanını incele.

### CLT-WEB-015

**SMTP ayarları ortam değişkenlerinden okunuyor**

- **Durum:** geçti
- **Öncelik:** orta
- **Fonksiyon:** `api/contact.js#handler`
- **Gereksinim:** FR-005
- **Ortam:** unit

**Amaç**

Yanlış port/güvenlik ayarı tüm mailleri düşürür.

**Beklenen durum**

- Varsayılan port 587, secure false, alıcı anil@celtikci.av.tr
- SMTP_PORT, SMTP_SECURE=true, CONTACT_TO okunur
- SMTP_SECURE `true` dışında bir değerse false

**Adımlar**

1. Ortam değişkenlerini değiştirip `createTransport` argümanını incele.

### CLT-WEB-016

**SMTP hatasında 500 ve güvenli mesaj dönüyor**

- **Durum:** geçti
- **Öncelik:** kritik
- **Fonksiyon:** `api/contact.js#handler`
- **Gereksinim:** FR-006
- **Ortam:** unit

**Amaç**

Hata ayrıntıları (kullanıcı/şifre) ziyaretçiye sızmamalı.

**Beklenen durum**

- `sendMail` reddedilirse 500, `success: false`
- Yanıt hata ayrıntısını içermez
- Hata sunucu loguna yazılır
- `createTransport` hata fırlatırsa da 500

**Adımlar**

1. Mock SMTP'yi hata fırlatacak şekilde ayarla.

### CLT-WEB-017

**Metin olmayan alanlar reddediliyor**

- **Durum:** geçti
- **Öncelik:** orta
- **Fonksiyon:** `api/contact.js#handler`
- **Gereksinim:** FR-003
- **Ortam:** unit

**Amaç**

JSON gövdesi nesne/dizi taşıyabilir; mail `[object Object]` olarak gitmemeli.

**Beklenen durum**

- Nesne değerli `name` 422 döner
- Dizi değerli `email` 422 döner

**Adımlar**

1. Nesne ve dizi değerlerle çağır.

### CLT-WEB-018

**SMTP ayarı eksikken sahte gönderen adresiyle mail gitmiyor**

- **Durum:** geçti
- **Öncelik:** orta
- **Fonksiyon:** `api/contact.js#handler`
- **Gereksinim:** FR-006
- **Ortam:** unit

**Amaç**

SMTP_USER tanımsızsa gönderen `<undefined>` olur; yanlış yapılandırma sessizce geçer.

**Beklenen durum**

- SMTP_USER yokken gönderen adresi `undefined` içermez
- Yapılandırma eksikse 500 dönülür

**Adımlar**

1. SMTP_USER'ı sil ve çağır.

### CLT-WEB-019

**TR ve EN çeviri sözlükleri aynı yapıda**

- **Durum:** geçti
- **Öncelik:** orta
- **Fonksiyon:** `src/i18n/translations.js#translations`
- **Gereksinim:** FR-007
- **Ortam:** unit

**Amaç**

Eksik anahtar bir dilde boş/çöken sayfa demektir.

**Beklenen durum**

- Yalnızca `tr` ve `en` vardır
- İki dilin anahtar yapısı ve dizi uzunlukları aynıdır

**Adımlar**

1. İki sözlüğün şeklini karşılaştır.

### CLT-WEB-020

**Çeviri metinlerinde boş değer yok**

- **Durum:** geçti
- **Öncelik:** düşük
- **Fonksiyon:** `src/i18n/translations.js#translations`
- **Gereksinim:** FR-007
- **Ortam:** unit

**Amaç**

Boş metin arayüzde görünmez boşluk bırakır.

**Beklenen durum**

- Her yaprak değer boş olmayan metindir

**Adımlar**

1. Tüm yaprakları gez.

### CLT-WEB-021

**Dil sağlayıcısı başlangıç dilini doğru seçiyor**

- **Durum:** geçti
- **Öncelik:** yüksek
- **Fonksiyon:** `src/i18n/LanguageContext.jsx#LanguageProvider`
- **Gereksinim:** FR-008
- **Ortam:** unit

**Amaç**

Ziyaretçinin dil tercihi korunmalı.

**Beklenen durum**

- Kayıt yoksa `tr`
- Kayıtlı `en` ve `tr` geri yüklenir

**Adımlar**

1. localStorage'ı taklit edip sağlayıcıyı render et.

### CLT-WEB-022

**Geçersiz veya erişilemeyen localStorage'da dil `tr`**

- **Durum:** geçti
- **Öncelik:** orta
- **Fonksiyon:** `src/i18n/LanguageContext.jsx#LanguageProvider`
- **Gereksinim:** FR-008
- **Ortam:** unit

**Amaç**

Gizli modda/kapalı depolamada site çökmemeli.

**Beklenen durum**

- `de`, boş, `EN`, `{}` kayıtları `tr` verir
- `getItem` hata fırlatırsa `tr`

**Adımlar**

1. Geçersiz değerler ve hata fırlatan depolama ile render et.

### CLT-WEB-023

**useLanguage sağlayıcı dışında anlamlı hata veriyor**

- **Durum:** geçti
- **Öncelik:** düşük
- **Fonksiyon:** `src/i18n/LanguageContext.jsx#useLanguage`
- **Gereksinim:** FR-008
- **Ortam:** unit

**Amaç**

Yanlış kurulumda hata erken ve anlaşılır olmalı.

**Beklenen durum**

- Hata mesajı `LanguageProvider` içerir

**Adımlar**

1. Sağlayıcısız render et.

### CLT-WEB-024

**Header gezinme ve dil anahtarı doğru**

- **Durum:** geçti
- **Öncelik:** orta
- **Fonksiyon:** `src/components/Header.jsx#Header`
- **Gereksinim:** FR-009
- **Ortam:** unit

**Amaç**

Gezinme ve dil değişimi sitenin ana kontrolleri.

**Beklenen durum**

- TR ve EN etiketleri gösterilir
- `/` ve `/iletisim` bağlantıları vardır
- Yalnızca aktif dil düğmesi `aria-pressed=true`

**Adımlar**

1. Header'ı iki dilde render et.

### CLT-WEB-025

**İletişim sayfası form işaretlemesi doğru**

- **Durum:** geçti
- **Öncelik:** yüksek
- **Fonksiyon:** `src/pages/Contact.jsx#Contact`
- **Gereksinim:** FR-010
- **Ortam:** unit

**Amaç**

Form tarayıcı doğrulaması ve bot tuzağı için doğru işaretlemeye bağlı.

**Beklenen durum**

- Ad, e-posta, mesaj `required`; e-posta `type=email`
- Telefon isteğe bağlı
- Bot alanı `aria-hidden`, `tabindex=-1`, `autocomplete=off`
- Başlangıçta başarı/hata mesajı yok

**Adımlar**

1. Sayfayı sunucu tarafında render edip HTML'i incele.

### CLT-WEB-026

**İletişim alanlarında uzunluk sınırı var**

- **Durum:** geçti
- **Öncelik:** orta
- **Fonksiyon:** `api/contact.js#handler`
- **Gereksinim:** FR-003
- **Ortam:** unit

**Amaç**

Çok uzun alanlarla gelen istekler mail olarak gönderilmemeli. Sınırlar formdaki `maxLength` değerleriyle aynı.

**Beklenen durum**

- Ad en çok 100, e-posta 254, telefon 30, mesaj 5000 karakter.
- Sınırdaki değer kabul edilir (200).
- Sınırı bir karakter aşan değer 422 döner ve mail gönderilmez.

**Adımlar**

1. Her alan için sınırdaki ve sınırı aşan değerle API'yi çağır.

### CLT-WEB-027

**Aynı IP'den seri gönderim sınırlanıyor**

- **Durum:** geçti
- **Öncelik:** orta
- **Fonksiyon:** `api/contact.js#handler`
- **Gereksinim:** FR-003
- **Ortam:** unit

**Amaç**

Aynı IP adresinden kısa sürede çok sayıda mesaj gönderilmesini yavaşlatmak.

**Beklenen durum**

- Aynı IP'den 10 dakikada ilk 5 gönderim kabul edilir, 6. istek 429 döner ve mail gönderilmez.
- Farklı IP'ler ayrı sayılır.
- 10 dakika geçince aynı IP yeniden gönderebilir.
- Bot tuzağına düşen istekler sayılmaz, botlar yine sahte başarı alır.
- IP bilgisi olmayan istekler (yerel çalıştırma) sınırlanmaz.

**Adımlar**

1. `x-forwarded-for` başlığıyla aynı IP'den art arda gönder.
2. Başka bir IP'den ve süre geçtikten sonra tekrar gönder.
