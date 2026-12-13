// npm run ds:new <nama>
// Menyalin kerangka komponen dari skills/dot-ui/templates/component lalu mendaftarkannya ke registry.
import { mkdirSync, readdirSync, writeFileSync } from 'node:fs';
import { p, read, exists, loadRegistry, toPascal } from './lib.mjs';

const name = process.argv[2];
if (!name || !/^[a-z][a-z0-9]*(-[a-z0-9]+)*$/.test(name)) {
  console.error('Pakai: npm run ds:new <nama>\nNama harus huruf kecil dan boleh memakai tanda hubung. Contoh: npm run ds:new date-picker');
  process.exit(1);
}
const registry = loadRegistry();
if (registry.components.some((c) => c.name === name) || exists('components', name)) {
  console.error(`Komponen "${name}" sudah ada. Ubah komponen itu, jangan membuat yang baru.`);
  process.exit(1);
}
const Name = toPascal(name);
const title = name.split('-').map((s) => s[0].toUpperCase() + s.slice(1)).join(' ');
const templateDir = 'skills/dot-ui/templates/component';
mkdirSync(p('components', name), { recursive: true });
const fill = (text) => text.replaceAll('__Name__', Name).replaceAll('__name__', name).replaceAll('__Title__', title);
for (const file of readdirSync(p(templateDir))) {
  writeFileSync(p('components', name, fill(file)), fill(read(templateDir, file)));
  console.log(`dibuat  components/${name}/${fill(file)}`);
}
registry.components.push({ name, component: Name, title, category: 'Lainnya', status: 'draft', version: '0.1.0', path: `components/${name}` });
writeFileSync(p('components', 'registry.json'), JSON.stringify(registry, null, 2) + '\n');
console.log(`terdaftar di components/registry.json dengan status draft\n\nLangkah berikutnya:\n1. Isi components/${name}/spec.md\n2. Tulis ${Name}.tsx, ${name}.css, ${name}.example.html\n3. npm run ds:check\n4. npm run docs:build`);
