---
id: CLT-WEB-021
title: Dil sağlayıcısı başlangıç dilini doğru seçiyor
project: celtikci
line: web
type: automated
priority: high
env: unit
status: passed
function: src/i18n/LanguageContext.jsx#LanguageProvider
requirement: FR-008
---

## Amaç

Ziyaretçinin dil tercihi korunmalı.

## Beklenen

- Kayıt yoksa `tr`
- Kayıtlı `en` ve `tr` geri yüklenir

## Adımlar

1. localStorage'ı taklit edip sağlayıcıyı render et.
