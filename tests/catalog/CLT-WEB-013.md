---
id: CLT-WEB-013
title: E-posta doğrulaması geçersiz adresleri reddediyor
project: celtikci
line: web
type: automated
priority: high
env: unit
status: passed
function: api/contact.js#handler
requirement: FR-003
---

## Amaç

Geçersiz adrese yanıt verilemez; Reply-To bozulur.

## Beklenen

- `plain`, `a@b`, boşluklu, çift `@` gibi adresler 422
- `a@b.co` ve `first.last+tag@sub.example.com` kabul edilir

## Adımlar

1. Geçerli/geçersiz adres listesiyle çağır.
