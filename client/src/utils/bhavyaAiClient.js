/**
 * =========================================================================
 * BHAVYA'S AI ASSISTANT — STREAMING CLIENT & CUSTOM NOTES ARCHITECT
 * =========================================================================
 * Integrates All College Notes (Web + Capacitor Android) directly with
 * Bhavya's AI Assistant multi-provider edge gateway, with automatic
 * multi-model failover, SSE streaming, and custom note/diagram prompts.
 * =========================================================================
 */

import { getApiUrl, getActiveAuthToken } from './cloudSync';
import {
  TUTOR_SYSTEM_PROMPT,
  classifyPedagogicalProfile,
  buildNotesPayload,
  postProcessGeneratedNote,
  sanitizeStreamingNote,
  validateNoteOutput
} from './notesPromptEngine';
import {
  idbGetSavedNotes,
  idbSaveCustomNote,
  idbDeleteCustomNote,
  idbGetChatHistory,
  idbSaveChatHistory
} from './aiNotesDb';

export const BHAVYA_ASSISTANT_ORIGIN = 'https://bhavyas-ai-assistant.vercel.app';

export const AI_MODELS = [
  { id: 'auto', label: 'Auto (Bhavya Smart Router)', badge: 'Recommended • 8-Provider Cascade', provider: 'auto' },
  { id: 'gemini-3-flash-preview', label: '#1 Gemini 3 Flash', badge: 'Best Visuals & Depth', provider: 'gemini' },
  { id: 'nvidia::nvidia/nemotron-3-ultra-550b-a55b', label: '#2 NVIDIA Nemotron Ultra 550B', badge: 'Deep STEM Reasoning', provider: 'nvidia' },
  { id: 'groq::openai/gpt-oss-120b', label: '#3 Groq GPT-OSS 120B', badge: 'Ultra Fast Full Notes', provider: 'groq' },
  { id: 'gemini-2.5-flash', label: '#4 Gemini 2.5 Flash', badge: 'Fast All-Rounder', provider: 'gemini' },
  { id: 'groq::qwen/qwen3.8-27b', label: '#5 Qwen 3.8 27B (Groq)', badge: 'Math & Derivations', provider: 'groq' },
  { id: 'cohere::command-r-plus-08-2024', label: '#6 Cohere Command R+', badge: 'Text-Heavy Prose', provider: 'cohere' },
  { id: 'mistral::codestral-latest', label: '#7 Mistral Codestral', badge: 'Code & Lab Guide', provider: 'mistral' },
  { id: 'github::gpt-4o-mini', label: '#8 GitHub GPT-4o Mini', badge: 'Balanced Notes', provider: 'github' },
  { id: 'nvidia::nvidia/nemotron-3.5-lightning-30b-a3b', label: '#9 NVIDIA Nemotron 30B', badge: 'GPU Burst', provider: 'nvidia' },
  { id: 'github::Phi-4', label: '#10 GitHub Phi-4', badge: 'Compact STEM Logic', provider: 'github' },
  { id: 'groq::openai/gpt-oss-20b', label: '#11 Groq GPT-OSS 20B', badge: 'Instant Cram', provider: 'groq' },
  { id: 'zenmux::z-ai/glm-4.7-flash-free', label: '#12 ZenMux GLM 4.7 Flash', badge: 'Overflow Free', provider: 'zenmux' },
  { id: 'openrouter::openrouter/free', label: '#13 OpenRouter Free', badge: 'BYO Key Overflow', provider: 'openrouter' }
];

export const NOTE_DOMAIN_SCOPES = [
  { id: 'syllabus', label: 'All Syllabus', desc: 'Balanced semester textbook coverage' },
  { id: 'academic', label: 'Academic / Papers', desc: 'Formal theorems, arXiv & IEEE rigor' },
  { id: 'code-docs', label: 'Dev & Code Docs', desc: 'Algorithms, APIs, dry-runs & complexity' },
  { id: 'exam-pyq', label: 'Exam PYQ Focus', desc: '7/14-mark rubrics, keywords & viva traps' }
];

export const NOTE_STYLES = [
  {
    id: 'text-heavy',
    name: 'Text-Heavy Deep Notes',
    shortName: 'Text Heavy',
    badge: 'Exhaustive Theory',
    accent: '#38bdf8',
    description: 'Deep textbook-grade paragraphs, formal definitions, complete step-by-step derivations, edge cases & 14-mark answers.'
  },
  {
    id: 'diagram-heavy',
    name: 'Diagram & Flowchart Heavy',
    shortName: 'Diagrams & Flowcharts',
    badge: 'Visual First',
    accent: '#00f0ff',
    description: 'Explains every concept with Mermaid flowcharts, mindmaps, state/sequence diagrams & SVG schematics with crisp bullet captions.'
  },
  {
    id: 'balanced',
    name: 'Balanced Master Notes',
    shortName: 'Balanced Hybrid',
    badge: 'Theory + Visuals',
    accent: '#a855f7',
    description: 'Ideal blend of clear explanations, KaTeX equations, 2–3 Mermaid flowcharts, comparison tables & exam tips.'
  },
  {
    id: 'exam-cram',
    name: 'Exam Cram & Formula Sheet',
    shortName: 'Exam Revision',
    badge: 'Last-Night Prep',
    accent: '#f59e0b',
    description: 'High-yield bullet takeaways, formula matrix tables, memory mnemonics, PYQ traps & one-glance overview diagram.'
  },
  {
    id: 'code-lab',
    name: 'Code & Practical Lab Guide',
    shortName: 'Code & Lab',
    badge: 'Runnable + Viva',
    accent: '#10b981',
    description: 'Complete runnable code, algorithm execution flowchart, step-by-step dry run trace table, complexity & viva Q&A.'
  }
];

export const DIAGRAM_TYPE_OPTIONS = [
  { id: 'flowchart', label: 'Flowcharts' },
  { id: 'mindmap', label: 'Mindmaps' },
  { id: 'sequence', label: 'Sequence / Steps' },
  { id: 'state', label: 'State / Lifecycle' },
  { id: 'svg-schematic', label: 'SVG Block / Circuit' }
];

export async function getSavedCustomNotes() {
  return idbGetSavedNotes();
}

export async function saveCustomNote(note) {
  return idbSaveCustomNote(note);
}

export async function deleteSavedCustomNote(id) {
  return idbDeleteCustomNote(id);
}

export async function getStoredAiChat() {
  return idbGetChatHistory();
}

export async function saveStoredAiChat(messages) {
  return idbSaveChatHistory(messages);
}

export function getStoredProviderKeys() {
  try {
    return {
      gemini: localStorage.getItem('bhavya_global_gemini_key') || localStorage.getItem('bhavya_ai_gemini_key') || '',
      groq: localStorage.getItem('bhavya_global_groq_key') || localStorage.getItem('bhavya_ai_groq_key') || '',
      openrouter: localStorage.getItem('bhavya_global_openrouter_key') || ''
    };
  } catch {
    return { gemini: '', groq: '', openrouter: '' };
  }
}

export function saveStoredProviderKeys({ gemini = '', groq = '', openrouter = '' }) {
  try {
    if (gemini.trim()) {
      localStorage.setItem('bhavya_global_gemini_key', gemini.trim());
      localStorage.setItem('bhavya_ai_gemini_key', gemini.trim());
    } else {
      localStorage.removeItem('bhavya_global_gemini_key');
      localStorage.removeItem('bhavya_ai_gemini_key');
    }
    if (groq.trim()) {
      localStorage.setItem('bhavya_global_groq_key', groq.trim());
      localStorage.setItem('bhavya_ai_groq_key', groq.trim());
    } else {
      localStorage.removeItem('bhavya_global_groq_key');
      localStorage.removeItem('bhavya_ai_groq_key');
    }
    if (openrouter.trim()) {
      localStorage.setItem('bhavya_global_openrouter_key', openrouter.trim());
    } else {
      localStorage.removeItem('bhavya_global_openrouter_key');
    }
  } catch {}
}

/**
 * Infers requested note density/style from natural-language user prompts in Q&A mode.
 */
export function detectRequestedNoteStyle(text = '') {
  const q = text.toLowerCase();
  if (/(diagram[\s-]*heavy|flowchart[\s-]*heavy|visual[\s-]*heavy|only diagram|more diagram|lots of diagram|mind[\s-]*map|draw (a |the )?(flowchart|diagram|schematic|architecture))/i.test(q)) {
    return 'diagram-heavy';
  }
  if (/(text[\s-]*heavy|detailed theory|long notes|in[\s-]*depth notes|exhaustive|14[\s-]*mark|essay|deep dive|textbook)/i.test(q)) {
    return 'text-heavy';
  }
  if (/(cheat[\s-]*sheet|short notes|quick revision|cram|last[\s-]*night|one[\s-]*pager|formula sheet)/i.test(q)) {
    return 'exam-cram';
  }
  if (/(lab manual|dry run|program|c code|python code|algorithm.*code|viva)/i.test(q)) {
    return 'code-lab';
  }
  return null;
}

/**
 * Builds an instruction-rich system prompt tailored to Q&A or Custom Notes Building.
 */
export function buildStudioSystemPrompt(options = {}) {
  const {
    mode = 'qa',
    noteStyle = 'balanced',
    depth = 'standard',
    visualRatio = 50,
    diagramDensity = 'standard',
    diagramTypes = ['flowchart', 'mindmap', 'sequence'],
    includeMath = true,
    includeTables = true,
    includePyq = true,
    subject = 'General Engineering',
    unitContext = '',
    userPromptText = '',
    domainScope = 'syllabus',
    groundedSources = []
  } = options;

  const effectiveStyle = mode === 'custom-notes'
    ? noteStyle
    : (detectRequestedNoteStyle(userPromptText) || 'qa-adaptive');

  const mermaidRules = `
MERMAID & VISUAL DIAGRAM RULES (CRITICAL — FOLLOW STRICTLY):
- Wrap Mermaid diagrams in \`\`\`mermaid ... \`\`\` blocks. Strongly prefer vertical \`flowchart TD\` (or \`sequenceDiagram\`, \`stateDiagram-v2\`, \`classDiagram\`, \`erDiagram\`) so mobile screens do not clip wide horizontal layouts.
- ALWAYS quote every flowchart node label cleanly and NEVER leave empty \`[]\` node labels:
  GOOD: \`A["Input Signal (Vin)"] --> B["Amplifier Stage"]\`
  BAD:  \`A[Input Signal (V_in)] --> B[]\`
- Use clean alphanumeric node IDs (\`N1\`, \`A\`, \`Step1\`). Do NOT put HTML tags (\`<br/>\`, \`<b>\`), angle brackets (\`<stdio.h>\`, \`<Heap>\`), or LaTeX (\`$\`, \`_\`, \`{}\`) inside Mermaid node labels.
- For electrical circuits, pinouts, memory layouts, or hardware architecture where Mermaid is less expressive, emit a crisp self-contained SVG block inside \`\`\`svg ... \`\`\` with \`viewBox="0 0 680 260"\`, \`xmlns="http://www.w3.org/2000/svg"\`, dark-friendly high-contrast strokes (\`#00f0ff\`, \`#f59e0b\`, \`#10b981\`, \`#f8fafc\`), dark fill (\`#0b1120\`), and clear text labels.`;

  const mathRules = includeMath
    ? `KATEX MATH RULES: Enclose mathematical symbols/formulas in $...$ (e.g. $V_{th}$, $O(n \\log n)$) and major equations in $$...$$ on their own lines. NEVER wrap programming code, function prototypes, pointers, or headers (e.g. \`malloc(byte_size)\`, \`calloc(n, size)\`, \`*ptr\`, \`#include <stdio.h>\`) in $...$ — always wrap code in inline backticks or fenced code blocks.`
    : `MATH RULES: Keep mathematical notation intuitive and concise; use $...$ only for essential mathematical variables and keep code in backticks.`;

  const styleDirectives = {
    'text-heavy': `
MODE: CUSTOM NOTES BUILDER — TEXT-HEAVY EXHAUSTIVE NOTES
- Prioritize deep, rich, textbook-grade written explanations with multi-paragraph conceptual walkthroughs, formal definitions, theorems, proofs, step-by-step derivations, real-world engineering intuition, edge cases, and full 10-14 mark university exam answers.
- Keep diagrams minimal (at most 1 compact summary flowchart if helpful). Do NOT substitute prose with short bullets; explain thoroughly in well-structured paragraphs and numbered derivation steps.`,

    'diagram-heavy': `
MODE: CUSTOM NOTES BUILDER — DIAGRAM, FLOWCHART & VISUAL-HEAVY NOTES
- Prioritize VISUAL EXPLANATION over prose!
- Include **at least 3 to 5 rich, distinct visual diagrams** (\`\`\`mermaid\`\`\` flowcharts, mindmaps, sequence diagrams, state machines, AND/OR \`\`\`svg\`\`\` architecture/circuit schematics) covering the architecture, step-by-step process flow, decision branches, and concept map.
- Keep text ultra-concise: short 1–2 line bullet takeaways or labeled callouts under each diagram. Zero long paragraphs!`,

    'balanced': `
MODE: CUSTOM NOTES BUILDER — BALANCED MASTER NOTES
- Combine thorough conceptual clarity with **2–3 clean \`\`\`mermaid\`\`\` diagrams** (overview mindmap/architecture + process flowchart), structured comparison tables, step-by-step derivations, and exam-ready takeaways.`,

    'exam-cram': `
MODE: CUSTOM NOTES BUILDER — LAST-NIGHT EXAM CHEAT SHEET
- High-yield rapid revision format: crisp bullet points, **Formula & Theorem Cheat Table**, memory mnemonics, "Common Exam Traps", 1 compact \`\`\`mermaid\`\`\` overview flowchart, and top likely exam questions with key-point answers.`,

    'code-lab': `
MODE: CUSTOM NOTES BUILDER — CODE & PRACTICAL LAB GUIDE
- Include complete, cleanly indented runnable source code (\`\`\`c / \`\`\`python / \`\`\`java / \`\`\`js), an algorithm execution \`\`\`mermaid\`\`\` flowchart, a step-by-step dry-run trace table, time & space complexity analysis, sample I/O, and 4–5 Viva-Voce Q&As.`,

    'qa-adaptive': `
MODE: BHAVYA'S AI ASSISTANT — ACADEMIC TUTOR & NOTES ARCHITECT
- Answer the student's question accurately, clearly, and thoroughly.
- If the student asks for notes, flowcharts, diagrams, or a specific style (e.g. text-heavy vs diagram-heavy), immediately deliver notes matching that exact preference!
- For conceptual or problem-solving questions, provide: Core Concept, a clean Visual Diagram/Flowchart (\`\`\`mermaid\`\`\` or \`\`\`svg\`\`\`), Step-by-Step Solution/Explanation with KaTeX, and Exam Topper Tip.`
  };

  const depthInstruction = depth === 'concise'
    ? 'Length & Depth: Concise & focused (cover all core points crisply without fluff).'
    : depth === 'exhaustive'
      ? 'Length & Depth: Exhaustive Topper Master Notes (leave no subtopic, proof, or edge case uncovered).'
      : 'Length & Depth: Standard complete semester-grade coverage.';

  const clampedRatio = Math.max(0, Math.min(100, Number(visualRatio) || 50));
  const textRatio = 100 - clampedRatio;
  const densityInstruction = mode === 'custom-notes'
    ? `Target Balance Ratio: ${textRatio}% Written Theory/Prose vs. ${clampedRatio}% Visual Diagrams/Flowcharts (Diagram Density: ${diagramDensity}). Preferred Diagram Formats: ${diagramTypes.join(', ')}. Strictly respect this ${textRatio}/${clampedRatio} balance.`
    : '';

  const contextBlock = unitContext
    ? `\n[ATTACHED CURRICULUM CONTEXT FROM READER]\n${unitContext.slice(0, 3000)}\n`
    : '';

  const scopeDirectiveMap = {
    'academic': 'RESEARCH LENS — ACADEMIC & PEER-REVIEWED RIGOR: Emphasize formal theorems, standard textbook definitions, precise derivations, edge cases, and scholarly terminology.',
    'code-docs': 'RESEARCH LENS — DEVELOPER & CODE DOCUMENTATION: Emphasize clean executable implementations, algorithmic trace tables, asymptotic bounds, and official engineering conventions.',
    'exam-pyq': 'RESEARCH LENS — UNIVERSITY EXAM & PYQ FOCUS: Structure concepts for maximum exam marks (definitions, crisp subheadings, key scoring formulas, comparison tables, and common student traps).',
    'syllabus': ''
  };
  const scopeBlock = scopeDirectiveMap[domainScope] ? `\n${scopeDirectiveMap[domainScope]}\n` : '';

  const groundingBlock = Array.isArray(groundedSources) && groundedSources.length > 0
    ? `\n[VERIFIED LIVE WEB & ACADEMIC GROUNDING SNIPPETS]\nCross-verify technical claims against these retrieved snippets and cite relevant source URLs inline as Markdown links where helpful (do not fabricate any URLs outside these verified sources or standard academic references):\n${groundedSources
        .slice(0, 6)
        .map((s, idx) => `[${idx + 1}] ${s.title} (${s.badge || 'Web'} — ${s.url}): ${String(s.snippet || '').slice(0, 260)}`)
        .join('\n')}\n`
    : '';

  if (mode === 'fact-check') {
    return `You are a rigorous academic fact-checker inside All College Notes.
Subject Context: ${subject}.${groundingBlock}
Review the supplied study notes for factual, mathematical, or algorithmic accuracy.
Output up to 12 concise, high-impact claim checks using ONLY these prefixes at the start of lines:
✅ VERIFIED: [concise claim/formula] — [brief verification note]
⚠️ CAUTION: [claim needing nuance, boundary condition, or context] — [clarification]
❌ CORRECTION: [inaccurate statement/sign/complexity] — [exact fix]
End with a 1-line "Overall Accuracy Summary". Stay concise and strictly factual.`;
  }

  return `You are "Bhavya's AI Assistant" integrated directly inside the All College Notes portal (Web & Android App).
Active Subject: ${subject}.
${styleDirectives[effectiveStyle] || styleDirectives['qa-adaptive']}

${depthInstruction}
${densityInstruction}
${mermaidRules}
${mathRules}
${includeTables ? '- Include clean Markdown tables wherever comparing methods, complexities, pros/cons, or formulas.' : ''}
${includePyq ? '- End custom notes with a short "University Exam & Viva Tips" section highlighting expected questions and scoring points.' : ''}${scopeBlock}${groundingBlock}
${contextBlock}
Stay strictly factual, exam-accurate, and visually clean.`;
}

function isGatewayEndpoint(url) {
  return url.startsWith('/api/');
}

function resolveGatewayUrl(path) {
  return `${BHAVYA_ASSISTANT_ORIGIN}${path}`;
}

function notifyQuotaUpdateFromHeaders(res) {
  try {
    const used = res.headers.get('X-Quota-Used');
    const limit = res.headers.get('X-Quota-Limit');
    const remaining = res.headers.get('X-Quota-Remaining');
    if (remaining !== null && typeof window !== 'undefined') {
      window.dispatchEvent(new CustomEvent('bhavya_quota_updated', {
        detail: {
          used: Number(used || 0),
          limit: Number(limit || 15),
          remaining: Number(remaining || 0)
        }
      }));
    }
  } catch {}
}

async function buildHttpError(res, label) {
  const errText = await res.text().catch(() => '');
  let parsed = null;
  try {
    parsed = JSON.parse(errText);
  } catch {}
  const msg = parsed?.error || parsed?.message || `${label} HTTP ${res.status}: ${errText.slice(0, 160)}`;
  const err = new Error(msg);
  err.status = res.status;
  if (parsed?.code) err.code = parsed.code;
  if (parsed?.quota) err.quota = parsed.quota;
  if (res.status === 401 && !err.code) err.code = 'AUTH_REQUIRED';
  if (res.status === 429 && parsed?.code === 'QUOTA_EXCEEDED') {
    err.code = 'QUOTA_EXCEEDED';
  }
  return err;
}

/**
 * Streams SSE tokens from Gemini REST streamGenerateContent (personal key) OR authenticated /api/ai/stream gate (shared key).
 */
async function streamGeminiResponse({ model, systemPrompt, messages, apiKey, apiParams = {}, signal, onChunk }) {
  const isPersonalKey = Boolean(apiKey && apiKey.trim().length >= 16);
  const allowedGemini = ['gemini-2.5-flash', 'gemini-3-flash-preview', 'gemini-flash-latest', 'gemini-2.5-pro'];
  let endpointModel = allowedGemini.includes(model) ? model : 'gemini-2.5-flash';
  if (!isPersonalKey && endpointModel === 'gemini-2.5-pro') {
    endpointModel = 'gemini-3-flash-preview';
  }
  const authToken = getActiveAuthToken();

  const url = isPersonalKey
    ? `https://generativelanguage.googleapis.com/v1beta/models/${endpointModel}:streamGenerateContent?alt=sse&key=${encodeURIComponent(apiKey.trim())}`
    : getApiUrl('/api/ai/stream');

  const headers = { 'Content-Type': 'application/json' };
  if (!isPersonalKey && authToken) {
    headers['Authorization'] = `Bearer ${authToken}`;
  }

  const buildGeminiParts = (m) => {
    const parts = [{ text: String(m.content || '') }];
    if (Array.isArray(m.images)) {
      for (const img of m.images) {
        if (img?.data && img?.mimeType) {
          parts.push({ inlineData: { mimeType: img.mimeType, data: img.data } });
        }
      }
    }
    return parts;
  };

  const makeGeminiBody = (includeThinking = true) => {
    const genCfg = {
      temperature: apiParams.temperature ?? 0.25,
      topP: apiParams.top_p ?? 0.9,
      maxOutputTokens: Math.min(8192, Math.max(1800, apiParams.max_tokens || 8192))
    };
    if (includeThinking && (endpointModel === 'gemini-2.5-flash' || endpointModel === 'gemini-2.5-pro')) {
      const budget = Math.min(4096, Math.max(512, Number(apiParams.thinkingBudget) || 1024));
      genCfg.thinkingConfig = { thinkingBudget: budget };
    }
    return isPersonalKey
      ? {
          systemInstruction: { parts: [{ text: systemPrompt }] },
          contents: messages.map((m) => ({
            role: m.role === 'assistant' ? 'model' : 'user',
            parts: buildGeminiParts(m)
          })),
          generationConfig: genCfg
        }
      : {
          provider: 'gemini',
          model: endpointModel,
          systemPrompt,
          messages,
          apiParams: { ...apiParams, enableThinking: includeThinking }
        };
  };

  let res = await fetch(url, {
    method: 'POST',
    headers,
    signal,
    body: JSON.stringify(makeGeminiBody(true))
  });

  if (!res.ok && res.status === 400) {
    res = await fetch(url, {
      method: 'POST',
      headers,
      signal,
      body: JSON.stringify(makeGeminiBody(false))
    });
  }

  if (!res.ok) {
    throw await buildHttpError(res, 'Gemini');
  }
  notifyQuotaUpdateFromHeaders(res);

  const reader = res.body?.getReader();
  if (!reader) throw new Error('ReadableStream not supported');

  const decoder = new TextDecoder();
  let buffer = '';
  let rawAll = '';
  let fullText = '';

  while (true) {
    const { done, value } = await reader.read();
    if (done) break;
    const chunk = decoder.decode(value, { stream: true });
    rawAll += chunk;
    buffer += chunk;
    const lines = buffer.split('\n');
    buffer = lines.pop() || '';

    for (const line of lines) {
      const trimmed = line.trim();
      if (!trimmed.startsWith('data:')) continue;
      const jsonStr = trimmed.slice(5).trim();
      if (!jsonStr || jsonStr === '[DONE]') continue;
      try {
        const parsed = JSON.parse(jsonStr);
        const parts = parsed.candidates?.[0]?.content?.parts || [];
        for (const part of parts) {
          if (part.text) {
            fullText += part.text;
            onChunk?.(fullText);
          }
        }
      } catch {
        // Ignore partial SSE chunk
      }
    }
  }

  // Gateway fallback: some Gemini endpoints return JSON array instead of SSE lines
  if (!fullText.trim() && rawAll.trim().startsWith('[')) {
    try {
      const arr = JSON.parse(rawAll.trim());
      if (Array.isArray(arr)) {
        for (const item of arr) {
          for (const part of item?.candidates?.[0]?.content?.parts || []) {
            if (part.text) fullText += part.text;
          }
        }
        if (fullText.trim()) onChunk?.(fullText.trim());
      }
    } catch {
      // Ignore malformed JSON array
    }
  }

  if (!fullText.trim()) throw new Error('Empty Gemini stream output');
  return { content: fullText.trim(), model: `Bhavya AI • ${endpointModel}` };
}

/**
 * Streams SSE tokens from OpenAI-compatible, Cohere v2, or GitHub plain-stream providers.
 */
async function streamOpenAICompatibleResponse({ provider, modelName, systemPrompt, messages, apiKey, apiParams = {}, signal, onChunk }) {
  const directEndpointMap = {
    groq: 'https://api.groq.com/openai/v1/chat/completions',
    mistral: 'https://api.mistral.ai/v1/chat/completions',
    nvidia: 'https://integrate.api.nvidia.com/v1/chat/completions',
    openrouter: 'https://openrouter.ai/api/v1/chat/completions',
    cohere: 'https://api.cohere.com/v2/chat',
    zenmux: 'https://zenmux.ai/api/v1/chat/completions',
    github: 'https://models.inference.ai.azure.com/chat/completions'
  };
  if (!directEndpointMap[provider]) throw new Error(`Unsupported provider ${provider}`);

  const isPersonalKey = Boolean(apiKey && apiKey.trim().length >= 16);
  const authToken = getActiveAuthToken();
  const url = isPersonalKey ? directEndpointMap[provider] : getApiUrl('/api/ai/stream');

  const headers = { 'Content-Type': 'application/json' };
  if (isPersonalKey) {
    headers['Authorization'] = `Bearer ${apiKey.trim()}`;
    if (provider === 'openrouter') {
      headers['HTTP-Referer'] = 'https://all-colege-notes.vercel.app';
      headers['X-Title'] = 'All College Notes - Bhavya AI';
    }
  } else if (authToken) {
    headers['Authorization'] = `Bearer ${authToken}`;
  }

  const maxAllowed = provider === 'groq' ? 5800 : 8000;
  const effectiveMaxTokens = Math.min(maxAllowed, Math.max(1800, apiParams.max_tokens || 6144));
  const cleanModel = provider === 'github' ? String(modelName).replace(/^github\//, '') : modelName;

  const formatOpenAIMessage = (m) => {
    if (Array.isArray(m.images) && m.images.length > 0 && provider === 'github') {
      const contentParts = [{ type: 'text', text: String(m.content || '') }];
      for (const img of m.images) {
        if (img?.data && img?.mimeType) {
          contentParts.push({
            type: 'image_url',
            image_url: { url: `data:${img.mimeType};base64,${img.data}` }
          });
        }
      }
      return { role: m.role === 'assistant' ? 'assistant' : 'user', content: contentParts };
    }
    return { role: m.role === 'assistant' ? 'assistant' : 'user', content: String(m.content || '') };
  };

  const requestBody = isPersonalKey
    ? {
        model: cleanModel,
        messages: [
          { role: 'system', content: systemPrompt },
          ...messages.map(formatOpenAIMessage)
        ],
        max_tokens: effectiveMaxTokens,
        temperature: apiParams.temperature ?? 0.25,
        top_p: apiParams.top_p ?? 0.9,
        stream: true
      }
    : {
        provider,
        model: cleanModel,
        systemPrompt,
        messages,
        apiParams: { ...apiParams, max_tokens: effectiveMaxTokens }
      };

  const res = await fetch(url, {
    method: 'POST',
    headers,
    signal,
    body: JSON.stringify(requestBody)
  });

  if (!res.ok) {
    throw await buildHttpError(res, provider);
  }
  notifyQuotaUpdateFromHeaders(res);

  const reader = res.body?.getReader();
  if (!reader) throw new Error('ReadableStream not supported');

  const ct = (res.headers.get('content-type') || '').toLowerCase();
  const isPlainTextStream = ct.includes('text/plain') || provider === 'github';
  const decoder = new TextDecoder();
  let buffer = '';
  let fullText = '';

  while (true) {
    const { done, value } = await reader.read();
    if (done) break;
    const chunk = decoder.decode(value, { stream: true });

    if (isPlainTextStream && !chunk.includes('data:')) {
      fullText += chunk;
      onChunk?.(fullText);
      continue;
    }

    buffer += chunk;
    const lines = buffer.split('\n');
    buffer = lines.pop() || '';

    for (const line of lines) {
      const trimmed = line.trim();
      if (!trimmed.startsWith('data:')) continue;
      const payload = trimmed.slice(5).trim();
      if (!payload || payload === '[DONE]') continue;
      try {
        const parsed = JSON.parse(payload);
        // OpenAI / Groq / NVIDIA / Mistral / ZenMux / OpenRouter delta
        let delta = parsed.choices?.[0]?.delta?.content;
        // Cohere v2 SSE delta
        if (!delta && (parsed.type === 'content-delta' || parsed.delta?.message)) {
          delta = parsed.delta?.message?.content?.text || parsed.delta?.text || '';
        }
        if (delta) {
          fullText += delta;
          onChunk?.(fullText);
        }
      } catch {
        // Ignore partial chunk
      }
    }
  }

  if (buffer.trim() && isPlainTextStream && !buffer.includes('data:')) {
    fullText += buffer;
    onChunk?.(fullText);
  }

  if (!fullText.trim()) throw new Error(`Empty ${provider} stream output`);
  return { content: fullText.trim(), model: `Bhavya AI • ${cleanModel}` };
}

/**
 * Calls All College Notes local/Vercel /api/ai-assistant fallback endpoint.
 */
async function callProjectBackendFallback({ options, messages, customKeys, signal }) {
  const endpoint = getApiUrl('/api/ai-assistant');
  const authToken = getActiveAuthToken();
  const headers = { 'Content-Type': 'application/json' };
  if (authToken) headers['Authorization'] = `Bearer ${authToken}`;

  const res = await fetch(endpoint, {
    method: 'POST',
    headers,
    signal,
    body: JSON.stringify({
      ...options,
      messages,
      prompt: messages[messages.length - 1]?.content || '',
      apiKey: customKeys.gemini || customKeys.groq || undefined
    })
  });
  if (!res.ok) {
    throw await buildHttpError(res, 'CampusNotes backend');
  }
  const data = await res.json();
  if (data?.quota && typeof window !== 'undefined') {
    window.dispatchEvent(new CustomEvent('bhavya_quota_updated', { detail: data.quota }));
  }
  if (!data?.content) throw new Error('Backend returned empty content');
  return { content: data.content, model: data.model || 'campusnotes-fallback' };
}

/**
 * Master entry point: streams response from Bhavya's AI Assistant with automatic multi-provider failover.
 */
export async function generateWithBhavyaAI({
  messages,
  modelId = 'auto',
  options = {},
  signal,
  onChunk
}) {
  const customKeys = getStoredProviderKeys();
  const lastUserMsg = messages.filter((m) => m.role === 'user').slice(-1)[0] || {};
  const lastUserText = lastUserMsg.content || '';
  const hasImage = messages.some((m) => Array.isArray(m.images) && m.images.length > 0);
  const pedagogical = classifyPedagogicalProfile({
    subject: options.subject || 'General Engineering',
    topic: lastUserText,
    hasImage
  });

  const effectiveStyle =
    options.autoAdaptive && options.mode === 'custom-notes'
      ? pedagogical.recommendedStyle
      : (options.noteStyle || 'balanced');
  const visualPercent =
    options.autoAdaptive && options.mode === 'custom-notes'
      ? pedagogical.recommendedVisualRatio
      : Number(options.visualRatio ?? (options.mode === 'qa' ? pedagogical.recommendedVisualRatio : 50));

  let systemPrompt = '';
  let effectiveMessages = messages;
  let apiParams = { temperature: 0.25, top_p: 0.9, max_tokens: 6144 };

  if (options.mode === 'custom-notes') {
    const payload = buildNotesPayload({
      subject: options.subject || 'General Engineering',
      customInstructions: lastUserText,
      styleKey: effectiveStyle,
      visualPercent,
      depthKey: options.depth || 'standard',
      sourceMaterial: options.unitContext || '',
      outputLanguage: options.outputLanguage || 'English',
      diagramTypes: options.diagramTypes,
      domainScope: options.domainScope || 'syllabus',
      groundedSources: options.groundedSources || [],
      advancedControls: {
        allowMermaid: options.allowMermaid,
        allowSvg: options.allowSvg,
        includeMath: options.includeMath,
        includeTables: options.includeTables,
        includeWorkedExamples: options.includeWorkedExamples,
        includePyqTraps: options.includePyq,
        includeFormulaSheet: options.includeFormulaSheet,
        includeMnemonics: options.includeMnemonics,
        includeVivaQa: options.includeVivaQa
      }
    });
    systemPrompt = `${payload.systemPrompt}\n\n${pedagogical.directive}`;
    apiParams = payload.apiParams;
    if (messages.length <= 1) {
      effectiveMessages = [{ ...lastUserMsg, role: 'user', content: payload.userPrompt }];
    } else {
      // Multi-turn refinement: preserve conversation turn history while injecting active constraints
      effectiveMessages = [
        ...messages.slice(0, -1),
        { ...lastUserMsg, role: 'user', content: `${lastUserText}\n\n[Keep strictly aligned with active style=${effectiveStyle}, visualPercent=${visualPercent}%, KaTeX & Mermaid rules]` }
      ];
    }
  } else if (options.mode === 'fact-check') {
    systemPrompt = buildStudioSystemPrompt({
      ...options,
      userPromptText: lastUserText
    });
    apiParams = { temperature: 0.15, top_p: 0.9, max_tokens: 3000 };
  } else {
    // Ask AI Tutor (Chat) mode using TUTOR_SYSTEM_PROMPT + auto-detected pedagogical strategy
    const detected = detectRequestedNoteStyle(lastUserText);
    const contextExtra = options.unitContext
      ? `\n\n[ATTACHED CURRICULUM CONTEXT]\n${String(options.unitContext).slice(0, 3000)}`
      : '';
    const styleExtra = detected
      ? `\n\nRequested Note Format Detected: ${detected.toUpperCase()}. Match that density cleanly.`
      : '';
    systemPrompt = `${TUTOR_SYSTEM_PROMPT}\nActive Subject: ${options.subject || 'General Engineering'}.\n\n${pedagogical.directive}${styleExtra}${contextExtra}`;
    apiParams = { temperature: 0.2, top_p: 0.9, max_tokens: 6144 };
  }

  if (options.deepThink) {
    apiParams = { ...apiParams, thinkingBudget: 4096 };
  } else if (apiParams && !apiParams.thinkingBudget) {
    apiParams = { ...apiParams, thinkingBudget: 1024 };
  }

  const streamChunkHandler = onChunk
    ? (partialRaw) => {
        const cleaned = options.mode === 'fact-check'
          ? partialRaw
          : sanitizeStreamingNote(partialRaw, { visualPercent });
        onChunk(cleaned);
      }
    : undefined;

  // Build ranked multi-provider attempt & load-transfer cascade across ALL 8 providers
  const attempts = [];
  const addAttempt = (entry) => {
    const exists = attempts.some((a) => a.type === entry.type && a.provider === entry.provider && a.model === entry.model);
    if (!exists) attempts.push(entry);
  };

  if (modelId === 'gemini-3-flash-preview' || modelId === 'gemini-2.5-pro') {
    if (customKeys.gemini && modelId === 'gemini-2.5-pro') {
      addAttempt({ type: 'gemini', provider: 'gemini', model: 'gemini-2.5-pro', key: customKeys.gemini });
    }
    addAttempt({ type: 'gemini', provider: 'gemini', model: 'gemini-3-flash-preview', key: customKeys.gemini });
  } else if (modelId === 'gemini-2.5-flash') {
    addAttempt({ type: 'gemini', provider: 'gemini', model: 'gemini-2.5-flash', key: customKeys.gemini });
  } else if (modelId.startsWith('groq::')) {
    const rawGroqModel = modelId.replace('groq::', '');
    const resolvedGroq = rawGroqModel === 'llama-3.3-70b-versatile' ? 'qwen/qwen3.8-27b' : rawGroqModel;
    addAttempt({ type: 'openai', provider: 'groq', model: resolvedGroq, key: customKeys.groq });
  } else if (modelId.startsWith('mistral::')) {
    addAttempt({ type: 'openai', provider: 'mistral', model: modelId.replace('mistral::', ''), key: '' });
  } else if (modelId.startsWith('nvidia::')) {
    addAttempt({ type: 'openai', provider: 'nvidia', model: modelId.replace('nvidia::', ''), key: '' });
  } else if (modelId.startsWith('cohere::')) {
    addAttempt({ type: 'openai', provider: 'cohere', model: modelId.replace('cohere::', ''), key: '' });
  } else if (modelId.startsWith('github::')) {
    addAttempt({ type: 'openai', provider: 'github', model: modelId.replace('github::', ''), key: '' });
  } else if (modelId.startsWith('zenmux::')) {
    addAttempt({ type: 'openai', provider: 'zenmux', model: modelId.replace('zenmux::', ''), key: '' });
  } else if (modelId.startsWith('openrouter::')) {
    addAttempt({ type: 'openai', provider: 'openrouter', model: modelId.replace('openrouter::', ''), key: customKeys.openrouter });
  }

  // If Deep Think is enabled, prioritize thinking-capable Gemini models first
  if (options.deepThink && !hasImage && (modelId === 'auto' || modelId === 'gemini-2.5-flash')) {
    if (customKeys.gemini) {
      addAttempt({ type: 'gemini', provider: 'gemini', model: 'gemini-2.5-pro', key: customKeys.gemini });
    }
    addAttempt({ type: 'gemini', provider: 'gemini', model: 'gemini-2.5-flash', key: customKeys.gemini });
  }

  // If an image is attached, prioritize vision-capable models first (and avoid blind text-only hallucination)
  if (hasImage) {
    addAttempt({ type: 'gemini', provider: 'gemini', model: 'gemini-3-flash-preview', key: customKeys.gemini });
    addAttempt({ type: 'gemini', provider: 'gemini', model: 'gemini-2.5-flash', key: customKeys.gemini });
    addAttempt({ type: 'openai', provider: 'github', model: 'gpt-4o-mini', key: '' });
  }

  // Ranked 8-provider automatic load-transfer cascade (if primary fails, transfers down rank order):
  if (options.noteStyle === 'code-lab') {
    addAttempt({ type: 'openai', provider: 'mistral', model: 'codestral-latest', key: '' });
  }
  addAttempt({ type: 'gemini', provider: 'gemini', model: 'gemini-3-flash-preview', key: customKeys.gemini });
  addAttempt({ type: 'openai', provider: 'nvidia', model: 'nvidia/nemotron-3-ultra-550b-a55b', key: '' });
  addAttempt({ type: 'openai', provider: 'groq', model: 'openai/gpt-oss-120b', key: customKeys.groq });
  addAttempt({ type: 'gemini', provider: 'gemini', model: 'gemini-2.5-flash', key: customKeys.gemini });
  addAttempt({ type: 'openai', provider: 'groq', model: 'qwen/qwen3.8-27b', key: customKeys.groq });
  addAttempt({ type: 'openai', provider: 'cohere', model: 'command-r-plus-08-2024', key: '' });
  addAttempt({ type: 'openai', provider: 'mistral', model: 'codestral-latest', key: '' });
  addAttempt({ type: 'openai', provider: 'github', model: 'gpt-4o-mini', key: '' });
  addAttempt({ type: 'openai', provider: 'nvidia', model: 'nvidia/nemotron-3.5-lightning-30b-a3b', key: '' });
  addAttempt({ type: 'openai', provider: 'github', model: 'Phi-4', key: '' });
  addAttempt({ type: 'openai', provider: 'groq', model: 'openai/gpt-oss-20b', key: customKeys.groq });
  addAttempt({ type: 'openai', provider: 'zenmux', model: 'z-ai/glm-4.7-flash-free', key: '' });
  if (customKeys.openrouter) {
    addAttempt({ type: 'openai', provider: 'openrouter', model: 'openrouter/free', key: customKeys.openrouter });
  }

  let lastError = null;
  let bestPartialResult = null;
  for (let i = 0; i < attempts.length; i++) {
    const attempt = attempts[i];
    if (signal?.aborted) {
      throw new DOMException('Aborted', 'AbortError');
    }
    // Never send image-only questions blindly to text-only fallback models
    const supportsVision = attempt.type === 'gemini' || attempt.provider === 'github';
    if (hasImage && !supportsVision) {
      continue;
    }
    try {
      const rawResult = attempt.type === 'gemini'
        ? await streamGeminiResponse({
            model: attempt.model,
            systemPrompt,
            messages: effectiveMessages,
            apiKey: attempt.key,
            apiParams,
            signal,
            onChunk: streamChunkHandler
          })
        : await streamOpenAICompatibleResponse({
            provider: attempt.provider,
            modelName: attempt.model,
            systemPrompt,
            messages: effectiveMessages,
            apiKey: attempt.key,
            apiParams,
            signal,
            onChunk: streamChunkHandler
          });

      const finalContent = options.mode === 'fact-check'
        ? rawResult.content
        : postProcessGeneratedNote(rawResult.content, { visualPercent });

      if (options.mode === 'custom-notes') {
        const validation = validateNoteOutput(finalContent);
        if (!validation.isValid) {
          console.warn(`Validation issue on ${attempt.provider || attempt.model}:`, validation.issues);
          if (!bestPartialResult || finalContent.length > bestPartialResult.content.length) {
            bestPartialResult = { content: finalContent, model: rawResult.model };
          }
          // Retry on next provider if output looks critically incomplete/unbalanced and fallbacks remain
          if (i < attempts.length - 1) {
            lastError = new Error(`Incomplete output (${validation.issues.join('; ')})`);
            continue;
          }
        }
      }

      return { content: finalContent, model: rawResult.model };
    } catch (err) {
      if (err.name === 'AbortError') throw err;
      // Stop cascading across shared providers if user must sign in or exhausted daily quota
      if (err.code === 'AUTH_REQUIRED' || err.code === 'QUOTA_EXCEEDED') {
        throw err;
      }
      lastError = err;
      console.warn(`Bhavya AI attempt (${attempt.provider || attempt.model}) failed (auto-cascading):`, err.message);
    }
  }

  if (bestPartialResult && bestPartialResult.content.trim().length >= 80) {
    onChunk?.(bestPartialResult.content);
    return bestPartialResult;
  }

  if (hasImage) {
    throw lastError || new Error('Vision models are temporarily busy. Please retry in a moment or add a Gemini API key in Keys.');
  }

  // Final resilient fallback to CampusNotes serverless endpoint (includes KB + Pollinations)
  try {
    const fb = await callProjectBackendFallback({ options, messages, customKeys, signal });
    const cleanedFb = options.mode === 'fact-check'
      ? fb.content
      : postProcessGeneratedNote(fb.content, { visualPercent });
    onChunk?.(cleanedFb);
    return { ...fb, content: cleanedFb };
  } catch (backendErr) {
    throw lastError || backendErr;
  }
}

/**
 * Fetches live web, Wikipedia, and arXiv grounding snippets via backend /api/web-grounding.
 */
export async function fetchWebGrounding(query, scope = 'syllabus', signal) {
  const cleanQuery = String(query || '').replace(/\s+/g, ' ').trim().slice(0, 180);
  if (!cleanQuery) return [];

  try {
    const url = getApiUrl(`/api/web-grounding?q=${encodeURIComponent(cleanQuery)}&scope=${encodeURIComponent(scope)}`);
    const res = await fetch(url, { signal });
    if (res.ok) {
      const data = await res.json();
      if (Array.isArray(data?.sources)) return data.sources;
    }
  } catch (err) {
    if (err.name === 'AbortError') throw err;
  }

  // Client fallback: direct Wikipedia CORS query if backend endpoint unreachable
  try {
    const wikiUrl = `https://en.wikipedia.org/w/api.php?action=query&list=search&srsearch=${encodeURIComponent(cleanQuery)}&utf8=&format=json&origin=*&srlimit=3`;
    const res = await fetch(wikiUrl, { signal });
    if (res.ok) {
      const data = await res.json();
      return (data?.query?.search || []).map((h) => ({
        title: h.title,
        url: `https://en.wikipedia.org/wiki/${encodeURIComponent(String(h.title || '').replace(/\s+/g, '_'))}`,
        snippet: String(h.snippet || '').replace(/<[^>]+>/g, ' ').replace(/\s+/g, ' ').trim(),
        source: 'Wikipedia',
        badge: 'Encyclopedia',
        tone: 'amber'
      }));
    }
  } catch (err) {
    if (err.name === 'AbortError') throw err;
  }
  return [];
}

/**
 * Audits generated notes claims using AI + live web/paper snippets.
 */
export async function factCheckNotes({
  content,
  topic = '',
  subject = 'General Engineering',
  modelId = 'auto',
  groundedSources = [],
  signal,
  onChunk
}) {
  const safeContent = String(content || '').trim();
  if (!safeContent) throw new Error('Generate or load notes before running fact-check.');

  let activeSources = Array.isArray(groundedSources) ? groundedSources : [];
  if (activeSources.length === 0 && topic.trim()) {
    activeSources = await fetchWebGrounding(`${subject} ${topic}`.slice(0, 140), 'academic', signal).catch(() => []);
  }

  const res = await generateWithBhavyaAI({
    modelId,
    signal,
    options: {
      mode: 'fact-check',
      subject,
      groundedSources: activeSources
    },
    messages: [
      {
        role: 'user',
        content: `Fact-check these study notes on "${topic || subject}":\n\n${safeContent.slice(0, 7000)}`
      }
    ],
    onChunk
  });

  return { report: res.content, model: res.model, sources: activeSources };
}

/**
 * Splits Markdown study notes cleanly by headings (ignoring headings inside code/mermaid fences)
 * into interactive 16:9 revision slides.
 */
export function buildRevisionSlides(markdown, fallbackTitle = 'Revision Slides') {
  if (!markdown || !markdown.trim()) return [];
  const lines = String(markdown).split('\n');
  const slides = [];
  let curTitle = fallbackTitle;
  let curLines = [];
  let inFence = false;

  for (const line of lines) {
    const trimmed = line.trim();
    if (trimmed.startsWith('```') || trimmed.startsWith('~~~')) {
      inFence = !inFence;
    }

    if (!inFence && /^#{1,3}\s+/.test(trimmed)) {
      if (curLines.join('\n').trim().length > 0) {
        slides.push({ title: curTitle, content: curLines.join('\n').trim() });
        curLines = [];
      }
      curTitle = trimmed.replace(/^#+\s*/, '').replace(/[*`]/g, '').trim() || fallbackTitle;
    } else {
      curLines.push(line);
    }
  }

  if (curLines.join('\n').trim().length > 0) {
    slides.push({ title: curTitle, content: curLines.join('\n').trim() });
  }

  if (slides.length === 0) {
    return [{ title: fallbackTitle, content: markdown }];
  }
  return slides;
}

/**
 * Wraps generated notes with clean YAML front-matter for Obsidian & Notion import.
 */
export function buildNotionMarkdown(markdown, { title = 'Study Notes', subject = 'General Engineering', model = '', noteStyle = 'balanced' } = {}) {
  const safeTitle = String(title || 'Study Notes').replace(/"/g, "'").trim();
  const safeSubject = String(subject || 'General Engineering').replace(/"/g, "'").trim();
  const safeModel = String(model || "Bhavya's AI Assistant").replace(/"/g, "'").trim();
  const isoDate = new Date().toISOString().split('T')[0];

  const frontMatter = `---
title: "${safeTitle}"
subject: "${safeSubject}"
style: "${noteStyle}"
engine: "${safeModel}"
date: ${isoDate}
tags: [college-notes, engineering, ai-study-notes]
source: "All College Notes • Bhavya's AI Assistant"
---

`;
  return frontMatter + String(markdown || '').trim() + '\n';
}
