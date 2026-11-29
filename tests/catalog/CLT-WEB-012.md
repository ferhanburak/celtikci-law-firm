---
id: CLT-WEB-012
title: Zorunlu alanlar eksikse 422 dönüyor
project: celtikci
line: web
type: automated
priority: critical
env: unit
status: passed
function: api/contact.js#handler
requirement: FR-003
---

## Amaç

Boş mesajlar mail olarak gitmemeli.

## Beklenen

- Ad, e-posta veya mesaj boş/boşluk ise 422
- Boş gövde ve gövdesiz istek çökmez, 422 döner
- Mail gönderilmez

## Adımlar

1. Her eksik alan kombinasyonuyla çağır.
