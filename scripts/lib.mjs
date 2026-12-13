// Fungsi bersama untuk docs-build, ds-check, dan ds-new.
// Tidak ada dependensi luar. Hanya modul bawaan Node.js.
import { readFileSync, existsSync, readdirSync, statSync } from 'node:fs';
import { join, dirname, resolve } from 'node:path';
import { fileURLToPath } from 'node:url';

export const ROOT = join(dirname(fileURLToPath(import.meta.url)), '..');
export const p = (...parts) => join(ROOT, ...parts);
export const read = (...parts) => readFileSync(p(...parts), 'utf8');
export const readJson = (...parts) => JSON.parse(read(...parts));
export const exists = (...parts) => existsSync(p(...parts));

export const REQUIRED_FILES = (entry) => [
  'spec.md',
  `${entry.component}.tsx`,
  `${entry.name}.css`,
  `${entry.name}.example.html`,
];

export const REQUIRED_HEADINGS = [
  'Kegunaan',
  'Kapan dipakai',
  'Kapan tidak dipakai',
  'Anatomi',
  'Varian',
  'Ukuran',
  'State',
  'Kode HTML',
  'Kode React',
  'Props',
  'Aksesibilitas',
  'Contoh benar dan salah',
];

export const REQUIRED_STATES = ['default', 'hover', 'focus', 'active', 'disabled', 'loading', 'error'];
export const STATUSES = ['draft', 'stable', 'deprecated'];

// ---------- Token ----------

export function loadTokens() {
  // Lokasi tokens.json bisa dipindah lewat file opsional dot-ui.config.json di akar repo.
  // Contoh isi: { "tokensFile": "../tokens/tokens.json" }. Dipakai di monorepo.
  const config = exists('dot-ui.config.json') ? readJson('dot-ui.config.json') : {};
  const data = config.tokensFile ? JSON.parse(readFileSync(resolve(ROOT, config.tokensFile), 'utf8')) : readJson('tokens', 'tokens.json');
  const list = [];
  const byRef = new Map();
  for (const group of data.groups) {
    for (const [key, token] of Object.entries(group.tokens)) {
      const shortName = group.prefix ? `${group.prefix}-${key}` : key;
      const item = {
        group: group.id,
        key,
        shortName,
        cssVar: `--xui-${shortName}`,
        ref: group.prefix ? `${group.prefix}.${key}` : key,
        ...token,
      };
      list.push(item);
      byRef.set(item.ref, item);
      byRef.set(shortName, item);
    }
  }
  return { data, list, byRef };
}

// "{color.yellow-500}" menjadi "var(--xui-color-yellow-500)"
export function toCssValue(value, byRef) {
  return String(value).replace(/\{([^}]+)\}/g, (_, ref) => {
    const target = byRef.get(ref);
    if (!target) throw new Error(`Referensi token tidak ditemukan: {${ref}}`);
    return `var(${target.cssVar})`;
  });
}

// Mengikuti referensi sampai mendapat nilai akhir (misalnya hex).
export function resolveValue(ref, byRef, mode = 'light', depth = 0) {
  if (depth > 10) throw new Error(`Referensi token berputar: ${ref}`);
  const token = byRef.get(ref);
  if (!token) throw new Error(`Token tidak ditemukan: ${ref}`);
  const raw = mode === 'dark' && token.dark !== undefined ? token.dark : token.value;
  const match = /^\{([^}]+)\}$/.exec(String(raw));
  return match ? resolveValue(match[1], byRef, mode, depth + 1) : String(raw);
}

export function tokensCss({ data, list, byRef }) {
  const lines = [];
  lines.push('/* HASIL BUILD dari tokens/tokens.json. Jangan diedit manual. Jalankan: npm run docs:build */');
  lines.push(':root, :host {');
  for (const group of data.groups) {
    lines.push(`  /* ${group.title} */`);
    for (const token of list.filter((t) => t.group === group.id)) {
      const light = toCssValue(token.value, byRef);
      const value = token.dark !== undefined && token.dark !== token.value
        ? `light-dark(${light}, ${toCssValue(token.dark, byRef)})`
        : light;
      lines.push(`  ${token.cssVar}: ${value};`);
    }
  }
  lines.push('}');
  lines.push('');
  lines.push('/* Jembatan token DoT UI ke variabel Bootstrap 6 */');
  lines.push(':root, :host {');
  for (const map of data.bootstrap) {
    const target = byRef.get(map.xui);
    if (!target) throw new Error(`Pemetaan Bootstrap menunjuk token yang tidak ada: ${map.xui}`);
    lines.push(`  ${map.bs}: var(${target.cssVar});`);
  }
  lines.push('}');
  return lines.join('\n') + '\n';
}

// ---------- Kontras WCAG ----------

function luminance(hex) {
  const h = hex.replace('#', '');
  const full = h.length === 3 ? h.split('').map((c) => c + c).join('') : h;
  const channel = (i) => {
    const v = parseInt(full.slice(i, i + 2), 16) / 255;
    return v <= 0.03928 ? v / 12.92 : ((v + 0.055) / 1.055) ** 2.4;
  };
  return 0.2126 * channel(0) + 0.7152 * channel(2) + 0.0722 * channel(4);
}

export function contrastRatio(a, b) {
  const [hi, lo] = [luminance(a), luminance(b)].sort((x, y) => y - x);
  return (hi + 0.05) / (lo + 0.05);
}

export function contrastTable({ data, byRef }) {
  return data.contrast.map((pair) => {
    const row = { ...pair };
    for (const mode of ['light', 'dark']) {
      const fg = resolveValue(pair.fg, byRef, mode);
      const bg = resolveValue(pair.bg, byRef, mode);
      row[mode] = { fg, bg, ratio: contrastRatio(fg, bg) };
    }
    row.pass = row.light.ratio >= pair.min && row.dark.ratio >= pair.min;
    return row;
  });
}

// ---------- Registry dan komponen ----------

export function loadRegistry() {
  return readJson('components', 'registry.json');
}

export function componentFolders() {
  return readdirSync(p('components'))
    .filter((name) => statSync(p('components', name)).isDirectory())
    .sort();
}

export function loadComponent(entry) {
  const dir = entry.path;
  const spec = exists(dir, 'spec.md') ? read(dir, 'spec.md') : '';
  const example = exists(dir, `${entry.name}.example.html`) ? read(dir, `${entry.name}.example.html`).trim() : '';
  const css = exists(dir, `${entry.name}.css`) ? read(dir, `${entry.name}.css`) : '';
  const tsx = exists(dir, `${entry.component}.tsx`) ? read(dir, `${entry.component}.tsx`) : '';
  const sections = splitSections(spec);
  const summary = firstParagraph(sections.get('Kegunaan') || '');
  const reactMatch = /```tsx\n([\s\S]*?)```/.exec(sections.get('Kode React') || '');
  return { ...entry, spec, example, css, tsx, sections, summary, reactCode: reactMatch ? reactMatch[1].trim() : '' };
}

// Mengganti penanda di spec.md dengan isi file contoh, supaya kode HTML hanya ditulis di satu tempat.
export function expandSpec(component) {
  return component.spec.replace('<!-- example:html -->', '```html\n' + component.example + '\n```');
}

export function splitSections(markdown) {
  const sections = new Map();
  let current = null;
  let inFence = false;
  for (const line of markdown.split('\n')) {
    if (line.startsWith('```')) inFence = !inFence;
    const heading = !inFence && /^## (.+)$/.exec(line);
    if (heading) {
      current = heading[1].trim();
      sections.set(current, '');
    } else if (current) {
      sections.set(current, sections.get(current) + line + '\n');
    }
  }
  return sections;
}

export function firstParagraph(text) {
  return (text.trim().split(/\n\s*\n/)[0] || '').replace(/\n/g, ' ').trim();
}

export const toPascal = (name) => name.split('-').map((s) => s[0].toUpperCase() + s.slice(1)).join('');

// Menaikkan atau menurunkan tingkat heading markdown, tanpa menyentuh blok kode.
export function shiftHeadings(markdown, by) {
  let inFence = false;
  return markdown
    .split('\n')
    .map((line) => {
      if (line.startsWith('```')) inFence = !inFence;
      if (inFence || !/^#{1,6} /.test(line)) return line;
      return '#'.repeat(by) + line;
    })
    .join('\n');
}

// ---------- Markdown ke HTML (pengubah kecil, cukup untuk dokumen ini) ----------

export const escapeHtml = (s) => String(s).replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;').replace(/"/g, '&quot;');
export const slug = (s) => String(s).toLowerCase().replace(/`/g, '').replace(/[^a-z0-9]+/g, '-').replace(/^-|-$/g, '');

function inline(text) {
  const codes = [];
  let out = text.replace(/`([^`]+)`/g, (_, code) => {
    codes.push(`<code>${escapeHtml(code)}</code>`);
    return `\u0000${codes.length - 1}\u0000`;
  });
  out = escapeHtml(out)
    .replace(/\[([^\]]+)\]\(([^)]+)\)/g, '<a href="$2">$1</a>')
    .replace(/\*\*([^*]+)\*\*/g, '<strong>$1</strong>')
    .replace(/(^|[\s(])\*([^*\s][^*]*)\*/g, '$1<em>$2</em>');
  return out.replace(/\u0000(\d+)\u0000/g, (_, i) => codes[Number(i)]);
}

export function mdToHtml(markdown, { idPrefix = '' } = {}) {
  const lines = markdown.replace(/<!--[\s\S]*?-->/g, '').split('\n');
  const html = [];
  let i = 0;
  const isBlockStart = (l) => /^(#{1,6} |```|\||> |[-*] |\d+\. )/.test(l);
  while (i < lines.length) {
    const line = lines[i];
    if (!line.trim()) { i++; continue; }
    const fence = /^```(\w*)/.exec(line);
    if (fence) {
      const body = [];
      i++;
      while (i < lines.length && !lines[i].startsWith('```')) body.push(lines[i++]);
      i++;
      html.push(`<div class="doc-code"><button type="button" class="doc-copy" data-copy>Salin</button><pre><code class="lang-${fence[1] || 'text'}">${escapeHtml(body.join('\n'))}</code></pre></div>`);
      continue;
    }
    const heading = /^(#{1,6}) (.+)$/.exec(line);
    if (heading) {
      const level = heading[1].length;
      html.push(`<h${level} id="${idPrefix}${slug(heading[2])}">${inline(heading[2])}</h${level}>`);
      i++;
      continue;
    }
    if (line.startsWith('|')) {
      const rows = [];
      while (i < lines.length && lines[i].startsWith('|')) rows.push(lines[i++]);
      const cells = (row) => row.replace(/^\||\|$/g, '').split(/(?<!\\)\|/).map((c) => c.trim().replace(/\\\|/g, '|'));
      const head = cells(rows[0]);
      const body = rows.slice(2).map(cells);
      html.push('<div class="doc-table-wrap"><table class="doc-table"><thead><tr>' + head.map((c) => `<th scope="col">${inline(c)}</th>`).join('') + '</tr></thead><tbody>' + body.map((r) => '<tr>' + r.map((c) => `<td>${inline(c)}</td>`).join('') + '</tr>').join('') + '</tbody></table></div>');
      continue;
    }
    if (line.startsWith('> ')) {
      const body = [];
      while (i < lines.length && lines[i].startsWith('> ')) body.push(lines[i++].slice(2));
      html.push(`<blockquote class="doc-note">${inline(body.join(' '))}</blockquote>`);
      continue;
    }
    const listMatch = /^([-*]|\d+\.) /.exec(line);
    if (listMatch) {
      const ordered = /\d/.test(listMatch[1]);
      const items = [];
      const pattern = ordered ? /^\d+\. / : /^[-*] /;
      while (i < lines.length && (pattern.test(lines[i]) || /^ {2,}\S/.test(lines[i]))) {
        if (pattern.test(lines[i])) items.push(lines[i].replace(pattern, ''));
        else items[items.length - 1] += ' ' + lines[i].trim();
        i++;
      }
      const tag = ordered ? 'ol' : 'ul';
      html.push(`<${tag}>` + items.map((item) => `<li>${inline(item)}</li>`).join('') + `</${tag}>`);
      continue;
    }
    const para = [];
    while (i < lines.length && lines[i].trim() && !isBlockStart(lines[i])) para.push(lines[i++]);
    html.push(`<p>${inline(para.join(' '))}</p>`);
  }
  return html.join('\n');
}

// ---------- Pola Bootstrap 5 yang dilarang ----------

export function loadBs5Patterns() {
  return readJson('content', 'bootstrap5-terlarang.json').map((item) => ({ ...item, regex: new RegExp(item.pattern) }));
}
