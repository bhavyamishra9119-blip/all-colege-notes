import fs from 'fs';
import path from 'path';
import os from 'os';
import { execFileSync } from 'child_process';
import { fileURLToPath, pathToFileURL } from 'url';
import katex from 'katex';

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const clientRoot = path.resolve(__dirname, '..');
const publicDir = path.join(clientRoot, 'public');
const unitPdfDir = path.join(publicDir, 'pdfs', 'units');
fs.mkdirSync(unitPdfDir, { recursive: true });

const edgeCandidates = [
  'C:\\Program Files (x86)\\Microsoft\\Edge\\Application\\msedge.exe',
  'C:\\Program Files\\Microsoft\\Edge\\Application\\msedge.exe',
  'C:\\Program Files\\Google\\Chrome\\Application\\chrome.exe'
];
const browserExe = edgeCandidates.find((p) => fs.existsSync(p));
if (!browserExe) {
  console.error('No Chromium/Edge executable found for PDF generation.');
  process.exit(1);
}

const katexCssPath = path.join(clientRoot, 'node_modules', 'katex', 'dist', 'katex.min.css');
const katexCssHref = fs.existsSync(katexCssPath) ? pathToFileURL(katexCssPath).href : '';

const BCA_SUBJECTS = [
  {
    code: 'BCA-C101',
    slug: 'bca-c',
    name: 'Problem Solving using C',
    masterFile: 'BCA_C101_Problem_Solving_C_All_Units_Notes.pdf',
    modulePath: '../src/data/bcaCNotesData.js',
    unitsKey: 'bcaCUnitsData'
  },
  {
    code: 'BCA-C102',
    slug: 'bca-cf',
    name: 'Computer Fundamentals & MS Office',
    masterFile: 'BCA_C102_Computer_Fundamentals_MS_Office_All_Units.pdf',
    modulePath: '../src/data/bcaCFNotesData.js',
    unitsKey: 'bcaCFUnitsData'
  },
  {
    code: 'BCA-C103',
    slug: 'bca-de',
    name: 'Digital Electronics',
    masterFile: 'BCA_C103_Digital_Electronics_All_Units.pdf',
    modulePath: '../src/data/bcaDENotesData.js',
    unitsKey: 'bcaDEUnitsData'
  },
  {
    code: 'BCA-C104',
    slug: 'bca-it',
    name: 'Introduction to Information Technology',
    masterFile: 'BCA_C104_Intro_to_IT_All_Units.pdf',
    modulePath: '../src/data/bcaITNotesData.js',
    unitsKey: 'bcaITUnitsData'
  },
  {
    code: 'BCA-C105',
    slug: 'bca-eng',
    name: 'English',
    masterFile: 'BCA_C105_English_All_Units.pdf',
    modulePath: '../src/data/bcaEngNotesData.js',
    unitsKey: 'bcaEngUnitsData'
  },
  {
    code: 'BCA-C106',
    slug: 'bca-uhv',
    name: 'Universal Human Values',
    masterFile: 'BCA_C106_Universal_Human_Values_All_Units.pdf',
    modulePath: '../src/data/bcaUHVNotesData.js',
    unitsKey: 'bcaUHVUnitsData'
  }
];

function escapeHtml(str) {
  return String(str || '')
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;');
}

function renderInlineMarkdown(text) {
  let out = String(text || '');
  const tokens = [];
  const stash = (html) => {
    const k = `@@PDF_TOK_${tokens.length}@@`;
    tokens.push(html);
    return k;
  };

  out = out.replace(/`([^`\n]+)`/g, (_, c) => stash(`<code class="inl">${escapeHtml(c)}</code>`));
  out = out.replace(/\$\$([\s\S]*?)\$\$/g, (_, m) => {
    try {
      return stash(katex.renderToString(m.trim(), { displayMode: true, throwOnError: false, strict: 'ignore' }));
    } catch {
      return stash(`<code>${escapeHtml(m)}</code>`);
    }
  });
  out = out.replace(/(?<!\\)\$([^\$\n]+?)\$/g, (_, m) => {
    try {
      return stash(katex.renderToString(m.trim(), { displayMode: false, throwOnError: false, strict: 'ignore' }));
    } catch {
      return stash(`<code>${escapeHtml(m)}</code>`);
    }
  });
  out = out.replace(/\\\$/g, '$');
  out = out.replace(/\*\*([^*]+)\*\*/g, '<strong>$1</strong>');
  out = out.replace(/(?<!\*)\*([^*\n]+)\*(?!\*)/g, '<em>$1</em>');

  for (let i = tokens.length - 1; i >= 0; i--) {
    out = out.replace(`@@PDF_TOK_${i}@@`, () => tokens[i]);
  }
  return out;
}

function mdToPrintHtml(mdText) {
  let text = String(mdText || '').replace(/\r\n/g, '\n');

  // Format custom <example ...> blocks neatly
  text = text.replace(
    /<example\s+level="([^"]+)"\s+title="([^"]+)">([\s\S]*?)<\/example>/gi,
    (_, lvl, title, body) => `\n<div class="ex-box lvl-${lvl.toLowerCase()}"><div class="ex-head"><span class="lvl">${lvl.toUpperCase()}</span> ${escapeHtml(title)}</div><div class="ex-body">\n${body.trim()}\n</div></div>\n`
  );

  // Protect raw SVG cards and HTML divs
  const protectedBlocks = [];
  const stashBlock = (html) => {
    const k = `@@PDF_BLK_${protectedBlocks.length}@@`;
    protectedBlocks.push(html);
    return k;
  };

  text = text.replace(/<div class="visual-enrichment-card">[\s\S]*?<\/svg>\s*<\/div>\s*<\/div>/gi, (blk) => stashBlock(blk));
  text = text.replace(/```([a-zA-Z0-9_+-]*)\n([\s\S]*?)```/g, (_, lang, code) =>
    stashBlock(`<pre class="code-blk"><div class="code-lang">${escapeHtml((lang || 'TEXT').toUpperCase())}</div><code>${escapeHtml(code.trimEnd())}</code></pre>`)
  );

  // Markdown tables
  text = text.replace(
    /(?:^|\n)(\|.+\|)\n(\|[\s:\-|]+\|)\n((?:\|.+\|\n?)+)/g,
    (_, hLine, _sep, bLines) => {
      const splitRow = (r) => r.trim().replace(/^\|/, '').replace(/\|$/, '').split('|').map((c) => renderInlineMarkdown(c.trim()));
      const ths = splitRow(hLine).map((h) => `<th>${h}</th>`).join('');
      const trs = bLines.trim().split('\n').filter(Boolean).map((l) => `<tr>${splitRow(l).map((c) => `<td>${c}</td>`).join('')}</tr>`).join('');
      return stashBlock(`<table><thead><tr>${ths}</tr></thead><tbody>${trs}</tbody></table>`);
    }
  );

  // Display math $$...$$ blocks
  text = text.replace(/\$\$([\s\S]*?)\$\$/g, (_, m) => {
    try {
      return stashBlock(`<div class="math-blk">${katex.renderToString(m.trim(), { displayMode: true, throwOnError: false, strict: 'ignore' })}</div>`);
    } catch {
      return stashBlock(`<pre class="code-blk"><code>${escapeHtml(m)}</code></pre>`);
    }
  });

  const lines = text.split('\n');
  const htmlLines = [];
  for (const line of lines) {
    const trimmed = line.trim();
    if (!trimmed) {
      htmlLines.push('');
      continue;
    }
    if (trimmed.startsWith('@@PDF_BLK_') || trimmed.startsWith('<div class="ex-box') || trimmed.startsWith('</div>')) {
      htmlLines.push(trimmed);
      continue;
    }
    if (/^---+$/.test(trimmed)) {
      htmlLines.push('<hr/>');
    } else if (/^####\s+(.+)$/.test(trimmed)) {
      htmlLines.push(`<h4>${renderInlineMarkdown(trimmed.replace(/^####\s+/, ''))}</h4>`);
    } else if (/^###\s+(.+)$/.test(trimmed)) {
      htmlLines.push(`<h3>${renderInlineMarkdown(trimmed.replace(/^###\s+/, ''))}</h3>`);
    } else if (/^##\s+(.+)$/.test(trimmed)) {
      htmlLines.push(`<h2>${renderInlineMarkdown(trimmed.replace(/^##\s+/, ''))}</h2>`);
    } else if (/^#\s+(.+)$/.test(trimmed)) {
      htmlLines.push(`<h1>${renderInlineMarkdown(trimmed.replace(/^#\s+/, ''))}</h1>`);
    } else if (/^>\s?(.*)$/.test(trimmed)) {
      htmlLines.push(`<blockquote>${renderInlineMarkdown(trimmed.replace(/^>\s?/, ''))}</blockquote>`);
    } else if (/^[-*•]\s+(.+)$/.test(trimmed)) {
      htmlLines.push(`<div class="li">• ${renderInlineMarkdown(trimmed.replace(/^[-*•]\s+/, ''))}</div>`);
    } else if (/^\d+\.\s+(.+)$/.test(trimmed)) {
      const num = trimmed.match(/^(\d+\.)/)[1];
      htmlLines.push(`<div class="li"><strong>${num}</strong> ${renderInlineMarkdown(trimmed.replace(/^\d+\.\s+/, ''))}</div>`);
    } else {
      htmlLines.push(`<p>${renderInlineMarkdown(trimmed)}</p>`);
    }
  }

  let finalHtml = htmlLines.join('\n');
  for (let i = protectedBlocks.length - 1; i >= 0; i--) {
    finalHtml = finalHtml.replace(`@@PDF_BLK_${i}@@`, () => protectedBlocks[i]);
  }
  return finalHtml;
}

function buildHtmlDocument(title, subtitle, bodyHtml) {
  return `<!DOCTYPE html>
<html lang="en">
<head>
<meta charset="UTF-8"/>
<title>${escapeHtml(title)}</title>
${katexCssHref ? `<link rel="stylesheet" href="${katexCssHref}"/>` : ''}
<style>
  @page { size: A4; margin: 15mm 14mm; }
  * { box-sizing: border-box; }
  body { font-family: 'Segoe UI', Arial, sans-serif; color: #0f172a; background: #ffffff; line-height: 1.5; font-size: 11.2pt; margin: 0; }
  .cover-bar { border-bottom: 2.5px solid #0284c7; padding-bottom: 10px; margin-bottom: 16px; }
  .cover-brand { font-size: 9pt; font-weight: 800; color: #0284c7; letter-spacing: 0.8px; text-transform: uppercase; }
  .cover-title { font-size: 19pt; font-weight: 900; color: #0f172a; margin: 4px 0 2px; }
  .cover-sub { font-size: 10pt; color: #475569; margin: 0; }
  .unit-banner { margin: 18px 0 10px; padding: 8px 12px; background: #eff6ff; border-left: 4px solid #2563eb; border-radius: 4px; font-weight: 800; font-size: 12.5pt; color: #1e3a8a; page-break-after: avoid; }
  h1 { font-size: 14.5pt; color: #0f172a; border-bottom: 1.5px solid #cbd5e1; padding-bottom: 4px; margin: 16px 0 8px; page-break-after: avoid; }
  h2 { font-size: 12pt; color: #0369a1; margin: 13px 0 6px; page-break-after: avoid; }
  h3 { font-size: 11pt; color: #1e293b; margin: 10px 0 4px; page-break-after: avoid; }
  h4 { font-size: 10.5pt; color: #334155; margin: 8px 0 4px; }
  p, .li { margin: 4px 0; }
  .li { padding-left: 10px; }
  blockquote { margin: 6px 0; padding: 6px 10px; background: #f8fafc; border-left: 3px solid #10b981; font-size: 9.8pt; color: #334155; }
  hr { border: none; border-top: 1px dashed #cbd5e1; margin: 12px 0; }
  code.inl { font-family: Consolas, monospace; font-size: 9.5pt; background: #f1f5f9; color: #0f172a; padding: 1px 4px; border-radius: 3px; border: 1px solid #e2e8f0; }
  pre.code-blk { background: #0f172a; color: #e2e8f0; padding: 9px 11px; border-radius: 6px; font-family: Consolas, monospace; font-size: 8.8pt; line-height: 1.4; white-space: pre-wrap; word-break: break-word; page-break-inside: avoid; margin: 8px 0; }
  .code-lang { font-size: 7.5pt; font-weight: 800; color: #38bdf8; margin-bottom: 4px; letter-spacing: 0.5px; }
  table { width: 100%; border-collapse: collapse; margin: 8px 0 12px; font-size: 9.4pt; page-break-inside: avoid; }
  th { background: #e0f2fe; color: #0c4a6e; text-align: left; padding: 6px 8px; border: 1px solid #bae6fd; font-weight: 800; }
  td { padding: 5px 8px; border: 1px solid #cbd5e1; vertical-align: top; }
  .visual-enrichment-card { margin: 10px 0 12px; border: 1px solid #93c5fd; border-radius: 8px; overflow: hidden; page-break-inside: avoid; background: #0b1220; }
  .visual-card-header { padding: 5px 10px; background: #1e3a8a; color: #ffffff; font-size: 8.5pt; font-weight: 800; }
  .visual-diagram-container { padding: 6px; background: #0b1220; }
  .visual-diagram-container svg { display: block; width: 100%; height: auto; max-height: 230px; }
  .ex-box { margin: 10px 0; border: 1px solid #cbd5e1; border-radius: 6px; overflow: hidden; page-break-inside: avoid; }
  .ex-head { padding: 6px 10px; background: #f1f5f9; font-weight: 800; font-size: 9.8pt; color: #0f172a; border-bottom: 1px solid #cbd5e1; }
  .ex-head .lvl { display: inline-block; padding: 1px 6px; border-radius: 4px; font-size: 7.8pt; background: #0284c7; color: #fff; margin-right: 6px; }
  .ex-box.lvl-medium .ex-head .lvl { background: #d97706; }
  .ex-box.lvl-hard .ex-head .lvl { background: #dc2626; }
  .ex-body { padding: 8px 10px; font-size: 10pt; }
  .math-blk { margin: 8px 0; text-align: center; }
  .page-break { page-break-before: always; }
</style>
</head>
<body>
  <div class="cover-bar">
    <div class="cover-brand">All College Notes • BCA Semester 1 Syllabus-Strict Edition</div>
    <div class="cover-title">${escapeHtml(title)}</div>
    <p class="cover-sub">${escapeHtml(subtitle)}</p>
  </div>
  ${bodyHtml}
</body>
</html>`;
}

const tmpDir = fs.mkdtempSync(path.join(os.tmpdir(), 'acn-bca-pdfs-'));
const userDataDir = path.join(tmpDir, 'edge-profile');

function renderHtmlToPdf(htmlPath, outPdfPath) {
  const fileUrl = pathToFileURL(htmlPath).href;
  execFileSync(
    browserExe,
    [
      '--headless=new',
      '--disable-gpu',
      '--no-sandbox',
      '--no-pdf-header-footer',
      `--user-data-dir=${userDataDir}`,
      `--print-to-pdf=${outPdfPath}`,
      fileUrl
    ],
    { stdio: 'ignore', timeout: 30000 }
  );
}

try {
  let count = 0;
  for (const sub of BCA_SUBJECTS) {
    const mod = await import(sub.modulePath);
    const units = mod[sub.unitsKey] || [];
    const masterSections = [];

    for (const u of units) {
      const unitBody = u.sections
        .map((s) => mdToPrintHtml(s.content))
        .join('\n<hr/>\n');
      const unitHtml = buildHtmlDocument(
        `${sub.code}: ${sub.name} — Unit ${u.unitNum}`,
        `Unit ${u.unitNum}: ${u.title} | All College Notes`,
        `<div class="unit-banner">Unit ${u.unitNum}: ${escapeHtml(u.title)}</div>\n${unitBody}`
      );
      const htmlPath = path.join(tmpDir, `${sub.code}_u${u.unitNum}.html`);
      const outUnitPdf = path.join(unitPdfDir, `${sub.code}_Unit_${u.unitNum}.pdf`);
      fs.writeFileSync(htmlPath, unitHtml, 'utf8');
      renderHtmlToPdf(htmlPath, outUnitPdf);
      count++;
      masterSections.push(`<div class="unit-banner">Unit ${u.unitNum}: ${escapeHtml(u.title)}</div>\n${unitBody}`);
    }

    const masterHtml = buildHtmlDocument(
      `${sub.code}: ${sub.name} — Complete 4-Unit Master Notes`,
      `BCA Semester 1 Complete Notes & Graded Examples | All College Notes`,
      masterSections.join('\n<div class="page-break"></div>\n')
    );
    const masterHtmlPath = path.join(tmpDir, `${sub.code}_master.html`);
    const outMasterPdf = path.join(publicDir, sub.masterFile);
    fs.writeFileSync(masterHtmlPath, masterHtml, 'utf8');
    renderHtmlToPdf(masterHtmlPath, outMasterPdf);
    count++;
    console.log(`Generated 5 PDFs for ${sub.code} (${sub.name})`);
  }
  console.log(`Success: ${count} BCA PDFs written.`);
} finally {
  fs.rmSync(tmpDir, { recursive: true, force: true });
}
