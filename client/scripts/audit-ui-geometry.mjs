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

function checkSvgGeometryEval() {
  const problems = [];
  document.querySelectorAll('.notes-html-content svg:not(.lucide):not(.katex-svg), .visual-diagram-container svg, .acn-lab-card svg.lab-gate-svg').forEach((svg, idx) => {
    const svgR = svg.getBoundingClientRect();
    if (svgR.width <= 32 || svgR.height <= 32) return;
    if (svg.dataset.uiIcon === 'true') return;
    const svgFilter = getComputedStyle(svg).filter || '';
    if (/invert\(/i.test(svgFilter)) {
      problems.push(`SVG#${idx} uses forbidden CSS filter invert(): ${svgFilter}`);
    }

    const rects = Array.from(svg.querySelectorAll('text'))
      .map((el) => {
        const r = el.getBoundingClientRect();
        return { text: el.textContent.trim(), left: r.left, right: r.right, top: r.top, bottom: r.bottom, w: r.width, h: r.height };
      })
      .filter((r) => r.w > 0 && r.h > 0 && r.text.length > 0);

    for (const r of rects) {
      if (r.left < svgR.left - 5 || r.right > svgR.right + 5 || r.top < svgR.top - 5 || r.bottom > svgR.bottom + 5) {
        problems.push(`SVG#${idx} clipped "${r.text}"`);
      }
    }
    for (let i = 0; i < rects.length; i++) {
      for (let j = i + 1; j < rects.length; j++) {
        const a = rects[i], b = rects[j];
        const ox = Math.min(a.right, b.right) - Math.max(a.left, b.left);
        const oy = Math.min(a.bottom, b.bottom) - Math.max(a.top, b.top);
        if (ox > 6 && oy > 6) {
          problems.push(`SVG#${idx} overlap "${a.text}" & "${b.text}" (${Math.round(ox * oy)}px²)`);
        }
      }
    }
  });

  document.querySelectorAll('.acn-lab-card .acn-lab-title').forEach((el) => {
    const st = getComputedStyle(el);
    if (parseFloat(st.borderLeftWidth) > 0) {
      problems.push(`CSS bleed: .acn-lab-title borderLeftWidth=${st.borderLeftWidth}`);
    }
  });

  document.querySelectorAll('.acn-lab-card svg line, .acn-lab-card svg path').forEach((wire, idx) => {
    const wRect = wire.getBoundingClientRect();
    const st = getComputedStyle(wire);
    if (st.stroke && st.stroke !== 'none' && wRect.width === 0 && wRect.height === 0) {
      problems.push(`Invisible zero-bbox wire #${idx} inside .acn-lab-card`);
    }
  });

  document.querySelectorAll('.ai-diagram-fallback, .mermaid-error-box').forEach((el, idx) => {
    problems.push(`Rendered Mermaid syntax fallback #${idx}: ${el.textContent.trim().slice(0, 90)}`);
  });

  // Catch any inline code badge swallowed by unescaped HTML tags (e.g. `<!DOCTYPE html>`, `<body>`)
  document.querySelectorAll('.notes-html-content .inline-code-badge').forEach((el, idx) => {
    if (!el.textContent || !el.textContent.trim()) {
      problems.push(`Empty .inline-code-badge #${idx} (likely unescaped HTML tag inside backticks)`);
    }
  });

  // Check Mermaid node text contrast (catches white-on-pastel or black-on-dark node regressions)
  const parseRgb = (c) => {
    const m = String(c || '').match(/rgba?\(\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)(?:\s*,\s*([\d.]+))?\s*\)/i);
    if (!m) return null;
    return { r: Number(m[1]), g: Number(m[2]), b: Number(m[3]), a: m[4] !== undefined ? parseFloat(m[4]) : 1 };
  };
  document.querySelectorAll('.is-mermaid svg g.node').forEach((node, idx) => {
    const shape = node.querySelector('rect, polygon, circle, ellipse, path');
    const lbl = node.querySelector('foreignObject span, foreignObject div, text');
    if (!shape || !lbl) return;
    const bg = parseRgb(getComputedStyle(shape).fill);
    if (!bg || bg.a < 0.25) return;
    const st = getComputedStyle(lbl);
    const fg = parseRgb(lbl.tagName.toLowerCase() === 'text' ? st.fill : st.color);
    if (!fg) return;
    const bgLum = (0.299 * bg.r + 0.587 * bg.g + 0.114 * bg.b) / 255;
    const fgLum = (0.299 * fg.r + 0.587 * fg.g + 0.114 * fg.b) / 255;
    if (Math.abs(bgLum - fgLum) < 0.28) {
      problems.push(`Low-contrast Mermaid node #${idx} "${lbl.textContent.trim().slice(0, 30)}" (bgLum=${bgLum.toFixed(2)}, fgLum=${fgLum.toFixed(2)})`);
    }
  });

  const renderedChars = Array.from(document.querySelectorAll('.notes-html-content'))
    .reduce((sum, el) => sum + (el.textContent || '').trim().length, 0);
  if (renderedChars < 150) {
    problems.push(`Blank or unloaded unit notes detected (renderedChars=${renderedChars})`);
  }

  return problems;
}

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
        if (texts.length === 0) issues.push(`${kind}: empty SVG with 0 <text> labels`);
        const rects = texts
          .map((el) => {
            const r = el.getBoundingClientRect();
            return { text: el.textContent.trim(), left: r.left, right: r.right, top: r.top, bottom: r.bottom, w: r.width, h: r.height };
          })
          .filter((r) => r.w > 0 && r.h > 0);
        const svgR = svg.getBoundingClientRect();
        for (const r of rects) {
          if (r.left < svgR.left - 3 || r.right > svgR.right + 3 || r.top < svgR.top - 3 || r.bottom > svgR.bottom + 3) {
            issues.push(`${kind}: clipped label "${r.text}"`);
          }
        }
        for (let i = 0; i < rects.length; i++) {
          for (let j = i + 1; j < rects.length; j++) {
            const a = rects[i], b = rects[j];
            const ox = Math.min(a.right, b.right) - Math.max(a.left, b.left);
            const oy = Math.min(a.bottom, b.bottom) - Math.max(a.top, b.top);
            if (ox > 3 && oy > 3) issues.push(`${kind}: overlap "${a.text}" & "${b.text}"`);
          }
        }
        const displacedCircleOrHalo = texts.filter((t) => {
          if (t.style.stroke && t.style.stroke !== 'none') return true;
          return (kind === 'dsa_tree' || kind === 'ai_nn' || kind === 'phys_fiber') && (t.dataset.nudgeX || t.dataset.nudgeY);
        });
        if (displacedCircleOrHalo.length) {
          issues.push(`${kind}: unexpected text halo or displaced label (${displacedCircleOrHalo.map((t) => t.textContent).join(', ')})`);
        }
      }
      host.remove();
      return { checked: kinds.length, issues };
    }, QUESTION_FIGURE_KINDS);

    // ------------------------------------------------------------------
    // 2. Audit real Mermaid.render() on raw stress cases + compiled flowchart_graph JSON
    // ------------------------------------------------------------------
    await page.addScriptTag({
      path: path.join(clientRoot, 'node_modules/mermaid/dist/mermaid.min.js')
    });
    const mermaidReport = await page.evaluate(async (cases) => {
      const mermaid = window.mermaid;
      const { compileFlowchartGraphSpec, repairMermaidBlock } = await import('/src/utils/notesPromptEngine.js');
      mermaid.initialize({ startOnLoad: false, theme: 'dark', securityLevel: 'strict', flowchart: { htmlLabels: false } });

      const allCases = [
        ...cases,
        {
          name: 'compiled-flowchart-graph-json',
          code: compileFlowchartGraphSpec({
            type: 'flowchart_graph',
            direction: 'TD',
            nodes: [
              { id: 'U', label: 'User (Non-Expert)', shape: 'round' },
              { id: 'IE', label: 'Inference Engine ($V_{th}$)' },
              { id: 'KB', label: 'Knowledge Base (Rules)' }
            ],
            edges: [
              { from: 'U', to: 'IE', label: 'query', arrow: '--' },
              { from: 'IE', to: 'KB', label: 'match', arrow: '-->' }
            ]
          })
        }
      ];

      const failures = [];
      for (let i = 0; i < allCases.length; i++) {
        const c = allCases[i];
        try {
          const repaired = repairMermaidBlock(c.code);
          const { svg } = await mermaid.render(`audit-mmd-${i}`, repaired);
          if (!svg || !svg.includes('<svg')) failures.push(`${c.name}: empty SVG`);
        } catch (err) {
          failures.push(`${c.name}: ${err?.message || err}`);
        }
      }
      return { checked: allCases.length, failures };
    }, MERMAID_STRESS_CASES);

    console.log('TEMPLATE_AUDIT:', JSON.stringify(templateReport));
    console.log('MERMAID_AUDIT:', JSON.stringify(mermaidReport));

    // ------------------------------------------------------------------
    // 3. Crawl ALL subjects & ALL units across B.Tech CSE + BCA
    // ------------------------------------------------------------------
    const readNotesBtn = page.locator('button', { hasText: /Read Notes/i }).first();
    await readNotesBtn.waitFor({ timeout: 10000 });
    await readNotesBtn.click();
    await page.waitForSelector('select', { timeout: 10000 });

    const unitProblems = [];
    let subjectsAudited = 0;
    let unitsAudited = 0;

    for (const progLabel of ['B.Tech CSE', 'BCA']) {
      const progBtn = page.locator('button', { hasText: progLabel }).first();
      if (await progBtn.count()) {
        await progBtn.click();
        await page.waitForTimeout(350);
      }

      const options = await page.evaluate(() => {
        const sel = document.querySelector('select');
        return sel ? Array.from(sel.options).map((o) => ({ value: o.value, label: o.textContent.trim() })) : [];
      });

      for (const opt of options) {
        subjectsAudited++;
        await page.evaluate((val) => {
          const sel = document.querySelector('select');
          sel.value = val;
          sel.dispatchEvent(new Event('change', { bubbles: true }));
        }, opt.value);
        await page.waitForFunction(() => !/Loading .* notes/i.test(document.body.innerText), { timeout: 10000 }).catch(() => {});
        await page.waitForTimeout(350);

        // Locate unit buttons in the left/top switcher (Unit 1..5)
        const unitCount = await page.evaluate(() => {
          const btns = Array.from(document.querySelectorAll('button')).filter((b) =>
            /^Unit\s*\d+\b/i.test(b.textContent.trim())
          );
          return btns.length;
        });

        const loopUnits = Math.max(1, Math.min(unitCount, 6));
        for (let u = 1; u <= loopUnits; u++) {
          unitsAudited++;
          const clicked = await page.evaluate((uNum) => {
            const btn = Array.from(document.querySelectorAll('button')).find((b) =>
              new RegExp(`^Unit\\s*${uNum}\\b`, 'i').test(b.textContent.trim())
            );
            if (btn) {
              btn.click();
              return true;
            }
            return false;
          }, u);
          if (!clicked && u > 1) continue;

          await page.waitForFunction(() => !/Loading .* notes/i.test(document.body.innerText), { timeout: 10000 }).catch(() => {});
          await page.waitForTimeout(550);
          const issues = await page.evaluate(checkSvgGeometryEval);
          for (const iss of issues) {
            unitProblems.push(`[${progLabel} | ${opt.label} | Unit ${u}] ${iss}`);
          }

          // Capture screenshots of key interactive labs & newly rewritten subjects
          if (screenshotDir) {
            fs.mkdirSync(screenshotDir, { recursive: true });
            if (progLabel === 'B.Tech CSE' && /BEEE/i.test(opt.label) && u === 1) {
              const supStep = page.locator('.step-diagram-deck').filter({ hasText: /Superposition|Opposing/i }).first();
              if (await supStep.count()) {
                await supStep.scrollIntoViewIfNeeded();
                await page.waitForTimeout(250);
                await supStep.screenshot({ path: path.join(screenshotDir, 'beee-u1-superposition.png') });
              }
              const echartsCard = page.locator('.acn-lab-card').filter({ hasText: /RLC|Resonance/i }).first();
              if (await echartsCard.count()) {
                await echartsCard.scrollIntoViewIfNeeded();
                await page.waitForTimeout(450);
                await echartsCard.screenshot({ path: path.join(screenshotDir, 'desktop-echarts-rlc-lab.png') });
              }
            }
            if (progLabel === 'B.Tech CSE' && /BEEE/i.test(opt.label) && u === 4) {
              const digitalBtn = page.locator('button[title*="digital light mode"]').first();
              if (await digitalBtn.count()) {
                await digitalBtn.click();
                await page.waitForTimeout(300);
                const gateCard = page.locator('.acn-lab-card').first();
                if (await gateCard.count()) {
                  await gateCard.scrollIntoViewIfNeeded();
                  await page.waitForTimeout(250);
                  await gateCard.screenshot({ path: path.join(screenshotDir, 'digital-logic-gate-lab.png') });
                }
                const lightIssues = await page.evaluate(checkSvgGeometryEval);
                for (const iss of lightIssues) unitProblems.push(`[Digital Light | BEEE U4] ${iss}`);
                const cyberBtn = page.locator('button[title*="cyber neon dark mode"]').first();
                if (await cyberBtn.count()) await cyberBtn.click();
              }
            }
            if (progLabel === 'B.Tech CSE' && /AI\s*&\s*ML/i.test(opt.label) && u === 1) {
              const turing = page.locator('.notes-html-content').locator('text=First Artificial Neuron Model').first();
              if (await turing.count()) await turing.scrollIntoViewIfNeeded();
              await page.waitForTimeout(350);
              await page.screenshot({ path: path.join(screenshotDir, 'aiml-u1-clean.png') });
            }
            if (progLabel === 'B.Tech CSE' && /AI\s*&\s*ML/i.test(opt.label) && u === 2) {
              const searchCard = page.locator('.acn-lab-card').filter({ hasText: /Search Algorithms/i }).first();
              if (await searchCard.count()) {
                await searchCard.scrollIntoViewIfNeeded();
                await page.waitForTimeout(250);
                await searchCard.screenshot({ path: path.join(screenshotDir, 'aiml-search-lab.png') });
              }
            }
            if (progLabel === 'B.Tech CSE' && /Problem Solving using C/i.test(opt.label) && u === 1) {
              const firstSvg = page.locator('.mermaid-diagram-wrap, .notes-html-content h4').first();
              if (await firstSvg.count()) await firstSvg.scrollIntoViewIfNeeded();
              await page.waitForTimeout(300);
              await page.screenshot({ path: path.join(screenshotDir, 'c-u1-clean.png') });
            }
            if (progLabel === 'B.Tech CSE' && /Web Tech/i.test(opt.label) && u === 2) {
              const cssCard = page.locator('.acn-lab-card').filter({ hasText: /Box Model/i }).first();
              if (await cssCard.count()) {
                await cssCard.scrollIntoViewIfNeeded();
                await page.waitForTimeout(250);
                await cssCard.screenshot({ path: path.join(screenshotDir, 'webtech-css-lab.png') });
              }
            }
            if (progLabel === 'BCA' && /Digital Electronics/i.test(opt.label) && u === 3) {
              const ffCard = page.locator('.acn-lab-card').filter({ hasText: /Flip-Flop/i }).first();
              if (await ffCard.count()) {
                await ffCard.scrollIntoViewIfNeeded();
                await page.waitForTimeout(250);
                await ffCard.screenshot({ path: path.join(screenshotDir, 'bca-flipflop-lab.png') });
              }
            }
            if (progLabel === 'DSA' || (progLabel === 'B.Tech CSE' && /Data Structures/i.test(opt.label) && u === 2)) {
              const algoCard = page.locator('.acn-lab-card').filter({ hasText: /Recursion|Binary Search/i }).first();
              if (await algoCard.count()) {
                await algoCard.scrollIntoViewIfNeeded();
                await page.waitForTimeout(250);
                await algoCard.screenshot({ path: path.join(screenshotDir, 'desktop-algo-memory-lab.png') });
              }
            }
          }
        }
      }
    }

    // Functional check & screenshot of Search Everything (Ctrl+K)
    const searchBtn = page.locator('.nav-search-trigger').first();
    if (await searchBtn.count()) {
      await searchBtn.click();
      await page.waitForTimeout(300);
      const searchInput = page.locator('.quick-search-input').first();
      if (await searchInput.count()) {
        await searchInput.fill('superposition voltage');
        await page.waitForTimeout(250);
        const resultCount = await page.locator('.quick-search-item').count();
        console.log('SEARCH_CHECK:', JSON.stringify({ query: 'superposition voltage', results: resultCount }));
        if (resultCount < 2) unitProblems.push(`[Search Everything] expected >=2 results for "superposition voltage", got ${resultCount}`);
        if (screenshotDir) {
          await page.locator('.quick-search-palette-modal').first().screenshot({ path: path.join(screenshotDir, 'search-palette-test.png') });
        }
        await page.keyboard.press('Escape');
        await page.waitForTimeout(150);
      }
    }

    // Mobile 360px overflow spot check
    await page.setViewportSize({ width: 360, height: 800 });
    await page.waitForTimeout(250);
    let mobileOverflow = await page.evaluate(() => {
      const card = document.querySelector('.acn-lab-card');
      return card ? Math.max(0, Math.round(card.getBoundingClientRect().width - window.innerWidth)) : 0;
    });

    // FlashcardsDeck 360x800 Cyber + Digital check
    const revBtn = page.locator('button', { hasText: /Exam Revision/i }).first();
    if (await revBtn.count()) {
      await revBtn.click();
      await page.waitForTimeout(350);
      const launchBtn = page.locator('.flashcards-launch-btn').first();
      await launchBtn.waitFor({ timeout: 5000 });
      await launchBtn.click();
      await page.waitForSelector('[role="dialog"]', { timeout: 5000 });
      await page.waitForTimeout(200);

      const showAnsBtn = page.locator('[role="dialog"] button', { hasText: /Show Answer/i }).first();
      if (await showAnsBtn.count()) {
        await showAnsBtn.click();
        await page.waitForTimeout(150);
      }

      for (const mode of ['cyber', 'digital']) {
        await page.evaluate((m) => {
          document.body.classList.toggle('theme-clean', m === 'digital');
          document.body.classList.toggle('theme-cyber', m === 'cyber');
        }, mode);
        await page.waitForTimeout(150);
        const deckIssues = await page.evaluate((m) => {
          const dlg = document.querySelector('[role="dialog"]');
          if (!dlg) return [`Flashcards dialog missing in ${m} mode`];
          const cardBox = dlg.firstElementChild?.getBoundingClientRect();
          const probs = [];
          if (cardBox && cardBox.width > window.innerWidth + 1) {
            probs.push(`Flashcards modal overflow (${Math.round(cardBox.width - window.innerWidth)}px) in ${m} mode`);
          }
          const ratingBtns = Array.from(dlg.querySelectorAll('button')).filter((b) =>
            /^(Again|Hard|Good|Easy)/i.test(b.textContent.trim())
          );
          if (ratingBtns.length !== 4) {
            probs.push(`Expected 4 rating buttons in ${m} mode, found ${ratingBtns.length}`);
          }
          for (const rb of ratingBtns) {
            const r = rb.getBoundingClientRect();
            if (r.right > window.innerWidth + 1 || r.left < -1) {
              probs.push(`Rating button "${rb.textContent.trim()}" clipped on 360px in ${m} mode`);
            }
          }
          return probs;
        }, mode);
        unitProblems.push(...deckIssues);
      }

      await page.keyboard.press('Escape');
      await page.waitForTimeout(150);
    }

    console.log('CRAWL_SUMMARY:', JSON.stringify({ subjectsAudited, unitsAudited, issueCount: unitProblems.length }));
    if (unitProblems.length > 0) {
      console.log('UNIT_PROBLEMS:\n' + unitProblems.slice(0, 30).join('\n'));
    }
    console.log('MOBILE_OVERFLOW_PX:', mobileOverflow);
    console.log('CONSOLE_ERRORS:', consoleErrors.length);

    if (templateReport.issues.length || mermaidReport.failures.length || unitProblems.length || mobileOverflow > 2 || consoleErrors.length) {
      if (consoleErrors.length) console.error(consoleErrors.join('\n'));
      process.exitCode = 1;
    } else {
      console.log('FULL CURRICULUM QA PASSED: 0 overlaps, 0 clipping, 0 template errors, 0 Mermaid failures across all subjects & units.');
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
