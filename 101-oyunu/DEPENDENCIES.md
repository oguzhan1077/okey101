# Bağımlılıklar: ne nerede, nasıl güncellenir

## Özet

| Ne | Nerede tanımlı | Not |
|---|---|---|
| Node sürümü (22) | `.nvmrc`, `package.json` → `engines`, `netlify.toml` → `NODE_VERSION` | Üçü birlikte değiştirilmeli |
| Proje paketleri | `package.json` + `package-lock.json` | Tam sürümle sabit (`^` yok) |
| npm davranışı | `.npmrc` | `save-exact=true`, `engine-strict=true` |
| Netlify eklentisi | `package.json` → `@netlify/plugin-nextjs` | Sürümü Netlify değil biz seçiyoruz |

Proje kendi paketlerini `101-oyunu/node_modules` içine kurar; Python'daki `.venv` gerekmez.
Bilgisayarda ortak olan tek şey Node'un kendisi ve aşağıdaki global komut satırı araçları.

## Düzenli kontrol

Takip elle yapılır (otomatik güncelleme PR'ı yok). Ayda bir ya da büyük bir değişiklikten önce çalıştır:

```bash
npm run deps:check     # güncel olmayan paketler + yüksek/kritik açıklar, birlikte
npm run deps:outdated  # yalnızca güncel olmayanlar
npm run deps:audit     # yalnızca yüksek/kritik güvenlik açıkları
```

## Güncelleme adımları

1. Yeni bir branch aç.
2. Paketi tam sürümle yükselt: `npm install paket@X.Y.Z` (`.npmrc` sayesinde tam sürüm yazılır).
3. Doğrula: `npm ci`, `npm run build`, `npm run lint`, `npx tsc --noEmit`.
4. Güvenlik açığı için önce `npm audit fix` dene; **`--force` kullanma** (büyük sürüm atlatır).
   Doğrudan bağımlılıkları açığı kapatan en yakın sürüme elle yükselt.

Node sürümünü değiştirirken `.nvmrc`, `engines` ve `netlify.toml` dosyalarının üçünü birlikte değiştir.

## Global araçlar (bu bilgisayarda, projeye sabit değil)

`npm ls -g --depth=0` ile görülür. 2026-12-06 itibarıyla:

| Araç | Sürüm | Bu projede kullanılıyor mu? |
|---|---|---|
| npm | 11.3.0 | Evet (yerel). Netlify, Node 22 ile gelen npm 10'u kullanır |
| netlify-cli | 23.13.0 | İsteğe bağlı (elle deploy / `netlify dev`) |
| @railway/cli | 4.11.1 | Hayır |
| yarn | 1.22.22 | Hayır (proje npm kullanır) |

Güncelleme: `npm install -g araç@latest`.

## Bekleyen büyük sürüm güncellemeleri

Ayrı ayrı ele alınacak, kod değişikliği gerektirebilir:
Tailwind CSS 3 → 4, ESLint 9 → 10, TypeScript 5 → 7, `@supabase/ssr` 0.6 → 0.12.
