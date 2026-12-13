#!/usr/bin/env node
// Membuat proyek aplikasi admin baru dari templates/admin.
// Dari repo DoT UI:      npm run admin:new <folder-tujuan>
// Dari luar repo:        npm exec --package=@globalxtreme/dot-ui -- dot-ui-admin <folder-tujuan>
import { cpSync, existsSync, readdirSync, readFileSync, writeFileSync } from 'node:fs';
import { basename, dirname, join, relative, resolve } from 'node:path';
import { fileURLToPath } from 'node:url';

const paket = resolve(dirname(fileURLToPath(import.meta.url)), '..');
const sumber = join(paket, 'templates', 'admin');
const target = process.argv[2];

if (!target) {
  console.error('Pakai: npm run admin:new <folder-tujuan>\nContoh: npm run admin:new ../helpdesk-admin');
  process.exit(1);
}
const tujuan = resolve(process.env.INIT_CWD ?? process.cwd(), target);
if (existsSync(tujuan) && readdirSync(tujuan).length > 0) {
  console.error(`Folder ${tujuan} sudah ada dan tidak kosong. Pilih folder lain.`);
  process.exit(1);
}

// File khusus repo DoT UI tidak ikut disalin.
const KHUSUS_REPO = new Set(['vite.repo.config.ts', 'tsconfig.repo.json', 'halaman.json', 'node_modules', 'dist']);
cpSync(sumber, tujuan, { recursive: true, filter: (path) => !KHUSUS_REPO.has(basename(path)) });

const versi = JSON.parse(readFileSync(join(paket, 'package.json'), 'utf8')).version;

// package.json: nama proyek mengikuti nama folder, versi DoT UI mengikuti paket ini.
const pkgPath = join(tujuan, 'package.json');
const pkg = JSON.parse(readFileSync(pkgPath, 'utf8'));
pkg.name = basename(tujuan).toLowerCase().replace(/[^a-z0-9-]/g, '-');
pkg.dependencies['@globalxtreme/dot-ui'] = versi;
writeFileSync(pkgPath, JSON.stringify(pkg, null, 2) + '\n');

// Halaman di src/pages sekarang milik proyek baru. Tanda "HASIL BUILD" diganti keterangan asal.
const folderHalaman = join(tujuan, 'src', 'pages');
for (const file of readdirSync(folderHalaman)) {
  const path = join(folderHalaman, file);
  const isi = readFileSync(path, 'utf8').replace(/^\/\/ HASIL BUILD.*\n\/\/ Sumber: .*\n/, `// Disalin dari template admin DoT UI ${versi}. Boleh diubah.\n`);
  writeFileSync(path, isi);
}

const folder = relative(process.env.INIT_CWD ?? process.cwd(), tujuan) || '.';
console.log(`Proyek admin dibuat di ${tujuan}

Langkah berikutnya:
1. cd ${folder}
2. npm install
3. node node_modules/@globalxtreme/dot-ui/scripts/install-skill.mjs
4. npm run dev
5. Buka alamat yang tampil di terminal, biasanya http://localhost:5173`);
