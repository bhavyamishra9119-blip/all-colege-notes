import React, { useEffect, useMemo, useRef, useState } from 'react';
import { getQuestionFigureHtml } from '../utils/questionFigureSvg';

const SUB_DIGITS = { '0': '₀', '1': '₁', '2': '₂', '3': '₃', '4': '₄', '5': '₅', '6': '₆', '7': '₇', '8': '₈', '9': '₉' };
const toSub = (s) => String(s).replace(/[0-9]/g, (d) => SUB_DIGITS[d] || d);

function svgWrap(inner, viewBox = '0 0 420 200') {
  return `<svg viewBox="${viewBox}" width="100%" data-dark-svg="true" style="display:block;border-radius:8px;background:#0b1220;" xmlns="http://www.w3.org/2000/svg">${inner}</svg>`;
}

function buildSourceTransformSlides(q = '', ans = '') {
  const s = `${q} ${ans}`;
  if (!/source transform/i.test(s)) return null;

  const vMatches = [...String(q).matchAll(/(\d+(?:\.\d+)?)\s*(?:\\text\{)?\s*V\b/gi)].map((m) => Number(m[1]));
  const rMatches = [...String(q).matchAll(/(\d+(?:\.\d+)?)\s*(?:\\,)?\s*(?:\\Omega|Ω|\bohm)/gi)].map((m) => Number(m[1]));
  const v1 = vMatches[0] ?? 18;
  const v2 = vMatches[1] ?? 12;
  const rl = rMatches.length >= 3 ? rMatches[0] : 6;
  const r1 = rMatches.length >= 3 ? rMatches[1] : (rMatches[0] ?? 3);
  const r2 = rMatches.length >= 3 ? rMatches[2] : (rMatches[1] ?? 6);
  const i1 = Number((v1 / r1).toFixed(2));
  const i2 = Number((v2 / r2).toFixed(2));
  const ieq = Number((i1 + i2).toFixed(2));
  const req = Number(((r1 * r2) / (r1 + r2)).toFixed(2));
  const veq = Number((ieq * req).toFixed(2));
  const il = Number((veq / (req + rl)).toFixed(2));

  const resZigH = (x, y) =>
    `<path d="M ${x} ${y} L ${x + 6} ${y - 6} L ${x + 14} ${y + 6} L ${x + 22} ${y - 6} L ${x + 30} ${y + 6} L ${x + 36} ${y}" fill="none" stroke="#f59e0b" stroke-width="2.2" stroke-linejoin="round"/>`;
  const resZigV = (x, y) =>
    `<path d="M ${x} ${y} L ${x - 6} ${y + 6} L ${x + 6} ${y + 14} L ${x - 6} ${y + 22} L ${x + 6} ${y + 30} L ${x} ${y + 36}" fill="none" stroke="#f59e0b" stroke-width="2.2" stroke-linejoin="round"/>`;
  const resZigLoad = (x, y) =>
    `<path d="M ${x} ${y} L ${x - 6} ${y + 6} L ${x + 6} ${y + 14} L ${x - 6} ${y + 22} L ${x + 6} ${y + 30} L ${x} ${y + 36}" fill="none" stroke="#34d399" stroke-width="2.4" stroke-linejoin="round"/>`;

  return [
    {
      label: 'Circuit',
      summary: `Given: (${v1} V + ${r1} Ω) ∥ (${v2} V + ${r2} Ω) across R${toSub('L')} = ${rl} Ω`,
      svg: svgWrap(`
        <line x1="65" y1="36" x2="355" y2="36" stroke="#94a3b8" stroke-width="2"/>
        <line x1="65" y1="164" x2="355" y2="164" stroke="#94a3b8" stroke-width="2"/>
        <!-- Branch 1: V1 + R1 -->
        <line x1="65" y1="36" x2="65" y2="54" stroke="#94a3b8" stroke-width="2"/>
        ${resZigV(65, 54)}
        <text x="80" y="75" fill="#fcd34d" font-size="10.5" font-weight="700">${r1} Ω</text>
        <line x1="65" y1="90" x2="65" y2="105" stroke="#94a3b8" stroke-width="2"/>
        <circle cx="65" cy="123" r="18" fill="#1e293b" stroke="#60a5fa" stroke-width="2.2"/>
        <text x="65" y="119" text-anchor="middle" fill="#f8fafc" font-size="11" font-weight="700">+</text>
        <text x="65" y="132" text-anchor="middle" fill="#f8fafc" font-size="11" font-weight="700">−</text>
        <text x="38" y="127" text-anchor="end" fill="#93c5fd" font-size="10.5" font-weight="700">${v1} V</text>
        <line x1="65" y1="141" x2="65" y2="164" stroke="#94a3b8" stroke-width="2"/>
        <!-- Branch 2: V2 + R2 -->
        <line x1="210" y1="36" x2="210" y2="54" stroke="#94a3b8" stroke-width="2"/>
        ${resZigV(210, 54)}
        <text x="225" y="75" fill="#fcd34d" font-size="10.5" font-weight="700">${r2} Ω</text>
        <line x1="210" y1="90" x2="210" y2="105" stroke="#94a3b8" stroke-width="2"/>
        <circle cx="210" cy="123" r="18" fill="#1e293b" stroke="#60a5fa" stroke-width="2.2"/>
        <text x="210" y="119" text-anchor="middle" fill="#f8fafc" font-size="11" font-weight="700">+</text>
        <text x="210" y="132" text-anchor="middle" fill="#f8fafc" font-size="11" font-weight="700">−</text>
        <text x="184" y="127" text-anchor="end" fill="#93c5fd" font-size="10.5" font-weight="700">${v2} V</text>
        <line x1="210" y1="141" x2="210" y2="164" stroke="#94a3b8" stroke-width="2"/>
        <!-- Load RL -->
        <line x1="355" y1="36" x2="355" y2="82" stroke="#34d399" stroke-width="2"/>
        ${resZigLoad(355, 82)}
        <line x1="355" y1="118" x2="355" y2="164" stroke="#34d399" stroke-width="2"/>
        <text x="369" y="100" fill="#6ee7b7" font-size="10.5" font-weight="700">R<tspan dy="2" font-size="8">L</tspan><tspan dy="-2">=${rl} Ω</tspan></text>
        <text x="210" y="190" text-anchor="middle" fill="#94a3b8" font-size="10">Original Parallel Voltage Sources</text>
      `)
    },
    {
      label: 'Step 1',
      summary: `V→I transform: I₁ = ${v1}/${r1} = ${i1} A ∥ ${r1} Ω,  I₂ = ${v2}/${r2} = ${i2} A ∥ ${r2} Ω`,
      svg: svgWrap(`
        <line x1="50" y1="36" x2="370" y2="36" stroke="#94a3b8" stroke-width="2"/>
        <line x1="50" y1="164" x2="370" y2="164" stroke="#94a3b8" stroke-width="2"/>
        <!-- I1 -->
        <line x1="50" y1="36" x2="50" y2="82" stroke="#38bdf8" stroke-width="2"/>
        <circle cx="50" cy="100" r="18" fill="#1e293b" stroke="#38bdf8" stroke-width="2.2"/>
        <path d="M50 110 L50 90 M44 96 L50 90 L56 96" fill="none" stroke="#38bdf8" stroke-width="2"/>
        <text x="50" y="132" text-anchor="middle" fill="#7dd3fc" font-size="10" font-weight="700">${i1} A</text>
        <line x1="50" y1="118" x2="50" y2="164" stroke="#38bdf8" stroke-width="2"/>
        <!-- R1 -->
        <line x1="120" y1="36" x2="120" y2="82" stroke="#f59e0b" stroke-width="2"/>
        ${resZigV(120, 82)}
        <text x="134" y="103" fill="#fcd34d" font-size="10" font-weight="700">${r1} Ω</text>
        <line x1="120" y1="118" x2="120" y2="164" stroke="#f59e0b" stroke-width="2"/>
        <!-- I2 -->
        <line x1="205" y1="36" x2="205" y2="82" stroke="#38bdf8" stroke-width="2"/>
        <circle cx="205" cy="100" r="18" fill="#1e293b" stroke="#38bdf8" stroke-width="2.2"/>
        <path d="M205 110 L205 90 M199 96 L205 90 L211 96" fill="none" stroke="#38bdf8" stroke-width="2"/>
        <text x="205" y="132" text-anchor="middle" fill="#7dd3fc" font-size="10" font-weight="700">${i2} A</text>
        <line x1="205" y1="118" x2="205" y2="164" stroke="#38bdf8" stroke-width="2"/>
        <!-- R2 -->
        <line x1="275" y1="36" x2="275" y2="82" stroke="#f59e0b" stroke-width="2"/>
        ${resZigV(275, 82)}
        <text x="289" y="103" fill="#fcd34d" font-size="10" font-weight="700">${r2} Ω</text>
        <line x1="275" y1="118" x2="275" y2="164" stroke="#f59e0b" stroke-width="2"/>
        <!-- Load -->
        <line x1="370" y1="36" x2="370" y2="82" stroke="#34d399" stroke-width="2"/>
        ${resZigLoad(370, 82)}
        <line x1="370" y1="118" x2="370" y2="164" stroke="#34d399" stroke-width="2"/>
        <text x="355" y="103" text-anchor="end" fill="#6ee7b7" font-size="10" font-weight="700">${rl} Ω</text>
        <text x="210" y="190" text-anchor="middle" fill="#94a3b8" font-size="10">Equivalent Parallel Current Sources</text>
      `)
    },
    {
      label: 'Step 2',
      summary: `Combine: Iₑq = ${i1} + ${i2} = ${ieq} A  ∥  Rₑq = ${r1} ∥ ${r2} = ${req} Ω`,
      svg: svgWrap(`
        <line x1="95" y1="36" x2="335" y2="36" stroke="#94a3b8" stroke-width="2"/>
        <line x1="95" y1="164" x2="335" y2="164" stroke="#94a3b8" stroke-width="2"/>
        <!-- Ieq -->
        <line x1="95" y1="36" x2="95" y2="82" stroke="#38bdf8" stroke-width="2.2"/>
        <circle cx="95" cy="100" r="19" fill="#1e293b" stroke="#38bdf8" stroke-width="2.4"/>
        <path d="M95 111 L95 89 M88 96 L95 89 L102 96" fill="none" stroke="#38bdf8" stroke-width="2.2"/>
        <text x="68" y="104" text-anchor="end" fill="#7dd3fc" font-size="10.5" font-weight="700">I<tspan dy="2" font-size="8">eq</tspan><tspan dy="-2"> = ${ieq} A</tspan></text>
        <line x1="95" y1="119" x2="95" y2="164" stroke="#38bdf8" stroke-width="2.2"/>
        <!-- Req -->
        <line x1="215" y1="36" x2="215" y2="82" stroke="#f59e0b" stroke-width="2.2"/>
        ${resZigV(215, 82)}
        <text x="230" y="103" fill="#fcd34d" font-size="10.5" font-weight="700">R<tspan dy="2" font-size="8">eq</tspan><tspan dy="-2"> = ${req} Ω</tspan></text>
        <line x1="215" y1="118" x2="215" y2="164" stroke="#f59e0b" stroke-width="2.2"/>
        <!-- Load -->
        <line x1="335" y1="36" x2="335" y2="82" stroke="#34d399" stroke-width="2.2"/>
        ${resZigLoad(335, 82)}
        <line x1="335" y1="118" x2="335" y2="164" stroke="#34d399" stroke-width="2.2"/>
        <text x="350" y="103" fill="#6ee7b7" font-size="10.5" font-weight="700">${rl} Ω</text>
        <text x="210" y="190" text-anchor="middle" fill="#94a3b8" font-size="10">Combined Single Current Source</text>
      `)
    },
    {
      label: 'Step 3–4',
      summary: `I→V: Vₑq = ${ieq}×${req} = ${veq} V in series with ${req} Ω → Iₗ = ${veq}/(${req}+${rl}) = ${il} A`,
      svg: svgWrap(`
        <line x1="85" y1="42" x2="180" y2="42" stroke="#94a3b8" stroke-width="2.2"/>
        ${resZigH(180, 42)}
        <text x="198" y="26" text-anchor="middle" fill="#fcd34d" font-size="10.5" font-weight="700">R<tspan dy="2" font-size="8">eq</tspan><tspan dy="-2"> = ${req} Ω</tspan></text>
        <line x1="216" y1="42" x2="335" y2="42" stroke="#34d399" stroke-width="2.2"/>
        <!-- Current Arrow -->
        <polygon points="274,37 284,42 274,47" fill="#fb7185"/>
        <text x="279" y="28" text-anchor="middle" fill="#fda4af" font-size="10.5" font-weight="700">I<tspan dy="2" font-size="8">L</tspan><tspan dy="-2"> = ${il} A</tspan></text>
        <!-- Veq -->
        <line x1="85" y1="42" x2="85" y2="82" stroke="#94a3b8" stroke-width="2.2"/>
        <circle cx="85" cy="102" r="20" fill="#1e293b" stroke="#60a5fa" stroke-width="2.4"/>
        <text x="85" y="98" text-anchor="middle" fill="#f8fafc" font-size="12" font-weight="700">+</text>
        <text x="85" y="112" text-anchor="middle" fill="#f8fafc" font-size="12" font-weight="700">−</text>
        <text x="58" y="106" text-anchor="end" fill="#93c5fd" font-size="10.5" font-weight="700">${veq} V</text>
        <line x1="85" y1="122" x2="85" y2="160" stroke="#94a3b8" stroke-width="2.2"/>
        <!-- Load RL -->
        <line x1="335" y1="42" x2="335" y2="84" stroke="#34d399" stroke-width="2.2"/>
        ${resZigLoad(335, 84)}
        <line x1="335" y1="120" x2="335" y2="160" stroke="#34d399" stroke-width="2.2"/>
        <text x="350" y="105" fill="#6ee7b7" font-size="10.5" font-weight="700">R<tspan dy="2" font-size="8">L</tspan><tspan dy="-2">=${rl} Ω</tspan></text>
        <line x1="85" y1="160" x2="335" y2="160" stroke="#94a3b8" stroke-width="2.2"/>
        <text x="210" y="190" text-anchor="middle" fill="#6ee7b7" font-size="10.5" font-weight="700">Final Equivalent Circuit: I<tspan dy="2" font-size="8">L</tspan><tspan dy="-2"> = ${il} A</tspan></text>
      `)
    }
  ];
}

function renderTheoremCircuitSvg({
  shortV1 = false,
  openI1 = false,
  loadMode = 'load', // 'load' | 'open' | 'short'
  highlight = '',    // 'load' | 'v1' | 'i1' | 'ab'
  probeBadge = '',
  footer = '',
  eqMode = null      // null | 'thevenin' | 'norton'
} = {}) {
  const resZigV = (x, y, color = '#f59e0b') =>
    `<path d="M ${x} ${y} L ${x - 6} ${y + 6} L ${x + 6} ${y + 14} L ${x - 6} ${y + 22} L ${x + 6} ${y + 30} L ${x} ${y + 36}" fill="none" stroke="${color}" stroke-width="2.2" stroke-linejoin="round"/>`;
  const resZigH = (x, y, color = '#f59e0b') =>
    `<path d="M ${x} ${y} L ${x + 6} ${y - 6} L ${x + 14} ${y + 6} L ${x + 22} ${y - 6} L ${x + 30} ${y + 6} L ${x + 36} ${y}" fill="none" stroke="${color}" stroke-width="2.2" stroke-linejoin="round"/>`;

  if (eqMode === 'thevenin') {
    return svgWrap(`
      <line x1="85" y1="44" x2="178" y2="44" stroke="#94a3b8" stroke-width="2.2"/>
      ${resZigH(178, 44, '#f59e0b')}
      <text x="196" y="26" text-anchor="middle" fill="#fcd34d" font-size="10.5" font-weight="700">R<tspan dy="2" font-size="8">th</tspan></text>
      <line x1="214" y1="44" x2="335" y2="44" stroke="#34d399" stroke-width="2.2"/>
      <polygon points="274,39 284,44 274,49" fill="#fb7185"/>
      <text x="279" y="28" text-anchor="middle" fill="#fda4af" font-size="10" font-weight="700">I<tspan dy="2" font-size="7.5">L</tspan></text>
      <line x1="85" y1="44" x2="85" y2="82" stroke="#94a3b8" stroke-width="2.2"/>
      <circle cx="85" cy="102" r="20" fill="#1e293b" stroke="#60a5fa" stroke-width="2.4"/>
      <text x="85" y="98" text-anchor="middle" fill="#f8fafc" font-size="12" font-weight="700">+</text>
      <text x="85" y="112" text-anchor="middle" fill="#f8fafc" font-size="12" font-weight="700">−</text>
      <text x="58" y="106" text-anchor="end" fill="#93c5fd" font-size="10.5" font-weight="700">V<tspan dy="2" font-size="8">th</tspan></text>
      <line x1="85" y1="122" x2="85" y2="160" stroke="#94a3b8" stroke-width="2.2"/>
      <line x1="335" y1="44" x2="335" y2="84" stroke="#34d399" stroke-width="2.2"/>
      ${resZigV(335, 84, '#34d399')}
      <line x1="335" y1="120" x2="335" y2="160" stroke="#34d399" stroke-width="2.2"/>
      <text x="350" y="105" fill="#6ee7b7" font-size="10.5" font-weight="700">R<tspan dy="2" font-size="8">L</tspan></text>
      <line x1="85" y1="160" x2="335" y2="160" stroke="#94a3b8" stroke-width="2.2"/>
      <text x="210" y="189" text-anchor="middle" fill="#6ee7b7" font-size="10" font-weight="700">${footer || 'Thevenin Equivalent: Iₗ = Vₜₕ / (Rₜₕ + Rₗ)'}</text>
    `);
  }

  if (eqMode === 'norton') {
    return svgWrap(`
      <line x1="95" y1="40" x2="335" y2="40" stroke="#94a3b8" stroke-width="2.2"/>
      <line x1="95" y1="160" x2="335" y2="160" stroke="#94a3b8" stroke-width="2.2"/>
      <line x1="95" y1="40" x2="95" y2="82" stroke="#38bdf8" stroke-width="2.2"/>
      <circle cx="95" cy="100" r="19" fill="#1e293b" stroke="#38bdf8" stroke-width="2.4"/>
      <path d="M95 111 L95 89 M88 96 L95 89 L102 96" fill="none" stroke="#38bdf8" stroke-width="2.2"/>
      <text x="68" y="104" text-anchor="end" fill="#7dd3fc" font-size="10.5" font-weight="700">I<tspan dy="2" font-size="8">N</tspan></text>
      <line x1="95" y1="119" x2="95" y2="160" stroke="#38bdf8" stroke-width="2.2"/>
      <line x1="215" y1="40" x2="215" y2="82" stroke="#f59e0b" stroke-width="2.2"/>
      ${resZigV(215, 82, '#f59e0b')}
      <text x="230" y="103" fill="#fcd34d" font-size="10.5" font-weight="700">R<tspan dy="2" font-size="8">N</tspan></text>
      <line x1="215" y1="118" x2="215" y2="160" stroke="#f59e0b" stroke-width="2.2"/>
      <line x1="335" y1="40" x2="335" y2="82" stroke="#34d399" stroke-width="2.2"/>
      ${resZigV(335, 82, '#34d399')}
      <line x1="335" y1="118" x2="335" y2="160" stroke="#34d399" stroke-width="2.2"/>
      <text x="350" y="103" fill="#6ee7b7" font-size="10.5" font-weight="700">R<tspan dy="2" font-size="8">L</tspan></text>
      <text x="210" y="189" text-anchor="middle" fill="#6ee7b7" font-size="10" font-weight="700">${footer || 'Norton Equivalent: Iₗ = Iₙ · Rₙ / (Rₙ + Rₗ)'}</text>
    `);
  }

  // Shared parametric topology (identical coordinates across EVERY step so students see what changed)
  const v1Stroke = highlight === 'v1' ? '#38bdf8' : '#60a5fa';
  const i1Stroke = highlight === 'i1' ? '#38bdf8' : '#38bdf8';
  const abColor = highlight === 'ab' || highlight === 'load' ? '#34d399' : '#94a3b8';

  const v1Branch = shortV1
    ? `
      <line x1="70" y1="40" x2="70" y2="160" stroke="#f59e0b" stroke-width="2.4" stroke-dasharray="5 4"/>
      <rect x="14" y="88" width="48" height="24" rx="5" fill="#1e293b" stroke="#f59e0b" stroke-width="1"/>
      <text x="38" y="99" text-anchor="middle" fill="#fcd34d" font-size="8.2" font-weight="700">Shorted</text>
      <text x="38" y="108" text-anchor="middle" fill="#fde68a" font-size="7.8">(0 V)</text>
    `
    : `
      <line x1="70" y1="40" x2="70" y2="58" stroke="#94a3b8" stroke-width="2"/>
      ${resZigV(70, 58, '#f59e0b')}
      <text x="84" y="79" fill="#fcd34d" font-size="9.5" font-weight="700">R<tspan dy="2" font-size="7">1</tspan></text>
      <line x1="70" y1="94" x2="70" y2="106" stroke="#94a3b8" stroke-width="2"/>
      <circle cx="70" cy="124" r="18" fill="#1e293b" stroke="${v1Stroke}" stroke-width="2.3"/>
      <text x="70" y="120" text-anchor="middle" fill="#f8fafc" font-size="11" font-weight="700">+</text>
      <text x="70" y="133" text-anchor="middle" fill="#f8fafc" font-size="11" font-weight="700">−</text>
      <text x="44" y="128" text-anchor="end" fill="#93c5fd" font-size="10" font-weight="700">V<tspan dy="2" font-size="7.5">1</tspan></text>
      <line x1="70" y1="142" x2="70" y2="160" stroke="#94a3b8" stroke-width="2"/>
    `;

  const i1Branch = openI1
    ? `
      <line x1="205" y1="40" x2="205" y2="80" stroke="#64748b" stroke-width="2" stroke-dasharray="4 4"/>
      <line x1="205" y1="120" x2="205" y2="160" stroke="#64748b" stroke-width="2" stroke-dasharray="4 4"/>
      <circle cx="205" cy="80" r="3.5" fill="#0b1220" stroke="#fb7185" stroke-width="1.8"/>
      <circle cx="205" cy="120" r="3.5" fill="#0b1220" stroke="#fb7185" stroke-width="1.8"/>
      <rect x="215" y="88" width="52" height="24" rx="5" fill="#1e293b" stroke="#fb7185" stroke-width="1"/>
      <text x="241" y="99" text-anchor="middle" fill="#fda4af" font-size="8.2" font-weight="700">Opened</text>
      <text x="241" y="108" text-anchor="middle" fill="#fecdd3" font-size="7.8">(0 A)</text>
    `
    : `
      <line x1="205" y1="40" x2="205" y2="82" stroke="${i1Stroke}" stroke-width="2"/>
      <circle cx="205" cy="100" r="18" fill="#1e293b" stroke="${i1Stroke}" stroke-width="2.3"/>
      <path d="M205 110 L205 90 M199 96 L205 90 L211 96" fill="none" stroke="${i1Stroke}" stroke-width="2"/>
      <text x="180" y="104" text-anchor="end" fill="#7dd3fc" font-size="10" font-weight="700">I<tspan dy="2" font-size="7.5">1</tspan></text>
      <line x1="205" y1="118" x2="205" y2="160" stroke="${i1Stroke}" stroke-width="2"/>
    `;

  const loadBranch = loadMode === 'open'
    ? `
      <circle cx="340" cy="40" r="4" fill="#0b1220" stroke="${abColor}" stroke-width="2"/>
      <circle cx="340" cy="160" r="4" fill="#0b1220" stroke="${abColor}" stroke-width="2"/>
      <text x="352" y="44" fill="#6ee7b7" font-size="10.5" font-weight="700">A</text>
      <text x="352" y="164" fill="#6ee7b7" font-size="10.5" font-weight="700">B</text>
      <text x="340" y="104" text-anchor="middle" fill="#fcd34d" font-size="9.2" font-weight="700">Open (R<tspan dy="2" font-size="7">L</tspan><tspan dy="-2"> removed)</tspan></text>
    `
    : loadMode === 'short'
      ? `
        <line x1="340" y1="40" x2="340" y2="160" stroke="#fb7185" stroke-width="2.5"/>
        <polygon points="335,104 340,114 345,104" fill="#fb7185"/>
        <circle cx="340" cy="40" r="4" fill="#0b1220" stroke="#fb7185" stroke-width="2"/>
        <circle cx="340" cy="160" r="4" fill="#0b1220" stroke="#fb7185" stroke-width="2"/>
        <text x="352" y="44" fill="#fda4af" font-size="10.5" font-weight="700">A</text>
        <text x="352" y="164" fill="#fda4af" font-size="10.5" font-weight="700">B</text>
        <text x="354" y="103" fill="#fda4af" font-size="10" font-weight="700">I<tspan dy="2" font-size="7.5">sc</tspan><tspan dy="-2"> = I</tspan><tspan dy="2" font-size="7.5">N</tspan></text>
      `
      : `
        <line x1="340" y1="40" x2="340" y2="82" stroke="${abColor}" stroke-width="2"/>
        ${resZigV(340, 82, '#34d399')}
        <line x1="340" y1="118" x2="340" y2="160" stroke="${abColor}" stroke-width="2"/>
        <circle cx="340" cy="40" r="3.5" fill="#0b1220" stroke="#34d399" stroke-width="1.8"/>
        <circle cx="340" cy="160" r="3.5" fill="#0b1220" stroke="#34d399" stroke-width="1.8"/>
        <text x="352" y="44" fill="#6ee7b7" font-size="10" font-weight="700">A</text>
        <text x="352" y="164" fill="#6ee7b7" font-size="10" font-weight="700">B</text>
        <text x="355" y="103" fill="#6ee7b7" font-size="10" font-weight="700">R<tspan dy="2" font-size="7.5">L</tspan></text>
      `;

  const badge = probeBadge
    ? `<rect x="220" y="10" width="128" height="20" rx="10" fill="#1e293b" stroke="#38bdf8" stroke-width="1.1"/><text x="284" y="23.5" text-anchor="middle" fill="#7dd3fc" font-size="8.6" font-weight="700">${probeBadge}</text>`
    : '';

  return svgWrap(`
    ${badge}
    <line x1="70" y1="40" x2="340" y2="40" stroke="#94a3b8" stroke-width="2"/>
    <line x1="70" y1="160" x2="340" y2="160" stroke="#94a3b8" stroke-width="2"/>
    ${v1Branch}
    ${i1Branch}
    ${loadBranch}
    <text x="210" y="189" text-anchor="middle" fill="#94a3b8" font-size="9.6" font-weight="700">${footer}</text>
  `);
}

function buildGenericTheoremSlides(q = '', subjectId = '', explicitFigure = null) {
  const s = String(q).toLowerCase();
  if (/thevenin/i.test(s)) {
    return [
      { label: 'Circuit', summary: 'Identify load Rₗ across terminals A–B', svg: renderTheoremCircuitSvg({ highlight: 'load', footer: 'Original Network with Load Rₗ' }) },
      { label: 'Step 1 (Rₜₕ)', summary: 'Remove Rₗ, short V₁ (0 V), open I₁ (0 A) → look into A–B', svg: renderTheoremCircuitSvg({ shortV1: true, openI1: true, loadMode: 'open', highlight: 'ab', probeBadge: 'Find Rₜₕ looking into A–B', footer: 'Deactivated Sources → Equivalent Rₜₕ' }) },
      { label: 'Step 2 (Vₜₕ)', summary: 'Restore sources with Rₗ removed → find open-circuit V_AB', svg: renderTheoremCircuitSvg({ loadMode: 'open', highlight: 'ab', probeBadge: 'Vₜₕ = V_AB (open)', footer: 'Open-Circuit Voltage Across A–B' }) },
      { label: 'Step 3', summary: 'Replace network with Vₜₕ in series with Rₜₕ + reconnect Rₗ', svg: renderTheoremCircuitSvg({ eqMode: 'thevenin', footer: 'Final Equivalent: Iₗ = Vₜₕ / (Rₜₕ + Rₗ)' }) }
    ];
  }
  if (/norton/i.test(s)) {
    return [
      { label: 'Circuit', summary: 'Identify load Rₗ across terminals A–B', svg: renderTheoremCircuitSvg({ highlight: 'load', footer: 'Original Network with Load Rₗ' }) },
      { label: 'Step 1 (Iₙ)', summary: 'Short terminals A–B and solve short-circuit current Iₛc = Iₙ', svg: renderTheoremCircuitSvg({ loadMode: 'short', probeBadge: 'Short A–B → Find Iₙ', footer: 'Short-Circuit Current Through A–B' }) },
      { label: 'Step 2 (Rₙ)', summary: 'Short V₁ (0 V), open I₁ (0 A) → compute Rₙ looking into A–B', svg: renderTheoremCircuitSvg({ shortV1: true, openI1: true, loadMode: 'open', highlight: 'ab', probeBadge: 'Find Rₙ = Rₜₕ', footer: 'Deactivated Sources → Equivalent Rₙ' }) },
      { label: 'Step 3', summary: 'Reconnect load Rₗ in parallel with (Iₙ, Rₙ)', svg: renderTheoremCircuitSvg({ eqMode: 'norton', footer: 'Final Equivalent: Iₗ = Iₙ · Rₙ / (Rₙ + Rₗ)' }) }
    ];
  }
  if (/superposition/i.test(s)) {
    return [
      { label: 'Circuit', summary: 'Both independent sources V₁ & I₁ active together', svg: renderTheoremCircuitSvg({ footer: 'Original Multi-Source Network' }) },
      { label: 'Case 1', summary: 'Keep V₁ active only → Open current source I₁ (0 A)', svg: renderTheoremCircuitSvg({ openI1: true, highlight: 'v1', probeBadge: 'Only V₁ Active', footer: 'Partial Response Iₗ′ due to V₁' }) },
      { label: 'Case 2', summary: 'Keep I₁ active only → Short voltage source V₁ (0 V)', svg: renderTheoremCircuitSvg({ shortV1: true, highlight: 'i1', probeBadge: 'Only I₁ Active', footer: 'Partial Response Iₗ″ due to I₁' }) },
      { label: 'Total', summary: 'Algebraically sum responses: Iₗ = Iₗ′ + Iₗ″', svg: renderTheoremCircuitSvg({ highlight: 'load', probeBadge: 'Iₗ = Iₗ′ + Iₗ″', footer: 'Superposition Sum (linear only — not Power!)' }) }
    ];
  }
  const single = getQuestionFigureHtml(q, subjectId, explicitFigure);
  if (!single) return null;
  return [{ label: 'Diagram', summary: 'Reference diagram pinned alongside solution steps', svg: single }];
}

export default function AssignmentStepDeck({ item, subjectId, proseRef }) {
  const slides = useMemo(() => {
    if (Array.isArray(item?.stepDiagrams) && item.stepDiagrams.length > 0) return item.stepDiagrams;
    return (
      buildSourceTransformSlides(item?.q, item?.ans) ||
      buildGenericTheoremSlides(item?.q, subjectId, item?.figure)
    );
  }, [item?.q, item?.ans, item?.figure, item?.stepDiagrams, subjectId]);

  const [activeIdx, setActiveIdx] = useState(0);
  const [isPinned, setIsPinned] = useState(true);
  const manualLockRef = useRef(false);
  const lockTimerRef = useRef(null);

  useEffect(() => {
    setActiveIdx(0);
  }, [item?.id]);

  useEffect(() => {
    if (!slides || slides.length <= 1 || !proseRef?.current) return undefined;
    let rafId = 0;

    const syncToScroll = () => {
      rafId = 0;
      if (manualLockRef.current || !proseRef.current) return;
      const steps = proseRef.current.querySelectorAll('.asg-step-card');
      if (!steps.length) return;
      const focusY = window.innerHeight * 0.42;
      let hitIdx = -1;
      for (let i = 0; i < steps.length; i++) {
        if (steps[i].getBoundingClientRect().top <= focusY) hitIdx = i;
        else break;
      }
      if (hitIdx < 0) setActiveIdx(0);
      else setActiveIdx(Math.min(hitIdx, slides.length - 1));
    };

    const onScroll = () => {
      if (!rafId) rafId = requestAnimationFrame(syncToScroll);
    };

    window.addEventListener('scroll', onScroll, { passive: true });
    return () => {
      if (rafId) cancelAnimationFrame(rafId);
      window.removeEventListener('scroll', onScroll);
    };
  }, [slides, proseRef]);

  useEffect(() => () => clearTimeout(lockTimerRef.current), []);

  if (!slides || !slides.length) return null;

  const current = slides[Math.min(activeIdx, slides.length - 1)];
  const selectStep = (nextIdx) => {
    manualLockRef.current = true;
    clearTimeout(lockTimerRef.current);
    lockTimerRef.current = setTimeout(() => { manualLockRef.current = false; }, 3500);
    setActiveIdx(nextIdx);
  };

  return (
    <div className={`step-sync-deck-col ${isPinned ? 'is-pinned' : ''}`}>
      <div className="step-diagram-deck" style={{ margin: 0 }}>
        <div className="step-deck-toolbar" style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', gap: '8px', flexWrap: 'wrap', padding: '8px 10px' }}>
          <span className="step-deck-badge" style={{ fontSize: '0.72rem', fontWeight: 800, color: '#38bdf8' }}>
            📐 SOLUTION STEP {activeIdx + 1} / {slides.length}
          </span>
          <button
            type="button"
            className="step-deck-pin-btn"
            aria-pressed={isPinned}
            onClick={() => setIsPinned((p) => !p)}
            style={{ fontSize: '0.7rem', padding: '3px 8px', borderRadius: '6px', border: '1px solid rgba(56,189,248,0.35)', background: 'rgba(56,189,248,0.12)', color: '#7dd3fc', cursor: 'pointer', fontWeight: 700 }}
          >
            {isPinned ? '📌 Pinned' : '📍 Float'}
          </button>
        </div>

        {slides.length > 1 && (
          <div style={{ display: 'flex', alignItems: 'center', gap: '6px', flexWrap: 'wrap', padding: '0 10px 8px' }}>
            <button
              type="button"
              onClick={() => selectStep((activeIdx - 1 + slides.length) % slides.length)}
              style={{ width: '24px', height: '24px', borderRadius: '50%', border: '1px solid rgba(148,163,184,0.35)', background: 'rgba(15,23,42,0.8)', color: '#e2e8f0', cursor: 'pointer', fontWeight: 700 }}
            >
              ‹
            </button>
            {slides.map((sl, idx) => (
              <button
                key={sl.label + idx}
                type="button"
                onClick={() => selectStep(idx)}
                style={{
                  padding: '3px 9px',
                  borderRadius: '999px',
                  fontSize: '0.72rem',
                  fontWeight: 700,
                  cursor: 'pointer',
                  border: idx === activeIdx ? '1px solid #38bdf8' : '1px solid rgba(148,163,184,0.25)',
                  background: idx === activeIdx ? 'rgba(56,189,248,0.22)' : 'rgba(15,23,42,0.6)',
                  color: idx === activeIdx ? '#e0f2fe' : '#94a3b8'
                }}
              >
                {sl.label}
              </button>
            ))}
            <button
              type="button"
              onClick={() => selectStep((activeIdx + 1) % slides.length)}
              style={{ width: '24px', height: '24px', borderRadius: '50%', border: '1px solid rgba(148,163,184,0.35)', background: 'rgba(15,23,42,0.8)', color: '#e2e8f0', cursor: 'pointer', fontWeight: 700 }}
            >
              ›
            </button>
          </div>
        )}

        {current.summary && (
          <div style={{ padding: '0 10px 8px', fontSize: '0.78rem', fontWeight: 700, color: '#fcd34d', lineHeight: 1.45 }}>
            {current.summary}
          </div>
        )}

        <div className="step-slides-stage" style={{ padding: '6px' }}>
          <div dangerouslySetInnerHTML={{ __html: current.svg }} />
        </div>
      </div>
    </div>
  );
}
