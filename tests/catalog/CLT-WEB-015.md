---
id: CLT-WEB-015
title: SMTP ayarları ortam değişkenlerinden okunuyor
project: celtikci
line: web
type: automated
priority: medium
env: unit
status: passed
function: api/contact.js#handler
requirement: FR-005
---

## Amaç

Yanlış port/güvenlik ayarı tüm mailleri düşürür.

## Beklenen

- Varsayılan port 587, secure false, alıcı anil@celtikci.av.tr
- SMTP_PORT, SMTP_SECURE=true, CONTACT_TO okunur
- SMTP_SECURE `true` dışında bir değerse false

## Adımlar

1. Ortam değişkenlerini değiştirip `createTransport` argümanını incele.
