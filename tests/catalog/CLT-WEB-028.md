---
id: CLT-WEB-028
title: Sayfalar erişilebilirlik kontrolünden geçiyor
project: celtikci
line: web
type: automated
priority: low
env: local
status: passed
---

## Amaç

Ana sayfa ve iletişim sayfasında WCAG 2.1 AA kurallarına aykırı yeni bir sorun çıkmasını yakalamak (axe ile).

## Beklenen

- `/` ve `/iletisim` sayfalarında ciddi (serious) ya da kritik (critical) yeni bir bulgu yok.
- Bilinen bulgular testi kaldırmaz, raporda not olarak görünür.
- Daha hafif bulgular da yalnızca not olarak yazılır.

## Adımlar

1. Sayfayı aç, başlığın görünmesini bekle.
2. axe taramasını WCAG 2.0/2.1 A ve AA kurallarıyla çalıştır.

## Not

15 Aralık 2026'da bilinen bulgular: alt bilgideki telif satırının ve iletişim formundaki "(opsiyonel)" yazısının renk karşıtlığı düşük. Düzeltildiğinde test-hub'daki `tests/celtikci/local/a11y.spec.mjs` listesinden çıkarılmalı.
