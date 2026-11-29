---
id: CLT-WEB-023
title: useLanguage sağlayıcı dışında anlamlı hata veriyor
project: celtikci
line: web
type: automated
priority: low
env: unit
status: passed
function: src/i18n/LanguageContext.jsx#useLanguage
requirement: FR-008
---

## Amaç

Yanlış kurulumda hata erken ve anlaşılır olmalı.

## Beklenen

- Hata mesajı `LanguageProvider` içerir

## Adımlar

1. Sağlayıcısız render et.
