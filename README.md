# Kodfuture

**Gelecek bugünden başlar.**

Tek depoda iki bağımsız Next.js uygulaması ve ortak paketler.

- `apps/web`: ana web sitesi
- `apps/lms`: öğrenci öğrenme alanı
- `packages/content-schema`: kurs/modül/ders içerik şemaları

Node.js 22 ve pnpm 10 gerekir. `pnpm install`, ardından `pnpm dev:web` ile ana siteyi başlatın. LMS'i ayrı terminalde `pnpm dev:lms` ile başlatın. İki uygulamayı aynı anda çalıştırmak için LMS komutuna `-- --port 3001` ekleyin.

Bu ilk arayüz iskeletidir. Kimlik doğrulama, Supabase, ön kayıt, ödeme ve gerçek ders erişim kontrolleri henüz eklenmemiştir. Gerçek öğrenci verisi girmeyin.
