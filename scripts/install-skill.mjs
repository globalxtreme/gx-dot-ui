#!/usr/bin/env node
// Memasang skill DoT UI dan AGENTS.md ke proyek pemakai.
// Jalankan dari akar proyek pemakai:
//   node node_modules/@globalxtreme/dot-ui/scripts/install-skill.mjs
// Opsi:
//   --lokasi <folder>  Folder yang berisi salinan DoT UI (components/, tokens/). Default: folder paket ini.
import { cpSync, existsSync, mkdirSync, readFileSync, writeFileSync } from 'node:fs';
import { dirname, join, relative, resolve } from 'node:path';
import { fileURLToPath } from 'node:url';

const paket = resolve(dirname(fileURLToPath(import.meta.url)), '..');
const proyek = process.cwd();
const args = process.argv.slice(2);
const indeksLokasi = args.indexOf('--lokasi');
const lokasi = indeksLokasi >= 0 && args[indeksLokasi + 1] ? resolve(proyek, args[indeksLokasi + 1]) : paket;

if (resolve(proyek) === paket) {
  console.error('Jalankan perintah ini dari akar proyek pemakai, bukan dari repo DoT UI.');
  process.exit(1);
}
if (!existsSync(join(lokasi, 'components', 'registry.json'))) {
  console.error(`Folder ${lokasi} tidak berisi components/registry.json. Periksa nilai --lokasi.`);
  process.exit(1);
}

// 1. Salin skill. Salinan lama ditimpa supaya selalu sama dengan versi paket.
const tujuanSkill = join(proyek, 'skills', 'dot-ui');
mkdirSync(dirname(tujuanSkill), { recursive: true });
cpSync(join(paket, 'skills', 'dot-ui'), tujuanSkill, { recursive: true, force: true });
console.log(`disalin ${relative(proyek, tujuanSkill)}`);

// 2. Tulis bagian DoT UI di AGENTS.md. Bagian lama diganti, isi lain tidak disentuh.
const versi = JSON.parse(readFileSync(join(paket, 'package.json'), 'utf8')).version;
const rel = relative(proyek, lokasi).split('\\').join('/') || '.';
const AWAL = '<!-- dot-ui:mulai -->';
const AKHIR = '<!-- dot-ui:selesai -->';
const bagian = [
  AWAL,
  '## DoT UI',
  '',
  `Proyek ini memakai design system DoT UI versi ${versi}.`,
  '',
  '1. Sebelum menulis kode antarmuka, baca `skills/dot-ui/SKILL.md` dan ikuti isinya.',
  `2. Path yang diawali \`components/\` atau \`tokens/\` di dalam skill berarti \`${rel}/components/\` dan \`${rel}/tokens/\` di proyek ini.`,
  '3. Jangan mengedit isi `skills/dot-ui/`. Folder itu disalin dari paket DoT UI dan ditimpa setiap kali DoT UI diperbarui.',
  AKHIR,
].join('\n');

const fileAgents = join(proyek, 'AGENTS.md');
let isi = existsSync(fileAgents) ? readFileSync(fileAgents, 'utf8') : '# AGENTS.md\n\nPetunjuk untuk AI agent yang bekerja di proyek ini.\n';
const mulai = isi.indexOf(AWAL);
const selesai = isi.indexOf(AKHIR);
if (mulai >= 0 && selesai > mulai) isi = isi.slice(0, mulai) + bagian + isi.slice(selesai + AKHIR.length);
else isi = `${isi.trimEnd()}\n\n${bagian}\n`;
writeFileSync(fileAgents, isi);
console.log('ditulis AGENTS.md');
