---
id: CLT-WEB-019
title: TR ve EN çeviri sözlükleri aynı yapıda
project: celtikci
line: web
type: automated
priority: medium
env: unit
status: passed
function: src/i18n/translations.js#translations
requirement: FR-007
---

## Amaç

Eksik anahtar bir dilde boş/çöken sayfa demektir.

## Beklenen

- Yalnızca `tr` ve `en` vardır
- İki dilin anahtar yapısı ve dizi uzunlukları aynıdır

## Adımlar

1. İki sözlüğün şeklini karşılaştır.
