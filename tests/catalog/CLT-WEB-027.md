---
id: CLT-WEB-027
title: Aynı IP'den seri gönderim sınırlanıyor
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

Aynı IP adresinden kısa sürede çok sayıda mesaj gönderilmesini yavaşlatmak.

## Beklenen

- Aynı IP'den 10 dakikada ilk 5 gönderim kabul edilir, 6. istek 429 döner ve mail gönderilmez.
- Farklı IP'ler ayrı sayılır.
- 10 dakika geçince aynı IP yeniden gönderebilir.
- Bot tuzağına düşen istekler sayılmaz, botlar yine sahte başarı alır.
- IP bilgisi olmayan istekler (yerel çalıştırma) sınırlanmaz.

## Adımlar

1. `x-forwarded-for` başlığıyla aynı IP'den art arda gönder.
2. Başka bir IP'den ve süre geçtikten sonra tekrar gönder.

## Not

Sayaç her sunucu örneğinin belleğinde tutuluyor. Vercel birden fazla örnek çalıştırabildiği için bu kesin bir sınır değil, tek kaynaktan gelen seri denemeleri yavaşlatır.
