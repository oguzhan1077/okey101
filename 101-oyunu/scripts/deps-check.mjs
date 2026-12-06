// Bağımlılık kontrolü: güncel olmayan paketleri ve güvenlik açıklarını birlikte gösterir.
// Kullanım: npm run deps:check
// Çıkış kodu: yüksek/kritik açık varsa 1, yoksa 0 (güncel olmayan paketler hata sayılmaz).
import { spawnSync } from "node:child_process";

function run(title, args) {
  console.log(`\n=== ${title} (npm ${args.join(" ")}) ===\n`);
  const r = spawnSync("npm", args, { stdio: "inherit", shell: true });
  return r.status ?? 1;
}

const outdated = run("Güncel olmayan paketler", ["outdated"]);
if (outdated === 0) console.log("Tüm paketler güncel.");

const audit = run("Güvenlik açıkları (yüksek ve kritik)", ["audit", "--audit-level=high"]);

console.log("\n=== Özet ===");
console.log(outdated === 0 ? "- Güncelleme bekleyen paket yok." : "- Güncelleme bekleyen paketler var (yukarıdaki tablo).");
console.log(audit === 0 ? "- Yüksek/kritik açık yok." : "- Yüksek/kritik açık VAR: npm audit ile ayrıntıya bakın.");
process.exit(audit === 0 ? 0 : 1);
