import { upgradeSvgTextNode } from './diagramTextNormalizer';

/**
 * Geometry-aware runtime repair for raw <svg> figures and Markdown tables.
 * Fixes: text intersecting lines/curves, text-on-text overlap, and clipped edges.
 * Call after rendering note HTML: requestAnimationFrame(() => fixAllBrokenSvgs(ref.current));
 */
export function fixAllBrokenSvgs(containerEl, opts = {}) {
  if (!containerEl) return;
  const { skipDeckCheck = false } = opts;

  if (
    typeof document !== 'undefined' &&
    document.fonts?.ready &&
    document.fonts.status !== 'loaded' &&
    !containerEl.dataset.fontRetryScheduled
  ) {
    containerEl.dataset.fontRetryScheduled = '1';
    document.fonts.ready
      .then(() => {
        if (!containerEl.isConnected) return;
        containerEl.querySelectorAll('svg[data-svg-fixed="true"]').forEach((s) => {
          delete s.dataset.svgFixed;
        });
        fixAllBrokenSvgs(containerEl, opts);
      })
      .catch(() => {});
  }

  // 1. Wrap raw Markdown tables safely if not already wrapped
  containerEl.querySelectorAll('table').forEach((table) => {
    if (
      table.parentElement?.classList.contains('table-scroll-wrap') ||
      table.parentElement?.classList.contains('custom-table-wrap') ||
      table.parentElement?.classList.contains('ai-table-wrap')
    ) {
      return;
    }
    const wrap = document.createElement('div');
    wrap.className = 'table-scroll-wrap';
    table.parentNode.insertBefore(wrap, table);
    wrap.appendChild(table);
  });

  // 2. Repair every raw <svg> diagram (skip UI icons, KaTeX, Mermaid internal SVGs, deterministic SmartDiagrams, and hand-crafted step-diagram decks)
  const pendingSvgs = Array.from(containerEl.querySelectorAll('svg')).filter((svg) => {
    const attrW = parseFloat(svg.getAttribute('width') || '');
    const attrH = parseFloat(svg.getAttribute('height') || '');
    const isSmallAttrIcon =
      (Number.isFinite(attrW) && attrW > 0 && attrW <= 32) ||
      (Number.isFinite(attrH) && attrH > 0 && attrH <= 32);

    return !(
      svg.dataset.svgFixed === 'true' ||
      svg.dataset.smartDiagram === 'true' ||
      svg.dataset.uiIcon === 'true' ||
      isSmallAttrIcon ||
      svg.classList.contains('lucide') ||
      svg.classList.contains('katex-svg') ||
      (!skipDeckCheck && svg.closest('.step-diagram-deck')) ||
      svg.closest('.ai-diagram-header') ||
      svg.closest('.ai-diagram-actions') ||
      svg.closest('.ai-diagram-modal-bar') ||
      svg.closest('.ai-diagram-badge') ||
      svg.closest('button, a, .ai-source-chip') ||
      svg.closest('.katex') ||
      svg.closest('.mermaid-scroll-wrap') ||
      svg.closest('.is-mermaid')
    );
  });

  const repairSingleSvg = (svg) => {
    if (!svg.isConnected || svg.dataset.svgFixed === 'true') return;

    const domRect = svg.getBoundingClientRect();
    if (domRect.width > 0 && domRect.height > 0 && Math.max(domRect.width, domRect.height) <= 44) {
      return;
    }

    const rootCTM = svg.getScreenCTM();
    if (!rootCTM) return;
    let invRootCTM;
    try {
      invRootCTM = rootCTM.inverse();
    } catch {
      return;
    }

    let svgBox;
    try {
      svgBox = svg.getBBox();
    } catch {
      return;
    }
    if (!svgBox || svgBox.width < 20 || svgBox.height < 20) return;

    const containerBg = getEffectiveBackground(svg);
    const svgCenterX = svgBox.x + svgBox.width / 2;
    const svgCenterY = svgBox.y + svgBox.height / 2;

    // Normalize raw HTML/LaTeX/TeX subscripts & symbols into crisp SVG <tspan> nodes BEFORE measuring BBoxes
    svg.querySelectorAll('text').forEach((el) => {
      try {
        upgradeSvgTextNode(el);
      } catch {
        // Ignore malformed text nodes
      }
    });

    // Collect opaque solid filled panel rects so text halos match local SVG card fills
    const bgRects = Array.from(svg.querySelectorAll('rect'))
      .map((rect) => {
        try {
          const rectBox = getElementRootRect(rect, invRootCTM);
          const style = window.getComputedStyle(rect);
          const fill = style.fill;
          const fillOpacity = parseFloat(style.fillOpacity ?? '1');
          const opacity = parseFloat(style.opacity ?? '1');
          if (!rectBox || !isOpaqueRgbColor(fill) || fillOpacity < 0.85 || opacity < 0.85) return null;
          return { el: rect, box: rectBox, fill, area: rectBox.width * rectBox.height };
        } catch {
          return null;
        }
      })
      .filter((item) => item && item.box.width > 40 && item.box.height > 24);

    // Helper: convert DOM screen rect -> root SVG user coordinates
    const getRootRect = (el) => getElementRootRect(el, invRootCTM);

    // Helper: shift any <text> cleanly via SVG transform (with optional host-box containment clamp)
    const nudgeText = (el, dx, dy, hostBox = null) => {
      let safeDx = dx;
      let safeDy = dy;
      if (hostBox) {
        const curRect = getRootRect(el);
        if (curRect) {
          const padX = 5;
          const padY = 4;
          const minX = hostBox.x + padX;
          const maxX = hostBox.x + hostBox.width - padX - curRect.width;
          const minY = hostBox.y + padY;
          const maxY = hostBox.y + hostBox.height - padY - curRect.height;
          if (maxX >= minX) {
            safeDx = Math.max(minX - curRect.x, Math.min(maxX - curRect.x, safeDx));
          } else {
            safeDx = 0;
          }
          if (maxY >= minY) {
            safeDy = Math.max(minY - curRect.y, Math.min(maxY - curRect.y, safeDy));
          } else {
            safeDy = 0;
          }
        }
      }
      if (Math.abs(safeDx) < 0.5 && Math.abs(safeDy) < 0.5) return;
      const prevDx = parseFloat(el.dataset.nudgeX || '0');
      const prevDy = parseFloat(el.dataset.nudgeY || '0');
      const nextDx = prevDx + safeDx;
      const nextDy = prevDy + safeDy;
      el.dataset.nudgeX = String(nextDx);
      el.dataset.nudgeY = String(nextDy);

      const baseTransform = el.dataset.baseTransform ?? (el.getAttribute('transform') || '');
      el.dataset.baseTransform = baseTransform;
      el.setAttribute(
        'transform',
        `translate(${nextDx.toFixed(1)}, ${nextDy.toFixed(1)}) ${baseTransform}`.trim()
      );
    };

    const textNodes = Array.from(svg.querySelectorAll('text'));
    const preTextBoxes = textNodes
      .map((el) => getRootRect(el))
      .filter(Boolean);

    const cardRects = bgRects.filter(
      (r) => !(r.box.width > svgBox.width * 0.82 && r.box.height > svgBox.height * 0.82)
    );
    const findHostRect = (tb) => {
      if (!tb) return null;
      const cx = tb.x + tb.width / 2;
      const cy = tb.y + tb.height / 2;
      return cardRects
        .filter(
          (r) =>
            cx >= r.box.x &&
            cx <= r.box.x + r.box.width &&
            cy >= r.box.y &&
            cy <= r.box.y + r.box.height
        )
        .sort((a, b) => a.area - b.area)[0] || null;
    };

    // PASS A: Sample points + tangents along drawn wires & component shapes (circles/resistors),
    // while tracking & exempting short horizontal mathematical fraction bars.
    const strokeSamples = [];
    const fractionLines = [];
    svg.querySelectorAll('path, line, polyline, polygon').forEach((geom) => {
      if (typeof geom.getTotalLength !== 'function') return;
      const style = window.getComputedStyle(geom);
      if (style.stroke === 'none' || style.opacity === '0') return;

      let totalLen = 0;
      try {
        totalLen = geom.getTotalLength();
      } catch {
        return;
      }
      if (totalLen < 12) return;

      const geomCTM = geom.getScreenCTM();
      if (!geomCTM) return;
      const toRoot = invRootCTM.multiply(geomCTM);

      if (geom.tagName.toLowerCase() === 'line' && totalLen <= 150) {
        const p0 = geom.getPointAtLength(0);
        const p1 = geom.getPointAtLength(totalLen);
        const rp0 = new DOMPoint(p0.x, p0.y).matrixTransform(toRoot);
        const rp1 = new DOMPoint(p1.x, p1.y).matrixTransform(toRoot);
        if (Math.abs(rp1.y - rp0.y) <= 2.5) {
          const minLx = Math.min(rp0.x, rp1.x);
          const maxLx = Math.max(rp0.x, rp1.x);
          const lineY = (rp0.y + rp1.y) / 2;
          const hasNumOrDen = preTextBoxes.some((tb) => {
            const tcx = tb.x + tb.width / 2;
            const tcy = tb.y + tb.height / 2;
            return tcx >= minLx - 14 && tcx <= maxLx + 14 && Math.abs(tcy - lineY) <= 24;
          });
          if (hasNumOrDen) {
            fractionLines.push({ minX: minLx, maxX: maxLx, y: lineY });
            return; // Mathematical fraction bar — never push numerator/denominator into box edges
          }
        }
      }

      const steps = Math.min(32, Math.max(10, Math.ceil(totalLen / 16)));
      for (let i = 0; i <= steps; i++) {
        const d = (totalLen * i) / steps;
        const p = geom.getPointAtLength(d);
        const pA = geom.getPointAtLength(Math.max(0, d - 2));
        const pB = geom.getPointAtLength(Math.min(totalLen, d + 2));

        const rp = new DOMPoint(p.x, p.y).matrixTransform(toRoot);
        const rpA = new DOMPoint(pA.x, pA.y).matrixTransform(toRoot);
        const rpB = new DOMPoint(pB.x, pB.y).matrixTransform(toRoot);

        const tx = rpB.x - rpA.x;
        const ty = rpB.y - rpA.y;
        const tLen = Math.hypot(tx, ty) || 1;

        strokeSamples.push({
          x: rp.x,
          y: rp.y,
          nx: -ty / tLen,
          ny: tx / tLen
        });
      }
    });

    // Also sample component <circle> perimeters (e.g. voltage/current sources) & small component <rect> resistors
    svg.querySelectorAll('circle').forEach((circ) => {
      const style = window.getComputedStyle(circ);
      if (style.stroke === 'none' || style.opacity === '0') return;
      const r = parseFloat(circ.getAttribute('r') || '0');
      if (r < 8) return;
      const cx = parseFloat(circ.getAttribute('cx') || '0');
      const cy = parseFloat(circ.getAttribute('cy') || '0');
      const geomCTM = circ.getScreenCTM();
      if (!geomCTM) return;
      const toRoot = invRootCTM.multiply(geomCTM);
      const rc = new DOMPoint(cx, cy).matrixTransform(toRoot);
      const rxPoint = new DOMPoint(cx + r, cy).matrixTransform(toRoot);
      const rootR = Math.hypot(rxPoint.x - rc.x, rxPoint.y - rc.y);
      const segs = 20;
      for (let i = 0; i < segs; i++) {
        const theta = (Math.PI * 2 * i) / segs;
        const nx = Math.cos(theta);
        const ny = Math.sin(theta);
        strokeSamples.push({
          x: rc.x + rootR * nx,
          y: rc.y + rootR * ny,
          nx,
          ny,
          circleCenter: { x: rc.x, y: rc.y, r: rootR }
        });
      }
    });

    svg.querySelectorAll('rect').forEach((rect) => {
      const style = window.getComputedStyle(rect);
      if (style.stroke === 'none' || style.opacity === '0') return;
      const rb = getRootRect(rect);
      if (!rb || rb.width < 10 || rb.height < 10 || rb.width > 120 || rb.height > 120) return;
      const edges = [
        { x1: rb.x, y1: rb.y, x2: rb.x + rb.width, y2: rb.y, nx: 0, ny: -1 },
        { x1: rb.x + rb.width, y1: rb.y, x2: rb.x + rb.width, y2: rb.y + rb.height, nx: 1, ny: 0 },
        { x1: rb.x, y1: rb.y + rb.height, x2: rb.x + rb.width, y2: rb.y + rb.height, nx: 0, ny: 1 },
        { x1: rb.x, y1: rb.y, x2: rb.x, y2: rb.y + rb.height, nx: -1, ny: 0 }
      ];
      edges.forEach((e) => {
        for (let t = 0; t <= 4; t++) {
          const k = t / 4;
          strokeSamples.push({
            x: e.x1 + (e.x2 - e.x1) * k,
            y: e.y1 + (e.y2 - e.y1) * k,
            nx: e.nx,
            ny: e.ny,
            rectBox: rb
          });
        }
      });
    });

    // PASS B: Apply readability halo + nudge labels off intersecting strokes (clamped strictly inside host box)
    textNodes.forEach((textEl) => {
      const tb = getRootRect(textEl);
      if (!tb) return;

      const cx = tb.x + tb.width / 2;
      const cy = tb.y + tb.height / 2;
      const enclosingRect = bgRects
        .filter(
          (r) =>
            cx >= r.box.x &&
            cx <= r.box.x + r.box.width &&
            cy >= r.box.y &&
            cy <= r.box.y + r.box.height
        )
        .sort((a, b) => a.area - b.area)[0];
      const hostCard = findHostRect(tb);

      const localHalo = enclosingRect ? enclosingRect.fill : containerBg;
      // Lift low-contrast dark ink fills automatically whenever sitting on a dark canvas
      if (isColorDark(localHalo)) {
        const textFill = window.getComputedStyle(textEl).fill;
        if (isColorDark(textFill, 0.42)) {
          textEl.style.fill = '#e2e8f0';
        }
      }
      // Skip top title and bottom footer caption from stroke-nudging
      const relY = (cy - svgBox.y) / svgBox.height;
      if (relY < 0.12 || relY > 0.88) return;

      const pad = 2.5;
      const hits = strokeSamples.filter((pt) => {
        if (pt.circleCenter) {
          // Ignore interior polarity marks (+ / -) centered well inside a source circle
          const distFromCirc = Math.hypot(cx - pt.circleCenter.x, cy - pt.circleCenter.y);
          if (distFromCirc < pt.circleCenter.r * 0.55) return false;
        }
        if (pt.rectBox) {
          // Ignore text centered cleanly inside its own resistor/component box
          if (
            cx >= pt.rectBox.x + 3 &&
            cx <= pt.rectBox.x + pt.rectBox.width - 3 &&
            cy >= pt.rectBox.y + 3 &&
            cy <= pt.rectBox.y + pt.rectBox.height - 3
          ) {
            return false;
          }
        }
        return (
          pt.x >= tb.x - pad &&
          pt.x <= tb.x + tb.width + pad &&
          pt.y >= tb.y - pad &&
          pt.y <= tb.y + tb.height + pad
        );
      });

      if (hits.length === 0) return;

      // Apply readability halo only when text actually intersects a stroke
      textEl.style.paintOrder = 'stroke fill';
      textEl.style.stroke = localHalo;
      textEl.style.strokeWidth = '3px';
      textEl.style.strokeLinejoin = 'round';
      textEl.style.strokeLinecap = 'round';

      const avg = hits.reduce(
        (acc, p) => ({
          x: acc.x + p.x / hits.length,
          y: acc.y + p.y / hits.length,
          nx: acc.nx + p.nx,
          ny: acc.ny + p.ny,
          circ: acc.circ || p.circleCenter
        }),
        { x: 0, y: 0, nx: 0, ny: 0, circ: null }
      );

      let nx;
      let ny;
      if (avg.circ) {
        // Push radially away from the colliding circle center
        const rx = cx - avg.circ.x;
        const ry = cy - avg.circ.y;
        const rLen = Math.hypot(rx, ry) || 1;
        nx = rx / rLen;
        ny = ry / rLen;
      } else {
        const nLen = Math.hypot(avg.nx, avg.ny) || 1;
        nx = avg.nx / nLen;
        ny = avg.ny / nLen;
        const refCenterX = enclosingRect ? enclosingRect.box.x + enclosingRect.box.width / 2 : svgCenterX;
        const refCenterY = enclosingRect ? enclosingRect.box.y + enclosingRect.box.height / 2 : svgCenterY;
        const outX = avg.x - refCenterX;
        const outY = avg.y - refCenterY;
        if (nx * outX + ny * outY < 0) {
          nx = -nx;
          ny = -ny;
        }
      }

      const clearance =
        Math.abs(nx) * (tb.width * 0.45) + Math.abs(ny) * (tb.height * 0.75) + 7;
      const clampedShift = Math.min(34, Math.max(10, clearance));

      nudgeText(textEl, nx * clampedShift, ny * clampedShift, hostCard ? hostCard.box : null);
    });

    // PASS C: Resolve Text-vs-Text overlaps (2 iterations, strictly contained within host card boxes)
    for (let iter = 0; iter < 2; iter++) {
      const boxes = textNodes.map((el) => ({ el, r: getRootRect(el) })).filter((b) => b.r);

      for (let i = 0; i < boxes.length; i++) {
        for (let j = i + 1; j < boxes.length; j++) {
          const a = boxes[i];
          const b = boxes[j];
          const overlapX =
            Math.min(a.r.x + a.r.width, b.r.x + b.r.width) - Math.max(a.r.x, b.r.x);
          const overlapY =
            Math.min(a.r.y + a.r.height, b.r.y + b.r.height) - Math.max(a.r.y, b.r.y);

          if (overlapX > 2 && overlapY > 1) {
            const hostA = findHostRect(a.r);
            const hostB = findHostRect(b.r);
            const push = overlapY / 2 + 4;
            if (a.r.y <= b.r.y) {
              nudgeText(a.el, 0, -push, hostA ? hostA.box : null);
              nudgeText(b.el, 0, push, hostB ? hostB.box : null);
            } else {
              nudgeText(a.el, 0, push, hostA ? hostA.box : null);
              nudgeText(b.el, 0, -push, hostB ? hostB.box : null);
            }
          }
        }
      }
    }

    // PASS D: Symmetrically widen card rects or shrink overly wide labels, then recompute padded viewBox
    try {
      const fullCanvasRects = bgRects.filter(
        (r) => r.box.width > svgBox.width * 0.85 && r.box.height > svgBox.height * 0.85
      );
      const boxRects = bgRects.filter((r) => !fullCanvasRects.includes(r));

      textNodes.forEach((textEl) => {
        const tb = getRootRect(textEl);
        if (!tb) return;
        const cx = tb.x + tb.width / 2;
        const cy = tb.y + tb.height / 2;
        const host = boxRects
          .filter(
            ({ box }) =>
              cx >= box.x &&
              cx <= box.x + box.width &&
              cy >= box.y &&
              cy <= box.y + box.height
          )
          .sort((a, b) => a.area - b.area)[0];
        if (!host || host.area > svgBox.width * svgBox.height * 0.65) return;
        const padX = 14;
        const maxAllowedWidth = host.box.width - padX;
        if (maxAllowedWidth > 20 && tb.width > maxAllowedWidth) {
          const currentFont =
            parseFloat(window.getComputedStyle(textEl).fontSize) ||
            parseFloat(textEl.getAttribute('font-size')) ||
            12;
          const ratio = maxAllowedWidth / tb.width;

          let widened = false;
          // If shrinking below 82% would hurt readability, try widening the enclosing <rect> card safely
          if (ratio < 0.82 && host.el && !host.el.getAttribute('transform')) {
            const neededW = Math.ceil(tb.width + padX + 8);
            const delta = neededW - host.box.width;
            if (delta > 0 && delta <= host.box.width * 0.75) {
              const candLeft = host.box.x - delta / 2;
              const candRight = candLeft + neededW;
              const collidesSibling = boxRects.some((other) => {
                if (other === host) return false;
                const yOverlap =
                  Math.min(host.box.y + host.box.height, other.box.y + other.box.height) -
                  Math.max(host.box.y, other.box.y);
                if (yOverlap <= 4) return false;
                return candLeft < other.box.x + other.box.width - 6 && candRight > other.box.x + 6;
              });
              if (!collidesSibling) {
                const attrX = parseFloat(host.el.getAttribute('x') || String(host.box.x));
                const attrW = parseFloat(host.el.getAttribute('width') || String(host.box.width));
                if (Number.isFinite(attrX) && Number.isFinite(attrW)) {
                  host.el.setAttribute('x', (attrX - delta / 2).toFixed(1));
                  host.el.setAttribute('width', (attrW + delta).toFixed(1));
                  const updatedBox = getRootRect(host.el);
                  if (updatedBox) host.box = updatedBox;
                  widened = true;
                }
              }
            }
          }

          if (!widened) {
            const newSize = Math.max(8.5, Math.floor(currentFont * ratio * 10) / 10);
            textEl.setAttribute('font-size', String(newSize));
          }
        }
        const postTb = getRootRect(textEl);
        if (postTb) {
          const postCx = postTb.x + postTb.width / 2;
          const postCy = postTb.y + postTb.height / 2;
          const nearFractionBar = fractionLines.some(
            (fl) => postCx >= fl.minX - 14 && postCx <= fl.maxX + 14 && Math.abs(postCy - fl.y) <= 24
          );
          if (!nearFractionBar) {
            nudgeText(textEl, 0, 0, host.box);
            let fixDx = 0;
            let fixDy = 0;
            if (postTb.x < host.box.x + 5) fixDx = (host.box.x + 5) - postTb.x;
            else if (postTb.x + postTb.width > host.box.x + host.box.width - 5) fixDx = (host.box.x + host.box.width - 5) - (postTb.x + postTb.width);
            if (postTb.y < host.box.y + 4) fixDy = (host.box.y + 4) - postTb.y;
            else if (postTb.y + postTb.height > host.box.y + host.box.height - 4) fixDy = (host.box.y + host.box.height - 4) - (postTb.y + postTb.height);
            if (Math.abs(fixDx) > 0.5 || Math.abs(fixDy) > 0.5) {
              nudgeText(textEl, fixDx, fixDy, host.box);
            }
          }
        }
      });

      // Expand viewBox to fit all repaired elements, and resize full-bleed canvas background frames cleanly
      fullCanvasRects.forEach((r) => r.el?.setAttribute('display', 'none'));
      const finalBox = svg.getBBox();
      fullCanvasRects.forEach((r) => r.el?.removeAttribute('display'));

      const pad = 22;
      const newX = Math.floor(finalBox.x - pad);
      const newY = Math.floor(finalBox.y - pad);
      const newW = Math.ceil(finalBox.width + pad * 2);
      const newH = Math.ceil(finalBox.height + pad * 2);
      svg.setAttribute('viewBox', `${newX} ${newY} ${newW} ${newH}`);
      svg.setAttribute('width', '100%');
      svg.removeAttribute('height');
      svg.style.overflow = 'visible';

      fullCanvasRects.forEach((r) => {
        if (r.el && !r.el.getAttribute('transform')) {
          r.el.setAttribute('x', String(newX));
          r.el.setAttribute('y', String(newY));
          r.el.setAttribute('width', String(newW));
          r.el.setAttribute('height', String(newH));
        }
      });
    } catch {
      // Ignore if SVG detached during render
    }

    svg.dataset.svgFixed = 'true';
  };

  // Process SVGs in small chunks across animation frames so large units (e.g., BEEE Unit 1) never freeze the UI thread
  const BATCH_SIZE = 4;
  let cursor = 0;
  const runBatch = () => {
    const end = Math.min(cursor + BATCH_SIZE, pendingSvgs.length);
    for (; cursor < end; cursor++) {
      repairSingleSvg(pendingSvgs[cursor]);
    }
    if (cursor < pendingSvgs.length && typeof requestAnimationFrame === 'function') {
      requestAnimationFrame(runBatch);
    }
  };
  runBatch();
}

function getElementRootRect(el, invRootCTM) {
  const r = el.getBoundingClientRect();
  if (r.width === 0 && r.height === 0) return null;
  const p1 = new DOMPoint(r.left, r.top).matrixTransform(invRootCTM);
  const p2 = new DOMPoint(r.right, r.bottom).matrixTransform(invRootCTM);
  return {
    x: Math.min(p1.x, p2.x),
    y: Math.min(p1.y, p2.y),
    width: Math.abs(p2.x - p1.x),
    height: Math.abs(p2.y - p1.y)
  };
}

function getEffectiveBackground(el) {
  let node = el;
  while (node && node !== document.documentElement) {
    const bg = window.getComputedStyle(node).backgroundColor;
    if (bg && bg !== 'rgba(0, 0, 0, 0)' && bg !== 'transparent') {
      return bg;
    }
    node = node.parentElement;
  }
  return '#0f172a';
}

function isOpaqueRgbColor(colorStr) {
  if (!colorStr || !/^rgba?\(/i.test(colorStr)) return false;
  const nums = colorStr.match(/[\d.]+/g);
  if (!nums || nums.length < 3) return false;
  if (nums.length >= 4 && parseFloat(nums[3]) < 0.85) return false;
  return true;
}

function isColorDark(colorStr, threshold = 0.35) {
  if (!colorStr) return false;
  const nums = colorStr.match(/[\d.]+/g);
  if (!nums || nums.length < 3) return false;
  const [r, g, b] = nums.slice(0, 3).map((v) => Number(v) / 255);
  const lum = 0.2126 * r + 0.7152 * g + 0.0722 * b;
  return lum < threshold;
}
