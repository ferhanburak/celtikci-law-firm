---
id: CLT-WEB-011
title: Bot tuzağı (website alanı) mail göndermiyor
project: celtikci
line: web
type: automated
priority: high
env: unit
status: passed
function: api/contact.js#handler
requirement: FR-002
---

## Amaç

Spam botları büro posta kutusunu doldurmamalı.

## Beklenen

- `website` doluysa 200 ve `success: true` döner
- Taşıyıcı oluşturulmaz, mail gönderilmez
- Diğer alanlar geçersiz olsa da tuzak önce çalışır
- Yalnızca boşluktan oluşan `website` tuzağı tetiklemez

## Adımlar

1. Dolu, geçersiz alanlı ve boşluklu `website` ile çağır.
