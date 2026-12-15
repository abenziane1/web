/**
 * Lista los artículos en borrador y los huecos <Pendiente> que debe completar el autor.
 * Uso: npm run check:pending
 */
import fs from "node:fs";
import path from "node:path";

const root = process.cwd();
let total = 0;
const scan = (dir) => {
  for (const e of fs.readdirSync(dir, { withFileTypes: true })) {
    const p = path.join(dir, e.name);
    if (e.isDirectory()) scan(p);
    else if (/\.mdx?$/.test(e.name)) {
      const s = fs.readFileSync(p, "utf8");
      const marks = [...s.matchAll(/<Pendiente>([\s\S]*?)<\/Pendiente>/g)].map((m) => m[1].trim());
      const draft = /^draft: true/m.test(s);
      if (marks.length || draft) {
        console.log(`\n${path.relative(root, p)}${draft ? "  [draft]" : ""}`);
        marks.forEach((m) => console.log(`  - ${m}`));
        total += marks.length;
      }
    }
  }
};
scan(path.join(root, "content"));
console.log(`\nTotal de huecos pendientes: ${total}`);
