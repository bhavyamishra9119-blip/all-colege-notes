import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const clientRoot = path.resolve(__dirname, '..');
const contentRoot = path.join(clientRoot, 'src', 'content');

const UNSUBSCRIPTED_SVG_RE = /\b(Vs|VL|IL|Rs|Rp|Vth|Rth|RL|RN|Isc|Voc|Vrms|Irms|Vavg|Iavg|Pmax|Req|Ceq|Leq|Zeq|XL|XC)\b|\b(Is|IN)\b(?=\s*(?:[=·+\-*/(),]|$))/;

function walk(dir, ext) {
  const out = [];
  for (const entry of fs.readdirSync(dir, { withFileTypes: true })) {
    const full = path.join(dir, entry.name);
    if (entry.isDirectory()) out.push(...walk(full, ext));
    else if (full.endsWith(ext)) out.push(full);
  }
  return out;
}

const errors = [];
let filesChecked = 0;

// 1. Audit all Markdown unit files for unsubscripted SVG labels, raw ^ in SVG <text>, and \\, spacing bugs
for (const mdFile of walk(contentRoot, '.md')) {
  filesChecked++;
  const rel = path.relative(clientRoot, mdFile);
  const lines = fs.readFileSync(mdFile, 'utf8').split(/\r?\n/);
  let inCodeFence = false;

  lines.forEach((line, idx) => {
    const lineNo = idx + 1;
    if (/^\s*```/.test(line)) {
      inCodeFence = !inCodeFence;
      return;
    }
    if (inCodeFence) return;

    if (/<text\b/.test(line)) {
      const stripped = line
        .replace(/<\/?text[^>]*>/g, '')
        .replace(/<tspan[^>]*>([^<]*)<\/tspan>/g, '_$1');
      const unsub = stripped.match(UNSUBSCRIPTED_SVG_RE);
      if (unsub) {
        errors.push(`${rel}:${lineNo} unsubscripted SVG variable "${unsub[1]}"`);
      }
      if (/\^/.test(stripped)) {
        errors.push(`${rel}:${lineNo} raw caret "^" inside SVG <text>`);
      }
    }

    if (/\\\\,/.test(line)) {
      errors.push(`${rel}:${lineNo} double-escaped "\\\\," inside Markdown`);
    }
  });
  // BEEE Unit 1 requires explicit circuit/step diagrams inside every <example> and <derivation> (never generic fallback)
  if (/content[\\/]beee[\\/]u1-s\d+\.md$/.test(rel)) {
    const fullText = lines.join('\n');
    const blocks = [...fullText.matchAll(/<(example|derivation)\b[^>]*>([\s\S]*?)<\/\1>/gi)];
    for (const blk of blocks) {
      if (!/<(?:svg|step-diagrams)\b/i.test(blk[2])) {
        errors.push(`${rel} has <${blk[1]}> missing explicit <svg> or <step-diagrams>`);
      }
    }
  }

  // Validate <step-diagrams> blocks contain balanced <step> and <svg> elements
  const fullMd = lines.join('\n');
  for (const sdMatch of fullMd.matchAll(/<step-diagrams\b[^>]*>([\s\S]*?)<\/step-diagrams>/gi)) {
    const steps = [...sdMatch[1].matchAll(/<step\b[^>]*>([\s\S]*?)<\/step>/gi)];
    if (steps.length === 0) {
      errors.push(`${rel} has empty <step-diagrams> without <step> children`);
    }
    for (const st of steps) {
      const svgOpen = (st[1].match(/<svg\b/gi) || []).length;
      const svgClose = (st[1].match(/<\/svg>/gi) || []).length;
      if (svgOpen === 0 || svgOpen !== svgClose) {
        errors.push(`${rel} has <step> with unbalanced or missing <svg> (${svgOpen}/${svgClose})`);
      }
    }
  }
}

// 2. Audit HandwrittenDiagram.jsx & SmartDiagramRenderer.jsx for raw ^ or unsubscripted engineering vars inside SVG <text>
for (const jsxRel of ['src/components/HandwrittenDiagram.jsx', 'src/components/SmartDiagramRenderer.jsx']) {
  const full = path.join(clientRoot, jsxRel);
  filesChecked++;
  const lines = fs.readFileSync(full, 'utf8').split(/\r?\n/);
  lines.forEach((line, idx) => {
    const lineNo = idx + 1;
    if (/<text\b/.test(line)) {
      const textOnly = line
        .replace(/<tspan[^>]*>([^<]*)<\/tspan>/g, '_$1')
        .replace(/<[^>]+>/g, '')
        .replace(/\{[^}]+\}/g, '');
      if (/\^/.test(textOnly)) {
        errors.push(`${jsxRel}:${lineNo} raw caret "^" inside SVG <text>`);
      }
      const unsub = textOnly.match(UNSUBSCRIPTED_SVG_RE);
      if (unsub) {
        errors.push(`${jsxRel}:${lineNo} unsubscripted SVG variable "${unsub[1]}"`);
      }
    }
  });
}

// 3. Static Diagram Hygiene Lint across all Markdown unit files (viewBox, raw HTML sub/sup in <svg>, raw LaTeX in SVG/Mermaid)
for (const mdFile of walk(contentRoot, '.md')) {
  const rel = path.relative(clientRoot, mdFile);
  const raw = fs.readFileSync(mdFile, 'utf8');
  let svgIdx = 0;
  for (const m of raw.matchAll(/<svg\b[\s\S]*?<\/svg>/gi)) {
    svgIdx++;
    const svg = m[0];
    if (!/viewBox\s*=/i.test(svg)) {
      errors.push(`${rel} <svg #${svgIdx}> missing viewBox attribute`);
    }
    if (/<(?:sub|sup)\b/i.test(svg)) {
      errors.push(`${rel} <svg #${svgIdx}> contains raw HTML <sub>/<sup> inside <svg> (use <tspan>)`);
    }
    if (/\$(?=[^$\n]*[\\_^={}])[^$\n]+\$/.test(svg)) {
      errors.push(`${rel} <svg #${svgIdx}> contains unrendered LaTeX $...$ math`);
    }
  }
  let merIdx = 0;
  for (const m of raw.matchAll(/```mermaid\b[\s\S]*?```/gi)) {
    merIdx++;
    if (/\$(?=[^$\n]*[\\_^={}])[^$\n]+\$/.test(m[0])) {
      errors.push(`${rel} mermaid #${merIdx} contains raw LaTeX $...$ delimiter`);
    }
    const badTwoHyphen = m[0].split('\n').some((ln) => /\s--\s/.test(ln) && !/-->|---/.test(ln));
    if (badTwoHyphen) {
      errors.push(`${rel} mermaid #${merIdx} contains illegal two-hyphen edge "--" (use "---" or "-->")`);
    }
    if (/\|"[^"\n]*"\|/.test(m[0])) {
      errors.push(`${rel} mermaid #${merIdx} contains quoted edge label |"..."| (use unquoted |label| to avoid Mermaid STR error)`);
    }
    if (/<-->\|/.test(m[0])) {
      errors.push(`${rel} mermaid #${merIdx} contains <-->|...| (use ---|...| or -->|...|; Mermaid rejects piped labels on <-->)`);
    }
  }
  if (/(?:Ã.|ðŸ|â€|\uFFFD)/.test(raw)) {
    errors.push(`${rel} contains UTF-8 mojibake characters`);
  }

  // 4. Permanent Content Integrity Gate (Zero PDF extraction artifacts, zero orphaned captions, unit-top flowcharts)
  if (/^-\s+\*\*Unit-[IVX]+:\*\*/m.test(raw) || /^Fundamentals of .*UNIT[–-]\d+/m.test(raw)) {
    errors.push(`${rel} contains stray PDF running header/footer artifact`);
  }
  const figCaptions = (raw.match(/🖼️|>\s*(?:\*\*|🖼️\s*\*\*)Figure\s+\d+:/g) || []).length;
  const realVisuals = (raw.match(/<svg\b|```mermaid|```schematic|```chart|```interactive_lab|<step-diagrams/gi) || []).length;
  if (figCaptions > realVisuals) {
    errors.push(`${rel} has ${figCaptions} Figure caption(s) but only ${realVisuals} diagram(s)`);
  }
  const tblCaptions = (raw.match(/📊\s*\*\*Table/g) || []).length;
  const mdTableRows = (raw.match(/^\|.+\|$/gm) || []).length;
  if (tblCaptions > 0 && mdTableRows === 0) {
    errors.push(`${rel} has Table caption(s) without any valid Markdown | ... | table`);
  }
  if (/u\d+-s1\.md$/i.test(rel)) {
    const headSlice = raw.slice(0, 8500);
    if (!/(?:```mermaid|```schematic|<svg\b)/i.test(headSlice)) {
      errors.push(`${rel} unit opener missing top-of-unit Topic/Subtopic flowchart`);
    }
  }
}

if (errors.length > 0) {
  console.error(`Audit failed with ${errors.length} issue(s) across ${filesChecked} files:`);
  for (const err of errors.slice(0, 30)) console.error(`  - ${err}`);
  process.exit(1);
}

console.log(`Audit passed: 0 math/SVG formatting issues across ${filesChecked} files.`);
