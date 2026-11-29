---
id: CLT-WEB-010
title: Contact API yalnızca POST kabul ediyor
project: celtikci
line: web
type: automated
priority: high
env: unit
status: passed
function: api/contact.js#handler
requirement: FR-001
---

## Amaç

İletişim ucu yanlışlıkla GET/PUT ile tetiklenmemeli.

## Beklenen

- GET, PUT, DELETE, OPTIONS ve metodu olmayan istek 405 döner
- `success: false` ve hata mesajı döner
- Mail gönderilmez

## Adımlar

1. Her metot için handler çağrılır.
