---
id: CLT-WEB-016
title: SMTP hatasında 500 ve güvenli mesaj dönüyor
project: celtikci
line: web
type: automated
priority: critical
env: unit
status: passed
function: api/contact.js#handler
requirement: FR-006
---

## Amaç

Hata ayrıntıları (kullanıcı/şifre) ziyaretçiye sızmamalı.

## Beklenen

- `sendMail` reddedilirse 500, `success: false`
- Yanıt hata ayrıntısını içermez
- Hata sunucu loguna yazılır
- `createTransport` hata fırlatırsa da 500

## Adımlar

1. Mock SMTP'yi hata fırlatacak şekilde ayarla.
