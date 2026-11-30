---
id: CLT-WEB-017
title: Metin olmayan alanlar reddediliyor
project: celtikci
line: web
type: automated
priority: medium
env: unit
status: passed
function: api/contact.js#handler
requirement: FR-003
---

## Amaç

JSON gövdesi nesne/dizi taşıyabilir; mail `[object Object]` olarak gitmemeli.

## Beklenen

- Nesne değerli `name` 422 döner
- Dizi değerli `email` 422 döner

## Adımlar

1. Nesne ve dizi değerlerle çağır.
