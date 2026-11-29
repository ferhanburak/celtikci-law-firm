---
id: CLT-WEB-014
title: Mail içeriği ve başlıkları doğru kuruluyor
project: celtikci
line: web
type: automated
priority: high
env: unit
status: passed
function: api/contact.js#handler
requirement: FR-004
---

## Amaç

Büronun aldığı mailin doğru ve okunabilir olması gerekir.

## Beklenen

- Alanlar kırpılır
- Konu `Web sitesi iletişim formu — <ad>`
- replyTo ad ve adres ayrı alanlardır
- Telefon boşsa `-` yazılır
- Gönderen SMTP_USER adresidir

## Adımlar

1. Boşluklu alanlarla çağırıp `sendMail` argümanını incele.
