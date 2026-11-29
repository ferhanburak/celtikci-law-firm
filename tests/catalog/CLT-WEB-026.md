---
id: CLT-WEB-026
title: İletişim alanlarında uzunluk sınırı var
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

Çok uzun alanlarla gelen istekler mail olarak gönderilmemeli. Sınırlar formdaki `maxLength` değerleriyle aynı.

## Beklenen

- Ad en çok 100, e-posta 254, telefon 30, mesaj 5000 karakter.
- Sınırdaki değer kabul edilir (200).
- Sınırı bir karakter aşan değer 422 döner ve mail gönderilmez.

## Adımlar

1. Her alan için sınırdaki ve sınırı aşan değerle API'yi çağır.
