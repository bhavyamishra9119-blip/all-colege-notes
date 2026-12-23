import path from 'node:path';
import fs from 'node:fs';
import { fileURLToPath } from 'node:url';
import { createServer } from 'vite';
import { chromium } from 'playwright-core';

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const clientRoot = path.resolve(__dirname, '..');
const screenshotDir = process.env.ACN_AUDIT_SCREENSHOTS || '';

const QUESTION_FIGURE_KINDS = [
  'beee_series_parallel', 'beee_two_mesh', 'beee_thevenin', 'beee_norton', 'beee_mptt',
  'beee_kcl', 'beee_kvl', 'beee_rlc', 'beee_transformer', 'beee_rectifier', 'beee_bjt',
  'beee_boolean_laws', 'beee_logic_gate', 'beee_kmap',
  'phys_well', 'phys_fiber', 'phys_interference', 'phys_diffraction', 'phys_compton', 'phys_laser', 'phys_hall',
  'math_mvt', 'math_curvature', 'math_taylor', 'math_fourier',
  'dsa_linked_list', 'dsa_stack_queue', 'dsa_tree', 'dsa_graph',
  'ai_search', 'ai_dtree', 'ai_nn', 'ai_svm', 'ai_kmeans',
  'web_box_model', 'web_dom', 'web_http', 'web_layout',
  'code_pointer_array', 'code_recursion'
];

const MERMAID_STRESS_CASES = [
  {
    name: 'expert-system-two-hyphens-and-newlines',
    code: 'flowchart TD\n  User("User (Non-Expert)") -- UI("User Interface")\n  UI -- IE("Inference Engine\\n(The<br/>Brain)")\n  IE -- KB("Knowledge Base\\n(Facts + Rules)")\n  IE --> EF("Explanation\\nFacility (Why/How?)")'
  },
  {
    name: 'math-and-snake-case-labels',
    code: 'flowchart LR\n  A[Start binary_search] --> B["Compute $V_{th}$ across $R_1$ ($100) cleanly"]\n  B -- yes --> C["Compare $x^2$ and $R_{eq}$ with \\Omega and $a \\neq b$"]'
  },
  {
    name: 'unquoted-parens-empty-brackets-pseudotags',
    code: 'flowchart TD\n  S[Read <stdio.h> & allocate Heap(size)] --> E[]\n  E -->|check (n > 0)| Done[Return Value]'
  },
  {
    name: 'mindmap-with-arrows-cleaned',
    code: 'mindmap\n  root(("Digital Logic {Unit 4}"))\n    Gates\n      NAND\n      XOR\n    A --> B'
  }
];

async function main() {
  const server = await createServer({
    root: clientRoot,
    server: { port: 4179, strictPort: true },
    logLevel: 'silent'
  });
  await server.listen();

  let browser;
  try {
    browser = await chromium.launch({ channel: 'msedge', headless: true });
    const page = await browser.newPage({ viewport: { width: 1280, height: 820 } });
    const consoleErrors = [];
    page.on('pageerror', (err) => consoleErrors.push(`PAGEERROR: ${err.message}`));

    await page.goto('http://localhost:4179', { waitUntil: 'networkidle' });
    await page.evaluate(() => document.fonts.ready);

    // ------------------------------------------------------------------
    // 1. Audit all 40 questionFigureSvg.js template kinds in live DOM
    // ------------------------------------------------------------------
    const templateReport = await page.evaluate(async (kinds) => {
      const { getQuestionFigureHtml } = await import('/src/utils/questionFigureSvg.js');
      const { fixAllBrokenSvgs } = await import('/src/utils/svgCollisionFixer.js');

      const host = document.createElement('div');
      host.className = 'theme-cyber notes-html-content';
      host.style.cssText = 'position:relative;max-width:720px;margin:20px auto;background:#09111f;padding:16px;';
      document.body.appendChild(host);

      const issues = [];
      for (const kind of kinds) {
        host.innerHTML = getQuestionFigureHtml('Test $R_1 = 4\\Omega, V_s = 12V$', 'beee', kind);
        fixAllBrokenSvgs(host);
        await new Promise((r) => requestAnimationFrame(() => requestAnimationFrame(r)));

        const svg = host.querySelector('svg');
        if (!svg) {
          issues.push(`${kind}: no <svg> rendered`);
          continue;
        }
        const texts = Array.from(svg.querySelectorAll('text'));
        if (texts.length === 0) {
          issues.push(`${kind}: empty SVG with 0 <text> labels`);
        }
        const rects = texts.map((el) => {
          const r = el.getBoundingClientRect();
          return { text: el.textContent.trim(), left: r.left, right: r.right, top: r.top, bottom: r.bottom, w: r.width, h: r.height };
        }).filter((r) => r.w > 0 && r.h > 0);

        const svgR = svg.getBoundingClientRect();
        for (const r of rects) {
          if (r.left < svgR.left - 3 || r.right > svgR.right + 3 || r.top < svgR.top - 3 || r.bottom > svgR.bottom + 3) {
            issues.push(`${kind}: clipped label "${r.text}" outside SVG frame`);
          }
        }
        for (let i = 0; i < rects.length; i++) {
          for (let j = i + 1; j < rects.length; j++) {
            const a = rects[i], b = rects[j];
            const ox = Math.min(a.right, b.right) - Math.max(a.left, b.left);
            const oy = Math.min(a.bottom, b.bottom) - Math.max(a.top, b.top);
            if (ox > 3 && oy > 3) {
              issues.push(`${kind}: overlapping text "${a.text}" & "${b.text}" (${Math.round(ox * oy)}px²)`);
            }
          }
        }
      }
      host.remove();
      return { checked: kinds.length, issues };
    }, QUESTION_FIGURE_KINDS);

    // ------------------------------------------------------------------
    // 2. Audit real Mermaid.render() on stress test cases via bundled UMD Mermaid
    // ------------------------------------------------------------------
    await page.addScriptTag({
      path: path.join(clientRoot, 'node_modules/mermaid/dist/mermaid.min.js')
    });
    const mermaidReport = await page.evaluate(async (cases) => {
      const mermaid = window.mermaid;
      const { repairMermaidBlock } = await import('/src/utils/notesPromptEngine.js');
      mermaid.initialize({ startOnLoad: false, theme: 'dark', securityLevel: 'strict', flowchart: { htmlLabels: false } });

      const failures = [];
      for (let i = 0; i < cases.length; i++) {
        const c = cases[i];
        try {
          const repaired = repairMermaidBlock(c.code);
          const { svg } = await mermaid.render(`audit-mmd-${i}`, repaired);
          if (!svg || !svg.includes('<svg')) {
            failures.push(`${c.name}: empty SVG output`);
          }
        } catch (err) {
          failures.push(`${c.name}: ${err?.message || err}`);
        }
      }
      return { checked: cases.length, failures };
    }, MERMAID_STRESS_CASES);

    console.log('TEMPLATE_AUDIT:', JSON.stringify(templateReport));
    console.log('MERMAID_AUDIT:', JSON.stringify(mermaidReport));

    // ------------------------------------------------------------------
    // 3. Audit live UI on Desktop (BEEE Unit 4 + Digital Light + Interactive Labs) & Mobile (360px)
    // ------------------------------------------------------------------
    const readNotesBtn = page.locator('button', { hasText: /Read Notes/i }).first();
    await readNotesBtn.waitFor({ timeout: 10000 });
    await readNotesBtn.click();
    await page.waitForSelector('select', { timeout: 10000 });
    await page.evaluate(() => {
      const sel = document.querySelector('select');
      const beeeOpt = Array.from(sel.options).find((o) => /beee|electrical/i.test(o.textContent));
      if (beeeOpt) {
        sel.value = beeeOpt.value;
        sel.dispatchEvent(new Event('change', { bubbles: true }));
      }
    });
    await page.waitForTimeout(400);
    const unit4Btn = page.locator('button', { hasText: /Unit\s*4\b/i }).first();
    if (await unit4Btn.count()) {
      await unit4Btn.click();
      await page.waitForTimeout(900);
    }

    const desktopIssues = await page.evaluate(() => {
      const problems = [];
      // Check CSS bleed on any InteractiveLab titles
      document.querySelectorAll('.acn-lab-card .acn-lab-title').forEach((el) => {
        const st = getComputedStyle(el);
        if (parseFloat(st.borderLeftWidth) > 0) {
          problems.push(`CSS bleed: .acn-lab-title has borderLeftWidth=${st.borderLeftWidth}`);
        }
      });
      // Check visible non-zero bounding rect on EVERY wire (<line> / <path>) inside LogicGateLab SVG!
      // Catches Chromium/Skia SVG objectBoundingBox filter disappearance regressions automatically.
      document.querySelectorAll('.acn-lab-card svg line, .acn-lab-card svg path').forEach((wire, idx) => {
        const wRect = wire.getBoundingClientRect();
        const st = getComputedStyle(wire);
        if (st.stroke && st.stroke !== 'none' && wRect.width === 0 && wRect.height === 0) {
          problems.push(`Invisible zero-bbox wire #${idx} inside .acn-lab-card svg`);
        }
      });

      // Check LogicGateLab gap or large SVG overlap in Unit 4
      document.querySelectorAll('.notes-html-content svg:not(.lucide):not(.katex-svg), .acn-lab-card svg.lab-gate-svg').forEach((svg, idx) => {
        const svgR = svg.getBoundingClientRect();
        if (svgR.width === 0 || svgR.height === 0) return;
        const rects = Array.from(svg.querySelectorAll('text')).map((el) => {
          const r = el.getBoundingClientRect();
          return { text: el.textContent.trim(), left: r.left, right: r.right, top: r.top, bottom: r.bottom, w: r.width, h: r.height };
        }).filter((r) => r.w > 0 && r.h > 0);
        for (let i = 0; i < rects.length; i++) {
          for (let j = i + 1; j < rects.length; j++) {
            const a = rects[i], b = rects[j];
            const ox = Math.min(a.right, b.right) - Math.max(a.left, b.left);
            const oy = Math.min(a.bottom, b.bottom) - Math.max(a.top, b.top);
            if (ox > 4 && oy > 4) {
              problems.push(`Unit4 SVG #${idx}: overlap "${a.text}" & "${b.text}" (${Math.round(ox * oy)}px²)`);
            }
          }
        }
      });
      return problems;
    });

    if (screenshotDir) {
      fs.mkdirSync(screenshotDir, { recursive: true });
      const gateLab = page.locator('.acn-lab-card').first();
      if (await gateLab.count()) {
        await gateLab.scrollIntoViewIfNeeded();
        await page.waitForTimeout(250);
        await gateLab.screenshot({ path: path.join(screenshotDir, 'desktop-logic-gate-lab-4nand.png') });
        const andTab = gateLab.locator('button.acn-lab-tab', { hasText: /^AND$/ }).first();
        if (await andTab.count()) {
          await andTab.click();
          await page.waitForTimeout(180);
          await gateLab.screenshot({ path: path.join(screenshotDir, 'desktop-logic-gate-lab-and.png') });
        }
      }
      const kmapLab = page.locator('.acn-lab-card').nth(1);
      if (await kmapLab.count()) {
        await kmapLab.scrollIntoViewIfNeeded();
        await page.waitForTimeout(250);
        await kmapLab.screenshot({ path: path.join(screenshotDir, 'desktop-kmap-lab.png') });
      }
    }

    // Mobile 360px horizontal overflow check on InteractiveLabs
    await page.setViewportSize({ width: 360, height: 800 });
    await page.waitForTimeout(300);
    const mobileOverflow = await page.evaluate(() => {
      const card = document.querySelector('.acn-lab-card');
      if (!card) return 0;
      return Math.max(0, Math.round(card.getBoundingClientRect().width - window.innerWidth));
    });
    if (screenshotDir && (await page.locator('.acn-lab-card').first().count())) {
      await page.locator('.acn-lab-card').first().scrollIntoViewIfNeeded();
      await page.waitForTimeout(250);
      await page.locator('.acn-lab-card').first().screenshot({ path: path.join(screenshotDir, 'mobile-logic-gate-lab.png') });
    }

    console.log('DESKTOP_ISSUES:', JSON.stringify(desktopIssues));
    console.log('MOBILE_OVERFLOW_PX:', mobileOverflow);
    console.log('CONSOLE_ERRORS:', consoleErrors.length);

    if (templateReport.issues.length || mermaidReport.failures.length || desktopIssues.length || mobileOverflow > 2 || consoleErrors.length) {
      if (consoleErrors.length) console.error(consoleErrors.join('\n'));
      process.exitCode = 1;
    } else {
      console.log('UI & Geometry Audit PASSED: 0 overlaps, 0 clipping, 0 template errors, 0 Mermaid failures.');
    }
  } finally {
    if (browser) await browser.close();
    await server.close();
  }
}

main().catch((err) => {
  console.error(err);
  process.exit(1);
});
