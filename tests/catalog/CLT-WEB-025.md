---
id: CLT-WEB-025
title: İletişim sayfası form işaretlemesi doğru
project: celtikci
line: web
type: automated
priority: high
env: unit
status: passed
function: src/pages/Contact.jsx#Contact
requirement: FR-010
---

## Amaç

Form tarayıcı doğrulaması ve bot tuzağı için doğru işaretlemeye bağlı.

## Beklenen

- Ad, e-posta, mesaj `required`; e-posta `type=email`
- Telefon isteğe bağlı
- Bot alanı `aria-hidden`, `tabindex=-1`, `autocomplete=off`
- Başlangıçta başarı/hata mesajı yok

## Adımlar

1. Sayfayı sunucu tarafında render edip HTML'i incele.
