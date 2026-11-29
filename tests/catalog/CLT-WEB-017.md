---
id: CLT-WEB-017
title: Metin olmayan alanlar reddediliyor
project: celtikci
line: web
type: automated
priority: medium
env: unit
status: passed
needs_fix: true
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

## Sorun

`api/contact.js` 27-30. satırlarda alanlar `String(body.x || '')` ile çevriliyor. Nesne değerli `name` `[object Object]` olarak kabul edilip konuya ve gövdeye yazılıyor (200 dönüyor). Önerilen düzeltme: `typeof body.name !== 'string'` (ve diğer alanlar için) ise 422 dön.
