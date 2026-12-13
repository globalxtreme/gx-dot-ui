// npm run ds:check
// Memeriksa bahwa sumber kebenaran konsisten. Keluar dengan kode 1 jika ada pelanggaran.
import { readdirSync } from 'node:fs';
import {
  p, read, readJson, exists, loadTokens, loadRegistry, componentFolders, loadComponent,
  contrastTable, loadBs5Patterns, REQUIRED_FILES, REQUIRED_HEADINGS, REQUIRED_STATES, STATUSES, tokensCss,
} from './lib.mjs';

const errors = [];
const fail = (rule, message) => errors.push(`[${rule}] ${message}`);

const tokens = loadTokens();
const registry = loadRegistry();
const folders = componentFolders();
const known = new Set(tokens.list.map((t) => t.cssVar));
const bs5 = loadBs5Patterns();

// 1. Token: referensi valid dan pemetaan Bootstrap valid
try { tokensCss(tokens); } catch (error) { fail('token', error.message); }

// 2. Registry cocok dengan isi folder
const names = new Set();
for (const entry of registry.components) {
  if (names.has(entry.name)) fail('registry', `Nama ganda di registry: ${entry.name}`);
  names.add(entry.name);
  if (!folders.includes(entry.name)) fail('registry', `${entry.name} terdaftar tetapi folder components/${entry.name} tidak ada`);
  if (entry.path !== `components/${entry.name}`) fail('registry', `${entry.name}: path harus components/${entry.name}`);
  if (!STATUSES.includes(entry.status)) fail('registry', `${entry.name}: status harus salah satu dari ${STATUSES.join(', ')}`);
  if (!/^\d+\.\d+\.\d+$/.test(entry.version || '')) fail('registry', `${entry.name}: versi harus semver, contoh 1.0.0`);
  if (entry.status === 'deprecated' && !entry.replacedBy) fail('registry', `${entry.name}: komponen deprecated wajib punya replacedBy`);
  if (entry.replacedBy && !registry.components.some((c) => c.name === entry.replacedBy)) fail('registry', `${entry.name}: replacedBy menunjuk komponen yang tidak ada (${entry.replacedBy})`);
}
for (const folder of folders) {
  if (!names.has(folder)) fail('registry', `Folder components/${folder} ada tetapi tidak terdaftar di registry.json`);
}

// 3. Setiap komponen: file wajib, isi spec, token, warna hardcode, sintaks Bootstrap 5
const HEX = /#[0-9a-fA-F]{3,8}\b/g;
const COLOR_FN = /\b(rgba?|hsla?|oklch|oklab|lab|lch)\(/g;
const stripComments = (css) => css.replace(/\/\*[\s\S]*?\*\//g, '');

function checkText(owner, file, text, { isCss }) {
  const body = isCss ? stripComments(text) : text;
  for (const match of body.matchAll(/--xui-[a-z0-9-]+/g)) {
    if (!known.has(match[0])) fail('token', `${owner}/${file}: token ${match[0]} dipakai tetapi tidak terdaftar di tokens.json`);
  }
  body.split('\n').forEach((line, index) => {
    const where = `${owner}/${file}:${index + 1}`;
    if (isCss) {
      if (HEX.test(line) || COLOR_FN.test(line)) fail('warna', `${where}: warna hardcode. Pakai token --xui-. Baris: ${line.trim()}`);
      HEX.lastIndex = 0; COLOR_FN.lastIndex = 0;
      const withoutVars = line.replace(/var\([^)]*\)/g, '');
      if (/(^|[\s:(,-])\d*\.?\d+(px|rem|em)\b/.test(withoutVars) && !/@(media|container)/.test(line)) {
        fail('ukuran', `${where}: ukuran hardcode. Pakai token --xui-. Baris: ${line.trim()}`);
      }
    } else {
      // Di HTML dan TSX, "#id" pada href atau data-bs-target bukan warna.
      const cleaned = line.replace(/(href|data-bs-target|xlink:href|aria-controls|htmlFor|for|id)=["'{`][^"'}`]*["'}`]/g, '');
      if (/style=/.test(cleaned) && (HEX.test(cleaned) || COLOR_FN.test(cleaned))) fail('warna', `${where}: warna hardcode di atribut style`);
      HEX.lastIndex = 0; COLOR_FN.lastIndex = 0;
      if (/["'`:\s]#[0-9a-fA-F]{6}\b/.test(cleaned)) fail('warna', `${where}: warna hex hardcode`);
    }
    for (const rule of bs5) {
      if (rule.regex.test(line)) fail('bootstrap5', `${where}: sintaks Bootstrap 5 (${rule.v5}). Pakai: ${rule.v6}`);
    }
  });
}

for (const entry of registry.components) {
  if (!folders.includes(entry.name)) continue;
  for (const file of REQUIRED_FILES(entry)) {
    if (!exists(entry.path, file)) fail(file === 'spec.md' ? 'spec' : 'file', `${entry.name}: file ${file} tidak ada`);
  }
  const component = loadComponent(entry);
  for (const heading of REQUIRED_HEADINGS) {
    if (!component.sections.has(heading)) fail('spec', `${entry.name}/spec.md: bagian "## ${heading}" tidak ada`);
    else if (!component.sections.get(heading).trim()) fail('spec', `${entry.name}/spec.md: bagian "## ${heading}" kosong`);
  }
  const stateText = (component.sections.get('State') || '').toLowerCase();
  for (const state of REQUIRED_STATES) {
    if (!new RegExp(`\\|\\s*${state}\\s*\\|`).test(stateText)) fail('spec', `${entry.name}/spec.md: tabel State tidak punya baris "${state}"`);
  }
  if (!(component.sections.get('Kode HTML') || '').includes('<!-- example:html -->')) fail('spec', `${entry.name}/spec.md: bagian Kode HTML harus berisi penanda <!-- example:html -->`);
  if (!component.reactCode) fail('spec', `${entry.name}/spec.md: bagian Kode React harus berisi blok kode tsx`);
  if (/\b(TODO|FIXME)\b|\.\.\.\s*$/m.test(component.spec.replace(/```[\s\S]*?```/g, ''))) fail('spec', `${entry.name}/spec.md: masih ada TODO atau "..."`);
  for (const file of readdirSync(p(entry.path))) {
    if (file === 'spec.md') continue;
    checkText(entry.name, file, read(entry.path, file), { isCss: file.endsWith('.css') });
  }
  // Blok kode di spec juga tidak boleh memakai sintaks Bootstrap 5, kecuali di bagian contoh salah.
  const specForBs5 = component.spec.replace(/<!-- salah:mulai -->[\s\S]*?<!-- salah:selesai -->/g, '');
  specForBs5.split('\n').forEach((line, index) => {
    for (const rule of bs5) if (rule.regex.test(line)) fail('bootstrap5', `${entry.name}/spec.md:${index + 1}: sintaks Bootstrap 5 (${rule.v5})`);
  });
}

// 4. Template komponen dan resep halaman juga harus bersih dari Bootstrap 5
const extraFiles = [
  ...readdirSync(p('skills/dot-ui/templates/component')).map((f) => `skills/dot-ui/templates/component/${f}`),
  ...readdirSync(p('content/pages')).map((f) => `content/pages/${f}`),
];
for (const file of extraFiles) {
  const text = read(file).replace(/<!-- salah:mulai -->[\s\S]*?<!-- salah:selesai -->/g, '');
  text.split('\n').forEach((line, index) => {
    for (const rule of bs5) if (rule.regex.test(line)) fail('bootstrap5', `${file}:${index + 1}: sintaks Bootstrap 5 (${rule.v5})`);
  });
}

checkText('src', 'base.css', read('src', 'base.css'), { isCss: true });

// 5. Kontras warna
for (const row of contrastTable(tokens)) {
  for (const mode of ['light', 'dark']) {
    if (row[mode].ratio < row.min) fail('kontras', `${row.fg} di atas ${row.bg} (${mode}) = ${row[mode].ratio.toFixed(2)}:1, minimal ${row.min}:1`);
  }
}

// 6. Versi dikunci persis
const pkg = readJson('package.json');
for (const field of ['dependencies', 'devDependencies', 'peerDependencies']) {
  for (const [name, version] of Object.entries(pkg[field] || {})) {
    if (/^[\^~]|[<>*x]/.test(version) && field !== 'peerDependencies') fail('versi', `${field}.${name} = "${version}". Kunci versi persis tanpa ^ atau ~`);
  }
}
if (pkg.devDependencies?.bootstrap !== registry.bootstrap) fail('versi', `Versi bootstrap di package.json (${pkg.devDependencies?.bootstrap}) berbeda dari registry.json (${registry.bootstrap})`);

if (errors.length) {
  console.error(`ds:check GAGAL. ${errors.length} pelanggaran:\n`);
  for (const error of errors) console.error('  ' + error);
  process.exit(1);
}
console.log(`ds:check LULUS. ${registry.components.length} komponen, ${tokens.list.length} token, ${tokens.data.contrast.length} pasangan kontras.`);
