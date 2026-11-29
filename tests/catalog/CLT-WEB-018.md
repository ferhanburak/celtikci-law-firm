---
id: CLT-WEB-018
title: SMTP ayarı eksikken sahte gönderen adresiyle mail gitmiyor
project: celtikci
line: web
type: automated
priority: medium
env: unit
status: passed
needs_fix: true
function: api/contact.js#handler
requirement: FR-006
---

## Amaç

SMTP_USER tanımsızsa gönderen `<undefined>` olur; yanlış yapılandırma sessizce geçer.

## Beklenen

- SMTP_USER yokken gönderen adresi `undefined` içermez
- Yapılandırma eksikse 500 dönülür

## Adımlar

1. SMTP_USER'ı sil ve çağır.

## Sorun

`api/contact.js` 51. satırda `from` `<${process.env.SMTP_USER}>` ile kuruluyor; `SMTP_USER` tanımsızsa `<undefined>` olur ve işlem SMTP sunucusuna kadar gidiyor. Önerilen düzeltme: `SMTP_HOST`/`SMTP_USER`/`SMTP_PASS` eksikse `console.error` ile loglayıp 500 dön.
