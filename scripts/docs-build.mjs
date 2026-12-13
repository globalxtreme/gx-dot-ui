// npm run docs:build
// Menghasilkan semua file turunan dari tiga sumber kebenaran:
// tokens/tokens.json, components/<nama>/, components/registry.json (ditambah teks di content/).
import { mkdirSync, readFileSync, writeFileSync } from 'node:fs';
import { dirname } from 'node:path';
import {
  p, read, readJson, exists, loadTokens, loadRegistry, loadComponent, expandSpec, tokensCss, contrastTable,
  toCssValue, resolveValue, mdToHtml, escapeHtml, slug, shiftHeadings, loadBs5Patterns,
} from './lib.mjs';

const tokens = loadTokens();
const registry = loadRegistry();
const pkg = readJson('package.json');
const manifest = readJson('content', 'index.json');
const components = registry.components.map(loadComponent);
const bs5 = loadBs5Patterns();
const BANNER = 'HASIL BUILD. Jangan diedit manual. Ubah sumbernya lalu jalankan: npm run docs:build';
const VERSIONS = {
  dotui: pkg.version,
  bootstrap: pkg.devDependencies.bootstrap,
  react: pkg.devDependencies.react,
  reactdom: pkg.devDependencies['react-dom'],
  typesreact: pkg.devDependencies['@types/react'],
  typesreactdom: pkg.devDependencies['@types/react-dom'],
  pluginreact: pkg.devDependencies['@vitejs/plugin-react'],
  vite: pkg.devDependencies.vite,
  typescript: pkg.devDependencies.typescript,
  floating: pkg.devDependencies['@floating-ui/dom'],
  icons: registry.icons,
};
const fillVersions = (text) => text.replace(/\{\{(\w+)\}\}/g, (all, key) => VERSIONS[key] ?? all);

function write(path, content) {
  mkdirSync(dirname(p(path)), { recursive: true });
  writeFileSync(p(path), content);
  console.log(`ditulis ${path}`);
}

// ---------- 1. CSS dan indeks ekspor ----------

const css = [
  `/* DoT UI ${pkg.version}. ${BANNER} */`,
  tokensCss(tokens),
  '/* Dasar */',
  read('src', 'base.css'),
  ...components.map((c) => `/* Komponen: ${c.name} (${c.status}, ${c.version}) */\n${c.css}`),
].join('\n');
write('dist/css/dot-ui.css', css);

write(
  'src/index.ts',
  `// ${BANNER}\n` + components.map((c) => `export * from '../${c.path}/${c.component}';`).join('\n') + '\n',
);

// ---------- 2. Bagian yang dibangkitkan dari sumber ----------

const md = (cells) => `| ${cells.join(' | ')} |`;
const cell = (text) => String(text ?? '').replace(/\|/g, '\\|');

function tokensMarkdown() {
  const out = [];
  for (const group of tokens.data.groups) {
    const list = tokens.list.filter((t) => t.group === group.id);
    const hasDark = list.some((t) => t.dark !== undefined);
    out.push(`### ${group.title}`, '', group.description, '');
    out.push(md(['Variabel CSS', hasDark ? 'Nilai light' : 'Nilai', ...(hasDark ? ['Nilai dark'] : []), 'Sumber', 'Catatan']));
    out.push(md(['---', '---', ...(hasDark ? ['---'] : []), '---', '---']));
    for (const t of list) {
      const show = (value, mode) => {
        const cssValue = toCssValue(value, tokens.byRef);
        if (!/^\{[^}]+\}$/.test(String(value))) return `\`${cssValue}\``;
        return `\`${cssValue}\` = \`${resolveValue(t.ref, tokens.byRef, mode)}\``;
      };
      out.push(md([`\`${t.cssVar}\``, show(t.value, 'light'), ...(hasDark ? [t.dark !== undefined ? show(t.dark, 'dark') : 'sama'] : []), t.source, cell(t.note || '')]));
    }
    out.push('');
  }
  out.push('### Rasio kontras', '', 'Dihitung otomatis dari nilai token dengan rumus WCAG 2. Teks biasa minimal 4.5:1. Elemen grafis seperti cincin fokus minimal 3:1.', '');
  out.push(md(['Teks', 'Latar', 'Light', 'Dark', 'Minimal', 'Hasil']), md(['---', '---', '---', '---', '---', '---']));
  for (const row of contrastTable(tokens)) {
    const name = (ref) => `\`${tokens.byRef.get(ref).cssVar}\``;
    out.push(md([name(row.fg), name(row.bg), `${row.light.ratio.toFixed(2)}:1`, `${row.dark.ratio.toFixed(2)}:1`, `${row.min}:1`, row.pass ? 'Lolos' : 'GAGAL']));
  }
  out.push('', '### Pemetaan token DoT UI ke variabel Bootstrap 6', '', 'Bootstrap 6 membaca warnanya dari variabel CSS berawalan `--bs-`. DoT UI mengisi variabel itu dengan token `--xui-`. Hasilnya, semua class Bootstrap otomatis memakai warna dan ukuran GlobalXtreme tanpa menimpa class satu per satu.', '');
  out.push(md(['Variabel Bootstrap 6', 'Token DoT UI', 'Catatan']), md(['---', '---', '---']));
  for (const map of tokens.data.bootstrap) out.push(md([`\`${map.bs}\``, `\`${tokens.byRef.get(map.xui).cssVar}\``, cell(map.note)]));
  out.push('', '### Token dalam bentuk JSON', '', 'File `tokens/tokens.json` adalah sumbernya. Potongan di bawah menunjukkan bentuk satu token.', '', '```json', JSON.stringify({ 'yellow-500': tokens.data.groups[0].tokens['yellow-500'] }, null, 2), '```', '');
  return out.join('\n');
}

function assumptionsMarkdown() {
  const out = [md(['Token', 'Nilai', 'Alasan']), md(['---', '---', '---'])];
  for (const t of tokens.list.filter((x) => x.source === 'KETETAPAN')) {
    out.push(md([`\`${t.cssVar}\``, `\`${cell(toCssValue(t.value, tokens.byRef))}\``, cell(t.note || '')]));
  }
  return out.join('\n');
}

function bs5Markdown() {
  const out = [md(['Bootstrap 5 (dilarang)', 'Bootstrap 6 (pakai ini)', 'Catatan']), md(['---', '---', '---'])];
  for (const rule of bs5) out.push(md([`\`${cell(rule.v5)}\``, `\`${cell(rule.v6)}\``, cell(rule.note)]));
  return out.join('\n');
}

function componentIndexMarkdown() {
  const out = [md(['Komponen', 'React', 'Status', 'Versi', 'Kategori', 'Kegunaan', 'Path']), md(['---', '---', '---', '---', '---', '---', '---'])];
  for (const c of components) {
    const status = c.status === 'deprecated' ? `deprecated, ganti dengan \`${c.replacedBy}\`` : c.status;
    out.push(md([c.title, `\`<${c.component}>\``, status, c.version, c.category, cell(c.summary), `\`${c.path}\``]));
  }
  return out.join('\n');
}

const generated = {
  tokens: tokensMarkdown,
  ketetapan: assumptionsMarkdown,
  bootstrap5: bs5Markdown,
  'indeks-komponen': componentIndexMarkdown,
};
// Penanda <!-- build:nama --> di file content diganti dengan bagian yang dibangkitkan.
const expand = (text) => fillVersions(text).replace(/<!-- build:([\w-]+) -->/g, (all, key) => (generated[key] ? generated[key]() : all));

// ---------- 3. DESIGN_SYSTEM.md ----------

// ---------- Yang Baru: dibangkitkan dari CHANGELOG.md ----------
// CHANGELOG.md adalah satu-satunya sumber. Bagian "Yang Baru" di kedua dokumen tidak ditulis tangan.

const BULAN = ['Januari', 'Februari', 'Maret', 'April', 'Mei', 'Juni', 'Juli', 'Agustus', 'September', 'Oktober', 'November', 'Desember'];
const tanggalIndonesia = (iso) => {
  const [y, m, d] = iso.split('-').map(Number);
  return `${d} ${BULAN[m - 1]} ${y}`;
};

function parseChangelog() {
  const text = read('CHANGELOG.md');
  const releases = [];
  for (const block of text.split(/^(?=## )/m).slice(1)) {
    const head = /^## (\S+) - (\d{4}-\d{2}-\d{2})\s*$/m.exec(block);
    if (!head) throw new Error(`CHANGELOG.md: judul versi harus berbentuk "## X.Y.Z - YYYY-MM-DD". Ditemukan: ${block.split('\n')[0]}`);
    const [intro, ...parts] = block.slice(head[0].length).split(/^(?=### )/m);
    const groups = parts.map((part) => {
      const [first, ...rest] = part.split('\n');
      const body = rest.join('\n').trim();
      return { title: first.replace(/^### /, '').trim(), body, count: (body.match(/^([-*]|\d+\.) /gm) || []).length };
    });
    releases.push({ version: head[1], date: head[2], intro: intro.trim(), groups });
  }
  if (!releases.length) throw new Error('CHANGELOG.md tidak berisi versi.');
  if (releases[0].version !== pkg.version) throw new Error(`CHANGELOG.md: versi teratas (${releases[0].version}) harus sama dengan package.json (${pkg.version}).`);
  return releases;
}

const RELEASE_ICON = {
  Ditambah: 'plus-circle',
  Diubah: 'arrow-up-circle',
  Diperbaiki: 'wrench',
  Deprecated: 'exclamation-triangle',
  Dihapus: 'trash3',
  'Catatan migrasi': 'signpost-2',
};
const releaseId = (version) => `yang-baru-versi-${slug(version)}`;
const releaseMeta = (release) =>
  release.groups.filter((g) => g.title !== 'Catatan migrasi' && g.count).map((g) => `${g.count} ${g.title.toLowerCase()}`).join(' · ');

function changelogMarkdown(releases) {
  return releases
    .map((r, i) => {
      const out = [`### Versi ${r.version}${i === 0 ? ' (terbaru)' : ''}`, '', `Dirilis ${tanggalIndonesia(r.date)}.${releaseMeta(r) ? ` Isi: ${releaseMeta(r)}.` : ''}`, ''];
      if (r.intro) out.push(r.intro, '');
      for (const g of r.groups) out.push(`#### ${g.title}`, '', g.body, '');
      return out.join('\n');
    })
    .join('\n');
}

function changelogHtml(releases) {
  return releases
    .map((r, i) => {
      const badges = [
        i === 0 ? '<span class="badge badge-subtle theme-success">Terbaru</span>' : '',
        r.groups.some((g) => g.title === 'Catatan migrasi') ? '<span class="badge badge-subtle theme-warning">Perlu migrasi</span>' : '',
      ].join('');
      const groups = r.groups
        .map((g) => {
          const icon = RELEASE_ICON[g.title] || 'dot';
          // mdToHtml membuang komentar HTML. Komentar yang ditulis di dalam kode (`<!-- ... -->`) dilindungi dulu supaya tetap tampil.
          const aman = g.body.replace(/`[^`]*`/g, (code) => code.replaceAll('<!--', '\u0001!--'));
          const body = mdToHtml(aman).replaceAll('\u0001', '&lt;').replace(/<(ul|ol)>/g, '<$1 class="xui-release-list">');
          return `<p class="xui-release-label"><i class="bi bi-${icon}" aria-hidden="true"></i>${escapeHtml(g.title)}</p>\n${body}`;
        })
        .join('\n');
      return `<section class="card xui-card doc-release" id="${releaseId(r.version)}" data-search="${escapeHtml(`Versi ${r.version} yang baru changelog`)}"><div class="card-body vstack gap-4">
<div class="xui-release-head"><h2 class="xui-card-title">Versi ${escapeHtml(r.version)}</h2>${badges}<span class="xui-text-muted">${tanggalIndonesia(r.date)}</span><span class="xui-release-meta">${escapeHtml(releaseMeta(r))}</span></div>
${r.intro ? mdToHtml(r.intro).replace(/<p>/g, '<p class="mb-0">') : ''}
${groups}
</div></section>`;
    })
    .join('\n');
}

const releases = parseChangelog();

const sections = manifest.sections.map((section) => {
  if (section.type === 'components') return { ...section, markdown: null };
  if (section.type === 'changelog') {
    const intro = expand(read('content', section.intro));
    return { ...section, markdown: intro, mdBody: expand(shiftHeadings(intro, 2)) + '\n\n' + changelogMarkdown(releases) };
  }
  const body = section.files.map((file) => expand(read('content', file))).join('\n\n');
  const mdBody = section.files.map((file) => expand(shiftHeadings(read('content', file), 2))).join('\n\n');
  return { ...section, markdown: body, mdBody };
});

const mdParts = [
  `<!-- ${BANNER} -->`,
  `# ${tokens.data.meta.name} Design System`,
  '',
  `Versi DoT UI: ${VERSIONS.dotui}. Bootstrap: ${VERSIONS.bootstrap}. React: ${VERSIONS.react}. Vite: ${VERSIONS.vite}. TypeScript: ${VERSIONS.typescript}.`,
  '',
  '## Daftar isi',
  '',
  ...sections.map((s, i) => `${i + 1}. [${s.title}](#${slug(`${i + 1}. ${s.title}`)})`),
  '',
];
sections.forEach((section, index) => {
  mdParts.push(`## ${index + 1}. ${section.title}`, '');
  if (section.type === 'components') {
    mdParts.push(expand(read('content', section.intro)), '');
    for (const c of components) {
      const spec = fillVersions(expandSpec(c)).replace(/^# .*\n/, '');
      mdParts.push(`### ${c.title}`, '', `Status: ${c.status}. Versi: ${c.version}. React: \`<${c.component}>\`. Sumber: \`${c.path}\`.`, '', shiftHeadings(spec, 2).trim(), '');
    }
  } else {
    mdParts.push(section.mdBody.trim(), '');
  }
});
write('docs/DESIGN_SYSTEM.md', mdParts.join('\n'));

// ---------- 4. File referensi untuk skill ----------

const refHeader = (title) => `<!-- ${BANNER} -->\n# ${title}\n\nDoT UI ${VERSIONS.dotui}. Bootstrap ${VERSIONS.bootstrap}.\n\n`;
write('skills/dot-ui/references/tokens.md', refHeader('Referensi token DoT UI') + tokensMarkdown());
write(
  'skills/dot-ui/references/components.md',
  refHeader('Indeks komponen DoT UI') +
    'Baca tabel ini dulu. Untuk detail satu komponen, buka `spec.md` di path komponen itu.\n\n' +
    componentIndexMarkdown() +
    '\n\n## Ringkasan props\n\n' +
    components.map((c) => `### ${c.title} (\`<${c.component}>\`, ${c.status})\n\n${(c.sections.get('Props') || '').trim()}\n`).join('\n'),
);
write('skills/dot-ui/references/bootstrap6.md', refHeader('Referensi Bootstrap 6 untuk DoT UI') + shiftHeadings(expand(read('content', manifest.bootstrap6)), 1));
write(
  'skills/dot-ui/references/recipes.md',
  refHeader('Resep halaman DoT UI') + manifest.recipes.map((file) => shiftHeadings(expand(read('content', file)), 1).trim()).join('\n\n') + '\n',
);

// ---------- 5. design-system.html ----------

const statusTheme = { stable: 'theme-success', draft: 'theme-warning', deprecated: 'theme-danger' };
const renderMd = (text, idPrefix) => mdToHtml(text, { idPrefix }).replace(
  /<div class="doc-code"><button[^>]*>Salin<\/button><pre><code class="lang-html">([\s\S]*?)<\/code><\/pre><\/div>\s*<p>PREVIEW<\/p>/g,
  (all, code) => `<div class="doc-preview">${code.replace(/&lt;/g, '<').replace(/&gt;/g, '>').replace(/&quot;/g, '"').replace(/&amp;/g, '&')}</div>${all.replace(/\s*<p>PREVIEW<\/p>/, '')}`,
);

function tokenSectionHtml() {
  const out = [];
  for (const group of tokens.data.groups) {
    const list = tokens.list.filter((t) => t.group === group.id);
    out.push(`<h3 id="token-${group.id}">${escapeHtml(group.title)}</h3><p>${escapeHtml(group.description)}</p>`);
    if (group.type === 'color' || group.type === 'gradient') {
      out.push('<div class="doc-swatches">');
      for (const t of list) {
        const light = resolveValue(t.ref, tokens.byRef, 'light');
        const dark = t.dark !== undefined ? resolveValue(t.ref, tokens.byRef, 'dark') : null;
        const label = group.type === 'gradient' ? '' : `<span>${escapeHtml(light)}${dark && dark !== light ? ` / ${escapeHtml(dark)}` : ''}</span>`;
        out.push(`<figure class="doc-swatch" data-search="${escapeHtml(t.cssVar)}"><div class="doc-swatch-chip" style="background: var(${t.cssVar})"></div><figcaption><code>${t.cssVar}</code>${label}<small>${escapeHtml(t.source)}${t.note ? '. ' + escapeHtml(t.note) : ''}</small></figcaption></figure>`);
      }
      out.push('</div>');
    } else {
      out.push('<div class="doc-table-wrap"><table class="doc-table"><thead><tr><th scope="col">Variabel CSS</th><th scope="col">Nilai</th><th scope="col">Contoh</th><th scope="col">Sumber</th><th scope="col">Catatan</th></tr></thead><tbody>');
      for (const t of list) {
        let demo = '';
        if (group.id === 'space') demo = `<div class="doc-demo-bar" style="width: var(${t.cssVar})"></div>`;
        if (group.id === 'radius') demo = `<div class="doc-demo-box" style="border-radius: var(${t.cssVar})"></div>`;
        if (group.id === 'shadow') demo = `<div class="doc-demo-box" style="box-shadow: var(${t.cssVar})"></div>`;
        if (group.id === 'font-size') demo = `<span style="font-size: var(${t.cssVar})">Aa</span>`;
        if (group.id === 'font-weight') demo = `<span style="font-weight: var(${t.cssVar})">GlobalXtreme</span>`;
        if (group.id === 'font') demo = `<span style="font-family: var(${t.cssVar})">Committed to better quality</span>`;
        out.push(`<tr><td><code>${t.cssVar}</code></td><td><code>${escapeHtml(toCssValue(t.value, tokens.byRef))}</code></td><td>${demo}</td><td>${escapeHtml(t.source)}</td><td>${escapeHtml(t.note || '')}</td></tr>`);
      }
      out.push('</tbody></table></div>');
    }
  }
  const rest = tokensMarkdown();
  out.push(mdToHtml(rest.slice(rest.indexOf('### Rasio kontras')), { idPrefix: 'token-' }));
  return out.join('\n');
}

// Tab kode HTML dan React. Dipakai komponen dan blok <!-- tabs:mulai --> di file content.
function codeTabs(id, label, htmlCode, reactCode) {
  return `<div class="doc-tabs" data-tabs>
<div class="doc-tablist" role="tablist" aria-label="Kode ${escapeHtml(label)}">
<button type="button" role="tab" id="${id}-tab-html" aria-controls="${id}-panel-html" aria-selected="true">HTML</button>
<button type="button" role="tab" id="${id}-tab-react" aria-controls="${id}-panel-react" aria-selected="false" tabindex="-1">React</button>
</div>
<div role="tabpanel" id="${id}-panel-html" aria-labelledby="${id}-tab-html"><div class="doc-code"><button type="button" class="doc-copy" data-copy>Salin</button><pre><code class="lang-html">${escapeHtml(htmlCode)}</code></pre></div></div>
<div role="tabpanel" id="${id}-panel-react" aria-labelledby="${id}-tab-react" hidden><div class="doc-code"><button type="button" class="doc-copy" data-copy>Salin</button><pre><code class="lang-tsx">${escapeHtml(reactCode)}</code></pre></div></div>
</div>`;
}

// Blok <!-- tabs:mulai --> berisi satu kode html dan satu kode tsx. Di HTML, blok ini menjadi pratinjau hidup lalu tab kode.
function renderWithTabs(markdown, idPrefix) {
  const blocks = [];
  const text = markdown.replace(/<!-- tabs:mulai -->([\s\S]*?)<!-- tabs:selesai -->/g, (all, inner) => {
    const htmlCode = (inner.match(/```html\n([\s\S]*?)```/) || [])[1];
    const reactCode = (inner.match(/```tsx\n([\s\S]*?)```/) || [])[1];
    if (!htmlCode || !reactCode) throw new Error('Blok tabs wajib berisi satu kode html dan satu kode tsx.');
    blocks.push({ htmlCode: htmlCode.trimEnd(), reactCode: reactCode.trimEnd() });
    return `\nDOCTABS${blocks.length - 1}\n`;
  });
  return renderMd(text, idPrefix).replace(/<p>DOCTABS(\d+)<\/p>/g, (all, n) => {
    const { htmlCode, reactCode } = blocks[Number(n)];
    return `<div class="doc-preview">${htmlCode}</div>\n${codeTabs(`${idPrefix}contoh-${n}`, 'contoh', htmlCode, reactCode)}`;
  });
}

function componentHtml(c) {
  const spec = fillVersions(expandSpec(c)).replace(/^# .*\n/, '');
  const withoutCode = spec.replace(/## Kode HTML[\s\S]*?(?=\n## )/, '').replace(/## Kode React\n[\s\S]*?```tsx\n[\s\S]*?```\n/, '');
  const id = `komponen-${c.name}`;
  const deprecated = c.status === 'deprecated' ? `<p class="alert theme-danger">Komponen ini deprecated. Pakai <a href="#komponen-${c.replacedBy}">${c.replacedBy}</a>.</p>` : '';
  return `<section class="doc-component" id="${id}" data-search="${escapeHtml(`${c.title} ${c.component} ${c.name} ${c.category}`)}">
<header class="doc-component-head"><h3>${escapeHtml(c.title)}</h3><span class="badge badge-subtle ${statusTheme[c.status]}">${c.status}</span><span class="badge badge-outline theme-secondary">v${c.version}</span><code>&lt;${c.component}&gt;</code></header>
<p>${escapeHtml(c.summary)}</p>${deprecated}
<div class="doc-preview">${c.example}</div>
${codeTabs(id, c.title, c.example, c.reactCode)}
${mdToHtml(shiftHeadings(withoutCode, 2), { idPrefix: `${id}-` })}
</section>`;
}

const navItems = [];
const mainParts = [];
sections.forEach((section, index) => {
  const id = `bagian-${section.id}`;
  const children = [];
  let body;
  if (section.type === 'components') {
    body = mdToHtml(expand(read('content', section.intro))) + components.map(componentHtml).join('\n');
    for (const c of components) children.push({ href: `#komponen-${c.name}`, label: c.title });
  } else if (section.type === 'changelog') {
    body = mdToHtml(shiftHeadings(section.markdown, 1), { idPrefix: `${section.id}-` }) + `<div class="vstack gap-5">\n${changelogHtml(releases)}\n</div>`;
    releases.forEach((r, i) => children.push({ href: `#${releaseId(r.version)}`, label: `Versi ${r.version}${i === 0 ? ' (terbaru)' : ''}` }));
  } else if (section.id === 'token') {
    const text = section.files.map((file) => fillVersions(read('content', file))).join('\n\n');
    body = mdToHtml(shiftHeadings(text.replace('<!-- build:tokens -->', ''), 1)) + tokenSectionHtml();
    for (const group of tokens.data.groups) children.push({ href: `#token-${group.id}`, label: group.title });
  } else {
    body = renderWithTabs(shiftHeadings(section.markdown, 1), `${section.id}-`);
    for (const match of section.markdown.replace(/```[\s\S]*?```/g, '').matchAll(/^# (.+)$/gm)) children.push({ href: `#${section.id}-${slug(match[1])}`, label: match[1] });
  }
  navItems.push({ href: `#${id}`, label: `${index + 1}. ${section.title}`, children });
  mainParts.push(`<section class="doc-section" id="${id}"><h1>${index + 1}. ${escapeHtml(section.title)}</h1>\n${body}\n</section>`);
});

const nav = navItems
  .map((item) => `<li><a href="${item.href}">${escapeHtml(item.label)}</a>${item.children.length ? '<ul>' + item.children.map((c) => `<li data-search="${escapeHtml(c.label)}"><a href="${c.href}">${escapeHtml(c.label.replace(/`/g, ''))}</a></li>`).join('') + '</ul>' : ''}</li>`)
  .join('\n');

// Dokumen HTML harus berdiri sendiri. Gambar yang dirujuk CSS dari folder assets/ ditanam sebagai data URI.
const MIME = { png: 'image/png', svg: 'image/svg+xml', jpg: 'image/jpeg', webp: 'image/webp' };
const inlineAssets = (text) =>
  text.replace(/url\("\.\.\/\.\.\/(assets\/[^"]+)"\)/g, (all, file) => {
    const type = MIME[file.split('.').pop()];
    return `url("data:${type};base64,${readFileSync(p(file)).toString('base64')}")`;
  });

const cdn = `https://cdn.jsdelivr.net/npm/bootstrap@${VERSIONS.bootstrap}/dist`;
const html = read('scripts', 'html-shell.html')
  .replaceAll('{{BANNER}}', BANNER)
  .replaceAll('{{TITLE}}', `${tokens.data.meta.name} Design System`)
  .replaceAll('{{VERSION}}', VERSIONS.dotui)
  .replaceAll('{{BOOTSTRAP}}', VERSIONS.bootstrap)
  .replaceAll('{{BOOTSTRAP_CSS}}', `${cdn}/css/bootstrap.min.css`)
  .replaceAll('{{BOOTSTRAP_JS}}', `${cdn}/js/bootstrap.bundle.min.js`)
  .replaceAll('{{ICONS_CSS}}', `https://cdn.jsdelivr.net/npm/bootstrap-icons@${VERSIONS.icons}/font/bootstrap-icons.min.css`)
  .replace('{{CSS}}', () => inlineAssets(css) + '\n' + read('scripts', 'html-shell.css'))
  .replace('{{NAV}}', () => nav)
  .replace('{{MAIN}}', () => mainParts.join('\n'));
write('docs/design-system.html', html);

// ---------- 6. Halaman template admin ----------
// Blok kode React pertama di content/pages/<nama>.md disalin ke templates/admin/src/pages/<Nama>.tsx.
// Dengan begitu kode halaman hanya ditulis di satu tempat. Tipe di dalamnya diberi export supaya bisa dipakai data contoh.
if (exists('templates', 'admin', 'halaman.json')) {
  const daftar = readJson('templates', 'admin', 'halaman.json').halaman;
  for (const [nama, file] of Object.entries(daftar)) {
    const blok = read('content', 'pages', `${nama}.md`).match(/```tsx\n([\s\S]*?)```/);
    if (!blok) throw new Error(`content/pages/${nama}.md tidak punya blok kode tsx.`);
    const kode = blok[1].replace(/^type ([A-Z]\w*) =/gm, 'export type $1 =');
    write(`templates/admin/src/pages/${file}.tsx`, `// ${BANNER}\n// Sumber: content/pages/${nama}.md\n${kode}`);
  }
}

console.log(`\ndocs:build selesai. ${components.length} komponen, ${tokens.list.length} token.`);
