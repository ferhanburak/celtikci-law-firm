> Otomatik üretildi, kontrol edilmedi.

# Fonksiyon envanteri

Risk sırasına göre. "Test yok" olanlar sonraki çalıştırmada ele alınır. CLT-WEB-001…004 tarayıcı (uçtan uca) testleridir ve test-hub deposundadır; CLT-WEB-005…009 test-hub'da e-posta fonksiyonunu çağırır.

## 1. Mesajlaşma ve girdi doğrulama

### api/contact.js — `handler(req, res)`
- **Ne yapar:** İletişim formu verisini doğrular ve SMTP ile büroya e-posta gönderir.
- **Beklenen:** POST dışı 405; `website` doluysa sessiz 200 (bot tuzağı); ad/e-posta/mesaj eksik veya e-posta geçersizse 422; geçerliyse alanlar kırpılıp mail gönderilir (Reply-To ziyaretçi), 200; SMTP hatasında 500 ve genel mesaj; hata ayrıntısı sızmaz. Metin olmayan değerler ve eksik SMTP ayarı reddedilmelidir.
- **Kartlar:** CLT-WEB-005…009 (hub), CLT-WEB-010…018. 017 ve 018 **başarısız** (kod hatası, bkz. TEST-REPORT).
- **Bilinen açıklar (testsiz):** Hız sınırı yok; mesaj/ad uzunluk sınırı yok (Vercel gövde sınırı dışında); ad konuya girer (başlık enjeksiyonunu nodemailer temizler, çıkarım).

### src/pages/Contact.jsx — `Contact`
- **Ne yapar:** Formu `/api/contact`'a JSON olarak gönderir; durum: idle/sending/success/error.
- **Beklenen:** Başarıda form temizlenir ve başarı mesajı; `success:false`, ağ hatası veya JSON olmayan yanıtta hata mesajı; gönderirken buton kapalı; bot alanı gizli.
- **Kartlar:** CLT-WEB-025 (yalnızca işaretleme), 001/003 (hub, tarayıcı). Gönderim akışı için DOM ortamı (jsdom) yok: **test yok**.

## 2. Durum ve yerelleştirme

### src/i18n/LanguageContext.jsx — `LanguageProvider`, `useLanguage`
- **Ne yapar:** Dili (tr/en) localStorage'da saklar, `<html lang>` günceller, çeviri nesnesini sağlar.
- **Beklenen:** Varsayılan tr; geçerli kayıt geri yüklenir; geçersiz/erişilemeyen depolamada tr; sağlayıcı dışında kullanımda hata.
- **Kartlar:** CLT-WEB-021, 022, 023. Dil değişince yazma ve `document.documentElement.lang` (efekt): **test yok** (DOM gerekir).

### src/i18n/translations.js — `translations`
- **Ne yapar:** TR/EN metin sözlüğü.
- **Beklenen:** İki dil aynı yapıda, boş metin yok.
- **Kartlar:** CLT-WEB-019, 020.

## 3. Arayüz mantığı

### src/components/Header.jsx — `Header`, `LanguageSwitch`
- **Ne yapar:** Menü, dil anahtarı, mobil menü aç/kapa.
- **Beklenen:** Etiketler dile göre; aktif dil `aria-pressed`; mobil menü bağlantıya tıklanınca kapanır.
- **Kartlar:** CLT-WEB-024 (render). Etkileşim: **test yok**.

### src/components/ScrollToTop.jsx — `ScrollToTop`
- Yol değişince `window.scrollTo(0,0)`. **Test yok.**

### src/pages/Home.jsx — `Home`; src/components/Footer.jsx — `Footer`; src/components/Logo.jsx — `Logo`
- Çoğunlukla sunum; Home ve Footer çeviri metni gösterir. CLT-WEB-002 (hub) ana sayfayı açar. **Birim testi yok.**

### src/App.jsx — `App`
- Rotalar: `/` Home, `/iletisim` Contact. Kart: CLT-WEB-002, 004 (hub).

## 4. Kullanılmayan kod (çıkarım)
`src/components/{About,Contact,Hero,PageHeader,Services,WhyUs}.jsx` ve `src/pages/About.jsx` hiçbir yerden içe aktarılmıyor (App yalnızca Home ve Contact sayfasını kullanıyor). Eski `components/Contact.jsx` `mailto:` kullanır. Envantere alınmadı.
