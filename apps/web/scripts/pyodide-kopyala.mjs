// Tarayıcıda Python (Pyodide) dosyalarını npm paketinden public/pyodide altına kopyalar.
// Dış CDN kullanılmaz; dosyalar Git'e girmez (.gitignore), her derlemede yeniden kopyalanır.
import { cpSync, existsSync, mkdirSync } from "node:fs";
import { createRequire } from "node:module";
import { dirname, join } from "node:path";

const require = createRequire(import.meta.url);
const kaynak = dirname(require.resolve("pyodide/package.json"));
const hedef = join(process.cwd(), "public", "pyodide");
mkdirSync(hedef, { recursive: true });
for (const f of ["pyodide.js", "pyodide.asm.js", "pyodide.asm.wasm", "python_stdlib.zip", "pyodide-lock.json"]) {
  const k = join(kaynak, f);
  if (!existsSync(k)) throw new Error(`pyodide dosyası yok: ${f}`);
  cpSync(k, join(hedef, f));
}
console.log("pyodide →", hedef);
