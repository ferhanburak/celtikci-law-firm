---
id: CLT-WEB-022
title: Geçersiz veya erişilemeyen localStorage'da dil `tr`
project: celtikci
line: web
type: automated
priority: medium
env: unit
status: passed
function: src/i18n/LanguageContext.jsx#LanguageProvider
requirement: FR-008
---

## Amaç

Gizli modda/kapalı depolamada site çökmemeli.

## Beklenen

- `de`, boş, `EN`, `{}` kayıtları `tr` verir
- `getItem` hata fırlatırsa `tr`

## Adımlar

1. Geçersiz değerler ve hata fırlatan depolama ile render et.
