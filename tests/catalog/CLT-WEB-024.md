---
id: CLT-WEB-024
title: Header gezinme ve dil anahtarı doğru
project: celtikci
line: web
type: automated
priority: medium
env: unit
status: passed
function: src/components/Header.jsx#Header
requirement: FR-009
---

## Amaç

Gezinme ve dil değişimi sitenin ana kontrolleri.

## Beklenen

- TR ve EN etiketleri gösterilir
- `/` ve `/iletisim` bağlantıları vardır
- Yalnızca aktif dil düğmesi `aria-pressed=true`

## Adımlar

1. Header'ı iki dilde render et.
