/**
 * =========================================================================
 * BHAVYA'S AI ASSISTANT — STREAMING CLIENT & CUSTOM NOTES ARCHITECT
 * =========================================================================
 * Integrates All College Notes (Web + Capacitor Android) directly with
 * Bhavya's AI Assistant multi-provider edge gateway, with automatic
 * multi-model failover, SSE streaming, and custom note/diagram prompts.
 * =========================================================================
 */

import { getApiUrl } from './cloudSync';
import {
  idbGetSavedNotes,
  idbSaveCustomNote,
  idbDeleteCustomNote,
  idbGetChatHistory,
  idbSaveChatHistory
} from './aiNotesDb';

export const BHAVYA_ASSISTANT_ORIGIN = 'https://bhavyas-ai-assistant.vercel.app';

export const AI_MODELS = [
  { id: 'auto', label: 'Auto (Bhavya Smart Router)', badge: 'Recommended', provider: 'auto' },
  { id: 'gemini-2.5-flash', label: 'Gemini 2.5 Flash', badge: 'Fast + Visual', provider: 'gemini' },
  { id: 'gemini-2.5-pro', label: 'Gemini 2.5 Pro', badge: 'Deep Reasoning', provider: 'gemini' },
  { id: 'groq::openai/gpt-oss-120b', label: 'Groq GPT-OSS 120B', badge: 'Ultra Fast', provider: 'groq' },
  { id: 'groq::llama-3.3-70b-versatile', label: 'Llama 3.3 70B (Groq)', badge: 'Balanced', provider: 'groq' },
  { id: 'mistral::codestral-latest', label: 'Mistral Codestral', badge: 'Code & CS', provider: 'mistral' },
  { id: 'openrouter::openrouter/free', label: 'OpenRouter Free', badge: 'Backup', provider: 'openrouter' }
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
    userPromptText = ''
  } = options;

  const effectiveStyle = mode === 'custom-notes'
    ? noteStyle
    : (detectRequestedNoteStyle(userPromptText) || 'qa-adaptive');

  const mermaidRules = `
MERMAID & VISUAL DIAGRAM RULES (CRITICAL — FOLLOW STRICTLY):
- Wrap Mermaid diagrams in \`\`\`mermaid ... \`\`\` blocks. Supported types: \`flowchart TD\`, \`flowchart LR\`, \`sequenceDiagram\`, \`stateDiagram-v2\`, \`mindmap\`, \`classDiagram\`, \`erDiagram\`.
- ALWAYS quote every flowchart node label that contains spaces, parentheses, math, slashes, or colons:
  GOOD: \`A["Input Signal (V_in)"] --> B["Amplifier Stage"]\`
  BAD:  \`A[Input Signal (V_in)] --> B[Amplifier Stage]\`
- Use clean alphanumeric node IDs (\`N1\`, \`A\`, \`Step1\`). Do NOT use HTML tags like \`<br/>\` or \`<b>\` inside \`mindmap\` or node labels.
- For electrical circuits, pinouts, memory layouts, or hardware architecture where Mermaid is less expressive, emit a crisp self-contained SVG block inside \`\`\`svg ... \`\`\` with \`viewBox="0 0 680 260"\`, \`xmlns="http://www.w3.org/2000/svg"\`, dark-friendly high-contrast strokes (\`#00f0ff\`, \`#f59e0b\`, \`#10b981\`, \`#f8fafc\`), dark fill (\`#0b1120\`), and clear text labels.`;

  const mathRules = includeMath
    ? `KATEX MATH RULES: Enclose ALL inline symbols/formulas in $...$ (e.g. $V_{th}$, $O(n \\log n)$) and major equations/derivations in $$...$$ on their own lines. Never leave raw LaTeX unwrapped.`
    : `MATH RULES: Keep mathematical notation intuitive and concise; use $...$ only for essential variables.`;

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

  return `You are "Bhavya's AI Assistant" integrated directly inside the All College Notes portal (Web & Android App).
Active Subject: ${subject}.
${styleDirectives[effectiveStyle] || styleDirectives['qa-adaptive']}

${depthInstruction}
${densityInstruction}
${mermaidRules}
${mathRules}
${includeTables ? '- Include clean Markdown tables wherever comparing methods, complexities, pros/cons, or formulas.' : ''}
${includePyq ? '- End custom notes with a short "University Exam & Viva Tips" section highlighting expected questions and scoring points.' : ''}
${contextBlock}
Stay strictly factual, exam-accurate, and visually clean.`;
}

function isGatewayEndpoint(url) {
  return url.startsWith('/api/');
}

function resolveGatewayUrl(path) {
  return `${BHAVYA_ASSISTANT_ORIGIN}${path}`;
}

/**
 * Streams SSE tokens from Gemini REST streamGenerateContent endpoint.
 */
async function streamGeminiResponse({ model, systemPrompt, messages, apiKey, signal, onChunk }) {
  const endpointModel = model === 'gemini-2.5-pro' ? 'gemini-2.5-pro' : 'gemini-2.5-flash';
  const basePath = `/api/gemini/v1beta/models/${endpointModel}:streamGenerateContent?alt=sse`;
  const url = apiKey
    ? `https://generativelanguage.googleapis.com/v1beta/models/${endpointModel}:streamGenerateContent?alt=sse&key=${encodeURIComponent(apiKey)}`
    : resolveGatewayUrl(basePath);

  const geminiContents = messages.map((m) => ({
    role: m.role === 'assistant' ? 'model' : 'user',
    parts: [{ text: String(m.content || '') }]
  }));

  const body = {
    systemInstruction: { parts: [{ text: systemPrompt }] },
    contents: geminiContents,
    generationConfig: {
      temperature: 0.3,
      maxOutputTokens: 8192
    }
  };

  const res = await fetch(url, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    signal,
    body: JSON.stringify(body)
  });

  if (!res.ok) {
    const errText = await res.text().catch(() => '');
    throw new Error(`Gemini HTTP ${res.status}: ${errText.slice(0, 160)}`);
  }

  const reader = res.body?.getReader();
  if (!reader) throw new Error('ReadableStream not supported');

  const decoder = new TextDecoder();
  let buffer = '';
  let fullText = '';

  while (true) {
    const { done, value } = await reader.read();
    if (done) break;
    buffer += decoder.decode(value, { stream: true });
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

  if (!fullText.trim()) throw new Error('Empty Gemini stream output');
  return { content: fullText.trim(), model: `Bhavya AI • ${endpointModel}` };
}

/**
 * Streams SSE tokens from OpenAI-compatible Bhavya's AI Assistant proxy routes (Groq, Mistral, OpenRouter).
 */
async function streamOpenAICompatibleResponse({ provider, modelName, systemPrompt, messages, apiKey, signal, onChunk }) {
  const routeMap = {
    groq: '/api/groq/openai/v1/chat/completions',
    mistral: '/api/mistral/v1/chat/completions',
    openrouter: '/api/openrouter/api/v1/chat/completions'
  };
  const path = routeMap[provider];
  if (!path) throw new Error(`Unsupported provider ${provider}`);

  const url = resolveGatewayUrl(path);
  const headers = { 'Content-Type': 'application/json' };
  if (apiKey) {
    headers['Authorization'] = `Bearer ${apiKey}`;
  }
  if (provider === 'openrouter') {
    headers['HTTP-Referer'] = BHAVYA_ASSISTANT_ORIGIN;
    headers['X-Title'] = 'All College Notes - Bhavya AI';
  }

  const res = await fetch(url, {
    method: 'POST',
    headers,
    signal,
    body: JSON.stringify({
      model: modelName,
      messages: [
        { role: 'system', content: systemPrompt },
        ...messages.map((m) => ({
          role: m.role === 'assistant' ? 'assistant' : 'user',
          content: String(m.content || '')
        }))
      ],
      max_tokens: 6144,
      temperature: 0.3,
      stream: true
    })
  });

  if (!res.ok) {
    const errText = await res.text().catch(() => '');
    throw new Error(`${provider} HTTP ${res.status}: ${errText.slice(0, 160)}`);
  }

  const reader = res.body?.getReader();
  if (!reader) throw new Error('ReadableStream not supported');

  const decoder = new TextDecoder();
  let buffer = '';
  let fullText = '';

  while (true) {
    const { done, value } = await reader.read();
    if (done) break;
    buffer += decoder.decode(value, { stream: true });
    const lines = buffer.split('\n');
    buffer = lines.pop() || '';

    for (const line of lines) {
      const trimmed = line.trim();
      if (!trimmed.startsWith('data:')) continue;
      const payload = trimmed.slice(5).trim();
      if (!payload || payload === '[DONE]') continue;
      try {
        const parsed = JSON.parse(payload);
        const delta = parsed.choices?.[0]?.delta?.content;
        if (delta) {
          fullText += delta;
          onChunk?.(fullText);
        }
      } catch {
        // Ignore partial chunk
      }
    }
  }

  if (!fullText.trim()) throw new Error(`Empty ${provider} stream output`);
  return { content: fullText.trim(), model: `Bhavya AI • ${modelName}` };
}

/**
 * Calls All College Notes local/Vercel /api/ai-assistant fallback endpoint.
 */
async function callProjectBackendFallback({ options, messages, customKeys, signal }) {
  const endpoint = getApiUrl('/api/ai-assistant');
  const res = await fetch(endpoint, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    signal,
    body: JSON.stringify({
      ...options,
      messages,
      prompt: messages[messages.length - 1]?.content || '',
      apiKey: customKeys.gemini || customKeys.groq || undefined
    })
  });
  if (!res.ok) {
    throw new Error(`CampusNotes backend HTTP ${res.status}`);
  }
  const data = await res.json();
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
  const lastUserText = messages.filter((m) => m.role === 'user').slice(-1)[0]?.content || '';
  const systemPrompt = buildStudioSystemPrompt({
    ...options,
    userPromptText: lastUserText
  });

  // Build ordered attempt chain based on selected model
  const attempts = [];
  if (modelId === 'gemini-2.5-pro') {
    attempts.push({ type: 'gemini', model: 'gemini-2.5-pro', key: customKeys.gemini });
    attempts.push({ type: 'gemini', model: 'gemini-2.5-flash', key: customKeys.gemini });
  } else if (modelId === 'gemini-2.5-flash') {
    attempts.push({ type: 'gemini', model: 'gemini-2.5-flash', key: customKeys.gemini });
  } else if (modelId.startsWith('groq::')) {
    attempts.push({ type: 'openai', provider: 'groq', model: modelId.replace('groq::', ''), key: customKeys.groq });
  } else if (modelId.startsWith('mistral::')) {
    attempts.push({ type: 'openai', provider: 'mistral', model: modelId.replace('mistral::', ''), key: '' });
  } else if (modelId.startsWith('openrouter::')) {
    attempts.push({ type: 'openai', provider: 'openrouter', model: modelId.replace('openrouter::', ''), key: customKeys.openrouter });
  } else {
    attempts.push({ type: 'gemini', model: 'gemini-2.5-flash', key: customKeys.gemini });
  }

  // Always append automatic failover tiers if not already listed
  const addFallback = (entry) => {
    const exists = attempts.some((a) => a.type === entry.type && a.provider === entry.provider && a.model === entry.model);
    if (!exists) attempts.push(entry);
  };
  addFallback({ type: 'openai', provider: 'groq', model: 'openai/gpt-oss-120b', key: customKeys.groq });
  addFallback({ type: 'openai', provider: 'mistral', model: 'codestral-latest', key: '' });
  addFallback({ type: 'openai', provider: 'openrouter', model: 'openrouter/free', key: customKeys.openrouter });

  let lastError = null;
  for (const attempt of attempts) {
    if (signal?.aborted) {
      throw new DOMException('Aborted', 'AbortError');
    }
    try {
      if (attempt.type === 'gemini') {
        return await streamGeminiResponse({
          model: attempt.model,
          systemPrompt,
          messages,
          apiKey: attempt.key,
          signal,
          onChunk
        });
      }
      return await streamOpenAICompatibleResponse({
        provider: attempt.provider,
        modelName: attempt.model,
        systemPrompt,
        messages,
        apiKey: attempt.key,
        signal,
        onChunk
      });
    } catch (err) {
      if (err.name === 'AbortError') throw err;
      lastError = err;
      console.warn(`Bhavya AI attempt (${attempt.provider || attempt.model}) failed:`, err.message);
    }
  }

  // Final resilient fallback to CampusNotes serverless endpoint (includes KB + Pollinations)
  try {
    const fb = await callProjectBackendFallback({ options, messages, customKeys, signal });
    onChunk?.(fb.content);
    return fb;
  } catch (backendErr) {
    throw lastError || backendErr;
  }
}
