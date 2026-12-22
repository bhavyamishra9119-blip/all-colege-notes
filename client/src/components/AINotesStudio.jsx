import React, { useEffect, useMemo, useRef, useState } from 'react';
import {
  Bot,
  Sparkles,
  Send,
  Square,
  Copy,
  Check,
  BookmarkPlus,
  BookmarkCheck,
  Trash2,
  Printer,
  Download,
  FileText,
  GitBranch,
  AlignLeft,
  Layers,
  Zap,
  Code2,
  Settings,
  X,
  BookOpen,
  Wand2,
  Sun,
  Moon,
  RefreshCw,
  FolderOpen,
  SlidersHorizontal,
  ChevronDown,
  ChevronUp,
  Globe,
  ShieldCheck,
  Presentation,
  ChevronLeft,
  ChevronRight,
  ExternalLink,
  BookMarked,
  ImagePlus
} from 'lucide-react';
import { initialSubjects } from '../data/mockData';
import { logUserActivity } from '../utils/activityTracker';
import { triggerUniversalPrint } from '../utils/printHelper';
import RichNotesRenderer from './RichNotesRenderer';
import {
  AI_MODELS,
  NOTE_STYLES,
  NOTE_DOMAIN_SCOPES,
  DIAGRAM_TYPE_OPTIONS,
  generateWithBhavyaAI,
  fetchWebGrounding,
  factCheckNotes,
  buildRevisionSlides,
  buildNotionMarkdown,
  getSavedCustomNotes,
  saveCustomNote,
  deleteSavedCustomNote,
  getStoredAiChat,
  saveStoredAiChat,
  getStoredProviderKeys,
  saveStoredProviderKeys
} from '../utils/bhavyaAiClient';
import { STYLE_PRESETS, normalizeStyleKey } from '../utils/notesPromptEngine';

const STYLE_ICONS = {
  'text-heavy': AlignLeft,
  'diagram-heavy': GitBranch,
  'balanced': Layers,
  'exam-cram': Zap,
  'code-lab': Code2
};

const DEFAULT_WELCOME_MSG = {
  id: 'welcome-bhavya-ai',
  role: 'assistant',
  content: `### 👋 Welcome to Bhavya's AI Assistant!

Ask any academic doubt or ask me to generate **structured study notes**, **flowcharts**, **derivations**, **cheat sheets**, or **runnable lab code**.`,
  model: "Bhavya's AI Assistant"
};

export default function AINotesStudio({ currentUser, aiQuota = null, onOpenAuthModal, prefill = null, onClearPrefill }) {
  const [studioTab, setStudioTab] = useState('builder'); // 'builder' | 'chat' | 'saved'
  const [selectedModel, setSelectedModel] = useState('auto');
  const [deepThink, setDeepThink] = useState(false);
  const [settingsOpen, setSettingsOpen] = useState(false);
  const [providerKeys, setProviderKeys] = useState(() => getStoredProviderKeys());
  const [keysSavedToast, setKeysSavedToast] = useState(false);

  // Builder State
  const [builderSubject, setBuilderSubject] = useState('General Engineering');
  const [builderTopic, setBuilderTopic] = useState('');
  const [attachedContext, setAttachedContext] = useState('');
  const [noteStyle, setNoteStyle] = useState('balanced');
  const [autoAdaptive, setAutoAdaptive] = useState(true);
  const [visualRatio, setVisualRatio] = useState(55); // 0 = Pure Text, 50 = Balanced, 100 = Max Diagrams
  const [builderImage, setBuilderImage] = useState(null); // { mimeType, data, previewUrl, name }
  const [depthScore, setDepthScore] = useState(55); // 0..100 -> concise / standard / exhaustive
  const [showAdvancedControls, setShowAdvancedControls] = useState(false);
  const [diagramTypes, setDiagramTypes] = useState(['flowchart', 'mindmap', 'sequence', 'svg-schematic']);
  const [allowMermaid, setAllowMermaid] = useState(true);
  const [allowSvg, setAllowSvg] = useState(true);
  const [includeMath, setIncludeMath] = useState(true);
  const [includeTables, setIncludeTables] = useState(true);
  const [includePyq, setIncludePyq] = useState(true);
  const [includeWorkedExamples, setIncludeWorkedExamples] = useState(true);
  const [includeFormulaSheet, setIncludeFormulaSheet] = useState(true);
  const [includeMnemonics, setIncludeMnemonics] = useState(false);
  const [includeVivaQa, setIncludeVivaQa] = useState(false);

  const depth = depthScore < 34 ? 'concise' : depthScore > 66 ? 'exhaustive' : 'standard';
  const diagramDensity = visualRatio < 30 ? 'minimal' : visualRatio >= 70 ? 'maximum' : 'standard';

  const [builderOutput, setBuilderOutput] = useState('');
  const [builderModelUsed, setBuilderModelUsed] = useState('');
  const [isBuilding, setIsBuilding] = useState(false);
  const [builderError, setBuilderError] = useState('');
  const [paperMode, setPaperMode] = useState(false);
  const [refinePrompt, setRefinePrompt] = useState('');
  const [copiedOutput, setCopiedOutput] = useState(false);
  const [savedToast, setSavedToast] = useState(false);

  // DeepSearch-inspired Grounding, Domain Lens, Fact-Check & Revision Slides State
  const [domainScope, setDomainScope] = useState('syllabus');
  const [outputLanguage, setOutputLanguage] = useState('English');
  const [webGroundingEnabled, setWebGroundingEnabled] = useState(false);
  const [groundingStatus, setGroundingStatus] = useState('');
  const [groundedSources, setGroundedSources] = useState([]);
  const [factCheckReport, setFactCheckReport] = useState('');
  const [isFactChecking, setIsFactChecking] = useState(false);
  const [factCheckOpen, setFactCheckOpen] = useState(false);
  const [factCheckError, setFactCheckError] = useState('');
  const [slidesModalOpen, setSlidesModalOpen] = useState(false);
  const [slideIndex, setSlideIndex] = useState(0);

  // Chat State (hydrated asynchronously from IndexedDB)
  const [chatMessages, setChatMessages] = useState([DEFAULT_WELCOME_MSG]);
  const [chatHydrated, setChatHydrated] = useState(false);
  const [chatSubject, setChatSubject] = useState('General Engineering');
  const [chatInput, setChatInput] = useState('');
  const [chatImage, setChatImage] = useState(null); // { mimeType, data, previewUrl, name }
  const [isChatting, setIsChatting] = useState(false);
  const [copiedMsgId, setCopiedMsgId] = useState(null);

  // Saved Library State (hydrated asynchronously from IndexedDB)
  const [savedNotes, setSavedNotes] = useState([]);
  const [savedSearch, setSavedSearch] = useState('');
  const [savedSubjectFilter, setSavedSubjectFilter] = useState('ALL');

  useEffect(() => {
    let active = true;
    (async () => {
      try {
        const [notes, chat] = await Promise.all([getSavedCustomNotes(), getStoredAiChat()]);
        if (!active) return;
        if (Array.isArray(notes)) setSavedNotes(notes);
        if (Array.isArray(chat) && chat.length > 0) setChatMessages(chat);
      } finally {
        if (active) setChatHydrated(true);
      }
    })();
    return () => {
      active = false;
    };
  }, [currentUser?.username]);

  const isAuthenticated = Boolean(currentUser?.username && currentUser.username !== 'Student');
  const hasPersonalKey = Boolean(
    providerKeys?.gemini?.trim().length >= 16 ||
    providerKeys?.groq?.trim().length >= 16 ||
    providerKeys?.openrouter?.trim().length >= 16
  );

  const ensureAiAccessAllowed = () => {
    if (isAuthenticated || hasPersonalKey) return true;
    onOpenAuthModal?.('Sign in free to unlock 15 daily AI notes + cloud sync, or paste your own free Gemini/Groq key in API Keys.');
    return false;
  };

  const abortRef = useRef(null);
  const factCheckAbortRef = useRef(null);
  const chatEndRef = useRef(null);

  // Abort any in-flight generation or fact-check on unmount
  useEffect(() => {
    return () => {
      abortRef.current?.abort();
      factCheckAbortRef.current?.abort();
    };
  }, []);

  const handleSwitchStudioTab = (nextTab) => {
    if (nextTab === studioTab) return;
    if (isBuilding || isChatting || isFactChecking) {
      abortRef.current?.abort();
      factCheckAbortRef.current?.abort();
      setIsBuilding(false);
      setIsChatting(false);
      setIsFactChecking(false);
      setGroundingStatus('');
    }
    setStudioTab(nextTab);
  };

  const subjectOptions = useMemo(() => {
    const names = Array.from(new Set(initialSubjects.map((s) => `${s.name} (${s.code})`)));
    return ['General Engineering', ...names];
  }, []);

  const slidesDeck = useMemo(
    () => buildRevisionSlides(builderOutput, builderTopic || builderSubject),
    [builderOutput, builderTopic, builderSubject]
  );

  // Keyboard navigation for 16:9 Revision Slides modal
  useEffect(() => {
    if (!slidesModalOpen) return;
    const onKey = (e) => {
      if (e.key === 'Escape') {
        setSlidesModalOpen(false);
      } else if (e.key === 'ArrowRight' && slideIndex < slidesDeck.length - 1) {
        setSlideIndex((i) => i + 1);
      } else if (e.key === 'ArrowLeft' && slideIndex > 0) {
        setSlideIndex((i) => i - 1);
      }
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [slidesModalOpen, slideIndex, slidesDeck.length]);

  // Apply external prefill (from SensoryLab, NowShowing, QuickSearchPalette, Sidebar)
  useEffect(() => {
    if (!prefill) return;
    if (prefill.mode === 'saved') {
      setStudioTab('saved');
    } else if (prefill.mode === 'settings') {
      setSettingsOpen(true);
    } else if (prefill.mode === 'chat') {
      setStudioTab('chat');
      if (prefill.subject) setChatSubject(prefill.subject);
      if (prefill.topic) setChatInput(prefill.topic);
      if (prefill.context) setAttachedContext(prefill.context);
    } else {
      setStudioTab('builder');
      if (prefill.subject) setBuilderSubject(prefill.subject);
      if (prefill.topic) setBuilderTopic(prefill.topic);
      if (prefill.style) setNoteStyle(prefill.style);
      if (prefill.context) setAttachedContext(prefill.context);
    }
    onClearPrefill?.();
  }, [prefill, onClearPrefill]);

  useEffect(() => {
    if (chatHydrated) {
      saveStoredAiChat(chatMessages);
    }
  }, [chatMessages, chatHydrated]);

  useEffect(() => {
    if (studioTab === 'chat') {
      chatEndRef.current?.scrollIntoView({ behavior: 'smooth', block: 'end' });
    }
  }, [chatMessages, studioTab]);

  const compressQuestionImageFile = (file) =>
    new Promise((resolve, reject) => {
      if (!file || !file.type?.startsWith('image/')) {
        reject(new Error('Please select a valid image file (PNG/JPG/WEBP).'));
        return;
      }
      const reader = new FileReader();
      reader.onerror = () => reject(new Error('Could not read selected image.'));
      reader.onload = () => {
        const img = new Image();
        img.onerror = () => reject(new Error('Invalid image format.'));
        img.onload = () => {
          const maxDim = 1024;
          const scale = Math.min(1, maxDim / Math.max(img.width, img.height, 1));
          const w = Math.max(1, Math.round(img.width * scale));
          const h = Math.max(1, Math.round(img.height * scale));
          const canvas = document.createElement('canvas');
          canvas.width = w;
          canvas.height = h;
          const ctx = canvas.getContext('2d');
          ctx.fillStyle = '#ffffff';
          ctx.fillRect(0, 0, w, h);
          ctx.drawImage(img, 0, 0, w, h);
          const dataUrl = canvas.toDataURL('image/jpeg', 0.84);
          const base64 = dataUrl.split(',')[1] || '';
          resolve({
            mimeType: 'image/jpeg',
            data: base64,
            previewUrl: dataUrl,
            name: file.name || 'question-photo.jpg'
          });
        };
        img.src = reader.result;
      };
      reader.readAsDataURL(file);
    });

  const handleAttachImage = async (file, target = 'chat') => {
    try {
      const processed = await compressQuestionImageFile(file);
      if (target === 'builder') setBuilderImage(processed);
      else setChatImage(processed);
    } catch (err) {
      setBuilderError(err.message || 'Image upload failed');
    }
  };

  // Adjust smart meter positions & advanced controls when user picks a style preset
  const handleSelectStyle = (styleId) => {
    setAutoAdaptive(false);
    setNoteStyle(styleId);
    const preset = STYLE_PRESETS[normalizeStyleKey(styleId)] || STYLE_PRESETS.balanced;
    setVisualRatio(preset.defaultVisualPercent);
    if (preset.defaultDepthKey === 'quick_cram') setDepthScore(18);
    else if (preset.defaultDepthKey === 'exhaustive_topper') setDepthScore(90);
    else setDepthScore(55);

    const adv = preset.defaultAdvanced || {};
    setAllowMermaid(adv.allowMermaid !== false);
    setAllowSvg(adv.allowSvg !== false);
    setIncludeMath(adv.includeMath !== false);
    setIncludeTables(adv.includeTables !== false);
    setIncludePyq(adv.includePyqTraps !== false);
    setIncludeWorkedExamples(adv.includeWorkedExamples !== false);
    setIncludeFormulaSheet(adv.includeFormulaSheet !== false);
    setIncludeMnemonics(Boolean(adv.includeMnemonics));
    setIncludeVivaQa(Boolean(adv.includeVivaQa));
  };

  // Sync top style card automatically when sliding the Text <-> Diagram meter
  const handleSlideVisualRatio = (val) => {
    setAutoAdaptive(false);
    const next = Math.max(0, Math.min(100, Number(val)));
    setVisualRatio(next);
    if (noteStyle !== 'code-lab' && noteStyle !== 'exam-cram') {
      if (next <= 30) setNoteStyle('text-heavy');
      else if (next >= 70) setNoteStyle('diagram-heavy');
      else setNoteStyle('balanced');
    }
  };

  const getVisualMeterDescriptor = (val) => {
    if (val <= 20) return 'Pure Text & Proofs';
    if (val <= 40) return 'Text-First + Summary Diagram';
    if (val <= 60) return 'Balanced Hybrid';
    if (val <= 80) return 'Visual-First + Bullet Notes';
    return 'Max Flowcharts & Diagrams';
  };

  const getDepthMeterDescriptor = (val) => {
    if (val < 34) return '⚡ Quick Cram Sheet';
    if (val > 66) return '👑 Exhaustive Master';
    return '📘 Semester Standard';
  };

  const toggleDiagramType = (typeId) => {
    setDiagramTypes((prev) =>
      prev.includes(typeId)
        ? (prev.length > 1 ? prev.filter((t) => t !== typeId) : prev)
        : [...prev, typeId]
    );
  };

  const handleStopGeneration = () => {
    abortRef.current?.abort();
    factCheckAbortRef.current?.abort();
    setGroundingStatus('');
    setIsBuilding(false);
    setIsChatting(false);
    setIsFactChecking(false);
  };

  const handleBuildCustomNotes = async (overridePrompt = null) => {
    const topicText = (overridePrompt || builderTopic).trim() || (builderImage ? 'Solve the attached question image completely with step-by-step diagrams and notes.' : '');
    if (!topicText || isBuilding) return;
    if (!ensureAiAccessAllowed()) return;

    abortRef.current?.abort();
    const controller = new AbortController();
    abortRef.current = controller;

    setIsBuilding(true);
    setBuilderError('');
    setFactCheckReport('');
    setFactCheckOpen(false);
    setFactCheckError('');
    if (!overridePrompt) {
      setBuilderOutput('');
      setGroundedSources([]);
    }
    setBuilderModelUsed('');

    let activeSources = groundedSources;
    if (webGroundingEnabled && (!overridePrompt || activeSources.length === 0)) {
      setGroundingStatus('Searching Wikipedia, arXiv & web sources...');
      try {
        const searchQ = `${builderSubject !== 'General Engineering' ? builderSubject + ' ' : ''}${topicText}`.slice(0, 150);
        activeSources = await fetchWebGrounding(searchQ, domainScope, controller.signal);
        setGroundedSources(activeSources);
      } catch (gErr) {
        if (gErr.name === 'AbortError') {
          setGroundingStatus('');
          setIsBuilding(false);
          return;
        }
        activeSources = [];
      }
      setGroundingStatus('');
    }

    const styleObj = NOTE_STYLES.find((s) => s.id === noteStyle);
    const messages = overridePrompt && builderOutput
      ? [
          { role: 'user', content: `Build custom ${styleObj?.name || noteStyle} on: ${builderTopic}` },
          { role: 'assistant', content: builderOutput },
          { role: 'user', content: `Refine and regenerate/update the notes as requested: ${overridePrompt}` }
        ]
      : [
          {
            role: 'user',
            content: `Build complete custom study notes for Subject: "${builderSubject}".\nTopic / Requirements: ${topicText}\nRequested Format: ${autoAdaptive ? 'Smart Auto-Adaptive' : (styleObj?.name || noteStyle)}.`,
            images: builderImage ? [{ mimeType: builderImage.mimeType, data: builderImage.data }] : undefined
          }
        ];

    try {
      const result = await generateWithBhavyaAI({
        messages,
        modelId: selectedModel,
        signal: controller.signal,
        options: {
          mode: 'custom-notes',
          autoAdaptive,
          deepThink,
          noteStyle,
          depth,
          visualRatio,
          diagramDensity,
          diagramTypes,
          allowMermaid,
          allowSvg,
          includeMath,
          includeTables,
          includePyq,
          includeWorkedExamples,
          includeFormulaSheet,
          includeMnemonics,
          includeVivaQa,
          subject: builderSubject,
          domainScope,
          outputLanguage,
          groundedSources: activeSources,
          unitContext: attachedContext
        },
        onChunk: (partial) => setBuilderOutput(partial)
      });

      setBuilderOutput(result.content);
      setBuilderModelUsed(result.model);
      setRefinePrompt('');

      logUserActivity(
        currentUser?.username || 'Student',
        'AI_QUERY',
        `Custom Notes (${styleObj?.shortName || noteStyle}): ${builderSubject}`,
        topicText.slice(0, 220),
        { model: result.model, solutionSnippet: result.content.slice(0, 260) }
      );
    } catch (err) {
      if (err.name !== 'AbortError') {
        if (err.code === 'AUTH_REQUIRED') {
          onOpenAuthModal?.(err.message);
        }
        setBuilderError(err.message || 'Failed to generate notes. Please check your internet connection or try another model.');
      }
    } finally {
      setGroundingStatus('');
      setIsBuilding(false);
    }
  };

  const handleRunFactCheck = async () => {
    if (!builderOutput || isBuilding || isFactChecking) return;
    if (!ensureAiAccessAllowed()) return;
    factCheckAbortRef.current?.abort();
    const ctrl = new AbortController();
    factCheckAbortRef.current = ctrl;

    setFactCheckOpen(true);
    setIsFactChecking(true);
    setFactCheckError('');
    setFactCheckReport('');

    try {
      const res = await factCheckNotes({
        content: builderOutput,
        topic: builderTopic,
        subject: builderSubject,
        modelId: selectedModel,
        groundedSources,
        signal: ctrl.signal,
        onChunk: (partial) => setFactCheckReport(partial)
      });
      setFactCheckReport(res.report);
      if (res.sources?.length > 0 && groundedSources.length === 0) {
        setGroundedSources(res.sources);
      }
    } catch (err) {
      if (err.name !== 'AbortError') {
        if (err.code === 'AUTH_REQUIRED') {
          onOpenAuthModal?.(err.message);
        }
        setFactCheckError(err.message || 'Fact-check failed. Please retry.');
      }
    } finally {
      setIsFactChecking(false);
    }
  };

  const handleSendChat = async (customText = null) => {
    const rawText = (customText ?? chatInput).trim();
    const attachedImg = customText === null ? chatImage : null;
    const text = rawText || (attachedImg ? 'Analyze this question picture carefully and solve it step-by-step with diagrams for each stage.' : '');
    if (!text || isChatting) return;
    if (!ensureAiAccessAllowed()) return;

    abortRef.current?.abort();
    const controller = new AbortController();
    abortRef.current = controller;

    const userMsg = {
      id: `u-${Date.now()}`,
      role: 'user',
      content: text,
      previewUrl: attachedImg?.previewUrl || null,
      images: attachedImg ? [{ mimeType: attachedImg.mimeType, data: attachedImg.data }] : undefined
    };
    const botId = `a-${Date.now() + 1}`;
    const placeholderBot = {
      id: botId,
      role: 'assistant',
      content: '',
      model: 'Connecting to Bhavya AI...'
    };

    const nextHistory = [...chatMessages, userMsg];
    setChatMessages([...nextHistory, placeholderBot]);
    if (customText === null) {
      setChatInput('');
      setChatImage(null);
    }
    setIsChatting(true);

    // Send up to last 10 turns (excluding welcome greeting)
    const apiMessages = nextHistory
      .filter((m) => m.id !== 'welcome-bhavya-ai')
      .slice(-10)
      .map((m) => ({
        role: m.role,
        content: m.content,
        images: m.images
      }));

    try {
      const result = await generateWithBhavyaAI({
        messages: apiMessages,
        modelId: selectedModel,
        signal: controller.signal,
        options: {
          mode: 'qa',
          deepThink,
          subject: chatSubject,
          unitContext: attachedContext
        },
        onChunk: (partial) => {
          setChatMessages((prev) =>
            prev.map((m) => (m.id === botId ? { ...m, content: partial } : m))
          );
        }
      });

      setChatMessages((prev) =>
        prev.map((m) =>
          m.id === botId ? { ...m, content: result.content, model: result.model } : m
        )
      );

      logUserActivity(
        currentUser?.username || 'Student',
        'AI_QUERY',
        `Bhavya AI Chat: ${chatSubject}`,
        text.slice(0, 220),
        { model: result.model, solutionSnippet: result.content.slice(0, 260) }
      );
    } catch (err) {
      if (err.name !== 'AbortError') {
        if (err.code === 'AUTH_REQUIRED') {
          onOpenAuthModal?.(err.message);
        }
        setChatMessages((prev) =>
          prev.map((m) =>
            m.id === botId
              ? {
                  ...m,
                  content: `⚠️ **Unable to reach AI provider:** ${err.message}\n\nPlease check your internet connection, try switching the model dropdown above, or add a personal Gemini/Groq API key in **AI Settings**.`,
                  model: 'Error'
                }
              : m
          )
        );
      }
    } finally {
      setIsChatting(false);
    }
  };

  const handleSaveCurrentNote = async (contentToSave, titleHint, subjectHint, styleHint, modelHint, metaOverrides = {}) => {
    if (!contentToSave?.trim()) return;
    const headingMatch = contentToSave.match(/^#+\s+(.+)$/m);
    const derivedTitle = headingMatch
      ? headingMatch[1].replace(/[*`]/g, '').slice(0, 80)
      : (titleHint || 'Custom AI Notes').slice(0, 80);

    await saveCustomNote({
      title: derivedTitle,
      subject: subjectHint,
      noteStyle: styleHint,
      visualPercent: metaOverrides.visualPercent ?? visualRatio,
      depthScore: metaOverrides.depthScore ?? depthScore,
      depthKey: metaOverrides.depthKey ?? depth,
      domainScope: metaOverrides.domainScope ?? domainScope,
      outputLanguage: metaOverrides.outputLanguage ?? outputLanguage,
      groundedSources: metaOverrides.groundedSources ?? groundedSources,
      content: contentToSave,
      model: modelHint || "Bhavya's AI Assistant"
    });
    const updated = await getSavedCustomNotes();
    setSavedNotes(updated);
    setSavedToast(true);
    setTimeout(() => setSavedToast(false), 2200);
  };

  const handleExportMarkdown = (content, filenameBase = 'Custom_AI_Notes') => {
    if (!content) return;
    const safeName = filenameBase.replace(/[^a-zA-Z0-9_\-]/g, '_').slice(0, 50);
    const blob = new Blob([content], { type: 'text/markdown;charset=utf-8' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = `${safeName}.md`;
    document.body.appendChild(a);
    a.click();
    document.body.removeChild(a);
    setTimeout(() => URL.revokeObjectURL(url), 2000);
  };

  const handleExportRenderedHtml = (containerId, title = 'Custom AI Notes') => {
    const el = document.getElementById(containerId);
    if (!el) return;
    const htmlDoc = `<!DOCTYPE html>
<html lang="en">
<head>
<meta charset="UTF-8" />
<meta name="viewport" content="width=device-width, initial-scale=1.0" />
<title>${title}</title>
<link rel="stylesheet" href="https://cdn.jsdelivr.net/npm/katex@0.16.11/dist/katex.min.css" />
<style>
  body { font-family: Inter, system-ui, sans-serif; max-width: 920px; margin: 28px auto; padding: 0 18px; line-height: 1.65; color: #0f172a; background: #ffffff; }
  h1, h2, h3, h4 { color: #0f172a; margin-top: 1.3em; }
  svg { max-width: 100%; height: auto; }
  .ai-diagram-card, .ai-diagram-canvas { background: #0f172a; color: #f8fafc; padding: 12px; border-radius: 10px; margin: 12px 0; -webkit-print-color-adjust: exact; print-color-adjust: exact; }
  table { border-collapse: collapse; width: 100%; margin: 14px 0; }
  th, td { border: 1px solid #cbd5e1; padding: 8px 10px; text-align: left; }
  th { background: #f1f5f9; }
  pre, code { background: #0f172a; color: #e2e8f0; border-radius: 6px; padding: 2px 6px; }
  .ai-diagram-actions, .ai-diagram-header button { display: none; }
</style>
</head>
<body>
<h1>${title}</h1>
<p style="color:#64748b;font-size:13px;">Generated with Bhavya's AI Assistant • All College Notes</p>
<hr/>
${el.innerHTML}
</body>
</html>`;
    const blob = new Blob([htmlDoc], { type: 'text/html;charset=utf-8' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = `${title.replace(/[^a-zA-Z0-9_\-]/g, '_').slice(0, 50)}.html`;
    document.body.appendChild(a);
    a.click();
    document.body.removeChild(a);
    setTimeout(() => URL.revokeObjectURL(url), 2000);
  };

  const savedSubjects = useMemo(
    () => Array.from(new Set(savedNotes.map((n) => n.subject).filter(Boolean))),
    [savedNotes]
  );

  const filteredSavedNotes = useMemo(() => {
    const q = savedSearch.toLowerCase().trim();
    return savedNotes.filter((n) => {
      if (savedSubjectFilter !== 'ALL' && n.subject !== savedSubjectFilter) return false;
      if (!q) return true;
      return (
        n.title.toLowerCase().includes(q) ||
        n.subject.toLowerCase().includes(q) ||
        n.content.toLowerCase().includes(q)
      );
    });
  }, [savedNotes, savedSearch, savedSubjectFilter]);

  return (
    <div className="section-container ai-studio-root">
      {/* 1. BRANDED STUDIO HEADER */}
      <div className="glass-panel ai-studio-header">
        <div className="ai-studio-brand">
          <div className="ai-studio-avatar">
            <Bot size={20} color="#07090e" />
          </div>
          <div style={{ minWidth: 0 }}>
            <h1 style={{ margin: 0, fontSize: 'clamp(1.08rem, 2vw, 1.38rem)', fontWeight: 900, color: 'var(--text-main)' }}>
              Bhavya&apos;s AI Assistant
            </h1>
            <p className="ai-studio-subtitle" style={{ margin: '2px 0 0', fontSize: '0.8rem', color: 'var(--text-muted)' }}>
              Custom notes, flowcharts, cheat sheets &amp; academic Q&amp;A.
            </p>
          </div>
        </div>

        <div className="ai-studio-controls">
          <button
            type="button"
            className={`ai-pill-btn ${deepThink ? 'active' : ''}`}
            onClick={() => setDeepThink((v) => !v)}
            title="Allocates a deeper Gemini thinking budget (4096 tokens) for tricky proofs, circuits & derivations"
          >
            <Sparkles size={14} /> {deepThink ? 'Deep Think ON' : 'Deep Think'}
          </button>

          <select
            className="ai-select-control ai-model-select"
            value={selectedModel}
            onChange={(e) => setSelectedModel(e.target.value)}
            title="Select Bhavya's AI Assistant Model"
          >
            {AI_MODELS.map((m) => (
              <option key={m.id} value={m.id}>
                {m.label} ({m.badge})
              </option>
            ))}
          </select>

          <button
            type="button"
            className="btn-outline ai-icon-btn"
            onClick={() => setSettingsOpen(true)}
            title="Configure Optional API Keys"
          >
            <Settings size={15} />
            <span>Keys</span>
          </button>
        </div>
      </div>

      {!isAuthenticated && !hasPersonalKey && (
        <div className="ai-gate-banner">
          <div>
            <strong>Anti-Bot Token Protection Active:</strong> Static semester notes &amp; papers are 100% open. Sign in with a free student account for{' '}
            <strong>15 daily AI notes + Cross-Device Cloud Sync</strong>, or add your own free API key.
          </div>
          <div style={{ display: 'flex', gap: '8px', flexWrap: 'wrap' }}>
            <button type="button" className="ai-primary-btn" style={{ padding: '7px 14px', fontSize: '0.78rem' }} onClick={() => onOpenAuthModal?.()}>
              Sign In Free
            </button>
            <button type="button" className="btn-outline ai-icon-btn" style={{ fontSize: '0.78rem' }} onClick={() => setSettingsOpen(true)}>
              Use Own API Key
            </button>
          </div>
        </div>
      )}

      {/* 2. STUDIO MODE TABS */}
      <div className="ai-studio-tabs">
        <button
          type="button"
          className={`ai-studio-tab ${studioTab === 'builder' ? 'active' : ''}`}
          onClick={() => handleSwitchStudioTab('builder')}
        >
          <Wand2 size={16} />
          <span>Custom Notes Builder</span>
        </button>
        <button
          type="button"
          className={`ai-studio-tab ${studioTab === 'chat' ? 'active' : ''}`}
          onClick={() => handleSwitchStudioTab('chat')}
        >
          <Sparkles size={16} />
          <span>Ask AI Tutor (Chat)</span>
        </button>
        <button
          type="button"
          className={`ai-studio-tab ${studioTab === 'saved' ? 'active' : ''}`}
          onClick={() => handleSwitchStudioTab('saved')}
        >
          <FolderOpen size={16} />
          <span>Saved Notes ({savedNotes.length})</span>
        </button>
      </div>

      {/* Attached Reader Context Banner */}
      {attachedContext && (
        <div className="ai-context-pill">
          <BookOpen size={14} color="#00f0ff" />
          <span>Unit notes context attached from Reader ({attachedContext.length} chars)</span>
          <button type="button" onClick={() => setAttachedContext('')} title="Remove attached context">
            <X size={14} />
          </button>
        </div>
      )}

      {/* ===================================================================
          TAB A: CUSTOM NOTES & DIAGRAM BUILDER
         =================================================================== */}
      {studioTab === 'builder' && (
        <div className="ai-builder-layout">
          <div className="glass-panel ai-builder-config">
            {/* Step 1: Note Style Presets */}
            <div className="ai-config-block">
              <div className="ai-config-label" style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', gap: '8px', flexWrap: 'wrap' }}>
                <span>1. Choose Your Desired Notes Style</span>
                <button
                  type="button"
                  onClick={() => setAutoAdaptive((v) => !v)}
                  className={`ai-pill-btn ${autoAdaptive ? 'active' : ''}`}
                  title="Automatically matches diagram density vs. prose based on whether your topic is circuit-heavy, derivation-heavy, or theory"
                >
                  <Sparkles size={13} /> {autoAdaptive ? '✓ Smart Auto-Adaptive ON' : 'Smart Auto-Adaptive OFF'}
                </button>
              </div>
              <div className="ai-style-grid">
                {NOTE_STYLES.map((style) => {
                  const Icon = STYLE_ICONS[style.id] || Layers;
                  const active = noteStyle === style.id;
                  return (
                    <button
                      key={style.id}
                      type="button"
                      onClick={() => handleSelectStyle(style.id)}
                      className={`ai-style-card ${active ? 'active' : ''}`}
                      style={{ '--style-accent': style.accent }}
                    >
                      <div className="ai-style-card-top">
                        <Icon size={17} color={active ? style.accent : '#94a3b8'} />
                        <span className="ai-style-badge" style={{ color: style.accent }}>
                          {style.badge}
                        </span>
                      </div>
                      <div className="ai-style-title">{style.name}</div>
                      <div className="ai-style-desc">{style.description}</div>
                    </button>
                  );
                })}
              </div>
            </div>

            {/* Step 2: Subject & Custom Topic Prompt */}
            <div className="ai-config-block">
              <div className="ai-config-label">2. Subject & Custom Topic Instructions</div>
              <div className="ai-input-row" style={{ display: 'flex', gap: '10px', flexWrap: 'wrap' }}>
                <select
                  className="ai-select-control"
                  style={{ flex: '1 1 220px' }}
                  value={builderSubject}
                  onChange={(e) => setBuilderSubject(e.target.value)}
                >
                  {subjectOptions.map((s) => (
                    <option key={s} value={s}>{s}</option>
                  ))}
                </select>
                <select
                  className="ai-select-control"
                  style={{ flex: '0 1 190px' }}
                  value={outputLanguage}
                  onChange={(e) => setOutputLanguage(e.target.value)}
                  title="Choose Output Notes Language"
                  aria-label="Output Notes Language"
                >
                  <option value="English">🌐 English (Standard)</option>
                  <option value="Hinglish (Simple Hindi + English technical terms)">🇮🇳 Hinglish (Easy)</option>
                  <option value="Hindi">🇮🇳 Hindi (हिंदी)</option>
                </select>
              </div>
              <textarea
                className="ai-topic-textarea"
                rows={3}
                value={builderTopic}
                onChange={(e) => setBuilderTopic(e.target.value)}
                onPaste={(e) => {
                  const items = e.clipboardData?.items || [];
                  for (const item of items) {
                    if (item.type?.startsWith('image/')) {
                      const file = item.getAsFile();
                      if (file) handleAttachImage(file, 'builder');
                      break;
                    }
                  }
                }}
                placeholder="Enter any topic or instructions (or upload/paste a question pic below)..."
              />

              <div className="ai-vision-upload-bar" style={{ marginTop: '8px' }}>
                <label className="ai-vision-btn">
                  <ImagePlus size={14} /> Upload Question Pic (Vision)
                  <input
                    type="file"
                    accept="image/*"
                    style={{ display: 'none' }}
                    onChange={(e) => {
                      const file = e.target.files?.[0];
                      if (file) handleAttachImage(file, 'builder');
                      e.target.value = '';
                    }}
                  />
                </label>
                {builderImage && (
                  <span className="ai-vision-preview-chip">
                    <img src={builderImage.previewUrl} alt="Uploaded question" />
                    <span>{builderImage.name}</span>
                    <button
                      type="button"
                      className="ai-vision-remove-btn"
                      onClick={() => setBuilderImage(null)}
                    >
                      Remove
                    </button>
                  </span>
                )}
              </div>

              {/* Research Lens & Live Web Grounding Controls */}
              <div className="ai-grounding-bar">
                <div className="ai-lens-group">
                  <span className="ai-mini-label" style={{ margin: 0 }}>Lens:</span>
                  {NOTE_DOMAIN_SCOPES.map((sc) => (
                    <button
                      key={sc.id}
                      type="button"
                      title={sc.desc}
                      className={`ai-pill-btn ${domainScope === sc.id ? 'active' : ''}`}
                      onClick={() => setDomainScope(sc.id)}
                    >
                      {sc.label}
                    </button>
                  ))}
                </div>

                <button
                  type="button"
                  className={`ai-grounding-toggle ${webGroundingEnabled ? 'active' : ''}`}
                  onClick={() => setWebGroundingEnabled((v) => !v)}
                  title="Search Wikipedia, arXiv & Web before generating notes to ground facts and include real citations"
                >
                  <Globe size={14} />
                  <span>{webGroundingEnabled ? '✓ Web & Paper Citations ON' : 'Cite Live Web & Papers'}</span>
                </button>
              </div>
            </div>

            {/* Step 3: Glowing Sliding Meters (Replaces clutter of buttons & checkboxes) */}
            <div className="ai-config-block">
              <div className="ai-config-label">3. Notes Style & Depth Sliding Meters</div>

              <div className="ai-meters-grid">
                {/* Meter 1: Text-Heavy <-> Diagram & Flowchart Heavy */}
                <div className="ai-meter-card">
                  <div className="ai-meter-header">
                    <span className="ai-meter-title">📝 Text vs. 📊 Diagrams & Flowcharts</span>
                    <span className="ai-meter-badge cyan">
                      {100 - visualRatio}% Text • {visualRatio}% Visuals
                    </span>
                  </div>

                  <div className="ai-meter-slider-wrap">
                    <input
                      type="range"
                      min={0}
                      max={100}
                      step={5}
                      value={visualRatio}
                      onChange={(e) => handleSlideVisualRatio(e.target.value)}
                      className="ai-meter-range ai-meter-range-balance"
                      style={{ '--meter-pct': `${visualRatio}%` }}
                      aria-label="Text-heavy to Diagram-heavy balance meter"
                    />
                  </div>

                  <div className="ai-meter-ticks">
                    {[
                      { val: 10, label: 'Pure Text' },
                      { val: 30, label: 'Text-First' },
                      { val: 50, label: '50 / 50' },
                      { val: 75, label: 'Visual-First' },
                      { val: 95, label: 'Max Diagrams' }
                    ].map((tick) => (
                      <button
                        key={tick.val}
                        type="button"
                        className={`ai-meter-tick ${Math.abs(visualRatio - tick.val) <= 10 ? 'active' : ''}`}
                        onClick={() => handleSlideVisualRatio(tick.val)}
                      >
                        {tick.label}
                      </button>
                    ))}
                  </div>
                  <div className="ai-meter-caption">{getVisualMeterDescriptor(visualRatio)}</div>
                </div>

                {/* Meter 2: Depth / Detail Spectrum */}
                <div className="ai-meter-card">
                  <div className="ai-meter-header">
                    <span className="ai-meter-title">⚡ Quick Cram vs. 👑 Deep Master</span>
                    <span className="ai-meter-badge purple">
                      {getDepthMeterDescriptor(depthScore)}
                    </span>
                  </div>

                  <div className="ai-meter-slider-wrap">
                    <input
                      type="range"
                      min={0}
                      max={100}
                      step={5}
                      value={depthScore}
                      onChange={(e) => setDepthScore(Number(e.target.value))}
                      className="ai-meter-range ai-meter-range-depth"
                      style={{ '--meter-pct': `${depthScore}%` }}
                      aria-label="Notes depth level meter"
                    />
                  </div>

                  <div className="ai-meter-ticks">
                    {[
                      { val: 15, label: 'Quick Cram' },
                      { val: 50, label: 'Semester Standard' },
                      { val: 90, label: 'Exhaustive Topper' }
                    ].map((tick) => (
                      <button
                        key={tick.val}
                        type="button"
                        className={`ai-meter-tick ${
                          (tick.val < 34 && depthScore < 34) ||
                          (tick.val >= 34 && tick.val <= 66 && depthScore >= 34 && depthScore <= 66) ||
                          (tick.val > 66 && depthScore > 66)
                            ? 'active'
                            : ''
                        }`}
                        onClick={() => setDepthScore(tick.val)}
                      >
                        {tick.label}
                      </button>
                    ))}
                  </div>
                  <div className="ai-meter-caption">
                    {depth === 'concise'
                      ? 'High-yield bullet points & essential formulas'
                      : depth === 'exhaustive'
                        ? 'Full derivations, edge cases & 14-mark university answers'
                        : 'Complete unit coverage tuned for semester exams'}
                  </div>
                </div>
              </div>

              {/* Collapsible Advanced Controls (Hidden by default for clean UI) */}
              <div className="ai-advanced-wrap">
                <button
                  type="button"
                  className="ai-advanced-toggle"
                  onClick={() => setShowAdvancedControls((s) => !s)}
                >
                  <SlidersHorizontal size={14} />
                  <span>Advanced Diagram & Element Controls</span>
                  {showAdvancedControls ? <ChevronUp size={14} /> : <ChevronDown size={14} />}
                </button>

                {showAdvancedControls && (
                  <div className="ai-advanced-body">
                    <div>
                      <span className="ai-mini-label">Preferred Diagram Formats</span>
                      <div className="ai-pill-group" style={{ flexWrap: 'wrap' }}>
                        {DIAGRAM_TYPE_OPTIONS.map((dt) => (
                          <button
                            key={dt.id}
                            type="button"
                            className={`ai-pill-btn ${diagramTypes.includes(dt.id) ? 'active' : ''}`}
                            onClick={() => toggleDiagramType(dt.id)}
                          >
                            {dt.label}
                          </button>
                        ))}
                      </div>
                    </div>

                    <div>
                      <span className="ai-mini-label">Included Study Elements</span>
                      <div className="ai-pill-group" style={{ flexWrap: 'wrap' }}>
                        <button
                          type="button"
                          className={`ai-pill-btn ${allowMermaid ? 'active' : ''}`}
                          onClick={() => setAllowMermaid((v) => !v)}
                        >
                          {allowMermaid ? '✓ ' : ''}Mermaid Diagrams
                        </button>
                        <button
                          type="button"
                          className={`ai-pill-btn ${allowSvg ? 'active' : ''}`}
                          onClick={() => setAllowSvg((v) => !v)}
                        >
                          {allowSvg ? '✓ ' : ''}Inline SVG Schematics
                        </button>
                        <button
                          type="button"
                          className={`ai-pill-btn ${includeMath ? 'active' : ''}`}
                          onClick={() => setIncludeMath((v) => !v)}
                        >
                          {includeMath ? '✓ ' : ''}KaTeX Math & Derivations
                        </button>
                        <button
                          type="button"
                          className={`ai-pill-btn ${includeTables ? 'active' : ''}`}
                          onClick={() => setIncludeTables((v) => !v)}
                        >
                          {includeTables ? '✓ ' : ''}Comparison Tables
                        </button>
                        <button
                          type="button"
                          className={`ai-pill-btn ${includeWorkedExamples ? 'active' : ''}`}
                          onClick={() => setIncludeWorkedExamples((v) => !v)}
                        >
                          {includeWorkedExamples ? '✓ ' : ''}Worked Examples
                        </button>
                        <button
                          type="button"
                          className={`ai-pill-btn ${includePyq ? 'active' : ''}`}
                          onClick={() => setIncludePyq((v) => !v)}
                        >
                          {includePyq ? '✓ ' : ''}Exam PYQs & Traps
                        </button>
                        <button
                          type="button"
                          className={`ai-pill-btn ${includeFormulaSheet ? 'active' : ''}`}
                          onClick={() => setIncludeFormulaSheet((v) => !v)}
                        >
                          {includeFormulaSheet ? '✓ ' : ''}Quick Formula Sheet
                        </button>
                        <button
                          type="button"
                          className={`ai-pill-btn ${includeMnemonics ? 'active' : ''}`}
                          onClick={() => setIncludeMnemonics((v) => !v)}
                        >
                          {includeMnemonics ? '✓ ' : ''}Mnemonics
                        </button>
                        <button
                          type="button"
                          className={`ai-pill-btn ${includeVivaQa ? 'active' : ''}`}
                          onClick={() => setIncludeVivaQa((v) => !v)}
                        >
                          {includeVivaQa ? '✓ ' : ''}Viva / Lab Q&A
                        </button>
                      </div>
                    </div>
                  </div>
                )}
              </div>
            </div>

            <div className="ai-generate-bar">
              {isBuilding ? (
                <button type="button" className="ai-stop-btn" onClick={handleStopGeneration}>
                  <Square size={15} /> Stop Generating
                </button>
              ) : (
                <button
                  type="button"
                  className="ai-primary-btn"
                  disabled={!builderTopic.trim()}
                  onClick={() => handleBuildCustomNotes()}
                >
                  <Wand2 size={17} /> Build Custom Notes Now
                </button>
              )}
            </div>
          </div>

          {/* Live Rendered Notes Output */}
          {(builderOutput || isBuilding || builderError) && (
            <div className={`glass-panel ai-builder-output ${paperMode ? 'paper-surface' : ''}`}>
              <div className="ai-output-toolbar no-print">
                <div style={{ display: 'flex', alignItems: 'center', gap: '8px', flexWrap: 'wrap' }}>
                  <span className="badge-neon" style={{ fontSize: '0.7rem' }}>
                    {groundingStatus
                      ? `🌐 ${groundingStatus}`
                      : isBuilding
                        ? '⚡ STREAMING CUSTOM NOTES...'
                        : '✅ READY'}
                  </span>
                  {builderModelUsed && (
                    <span style={{ fontSize: '0.74rem', color: 'var(--text-muted)' }}>
                      {builderModelUsed}
                    </span>
                  )}
                </div>

                <div className="ai-output-actions">
                  <button
                    type="button"
                    onClick={() => setPaperMode((p) => !p)}
                    title="Toggle Digital Light / Cyber Dark Mode"
                  >
                    {paperMode ? <Moon size={14} /> : <Sun size={14} />}
                    <span>{paperMode ? 'Cyber' : 'Digital'}</span>
                  </button>
                  <button
                    type="button"
                    onClick={() => {
                      setSlideIndex(0);
                      setSlidesModalOpen(true);
                    }}
                    disabled={!builderOutput || isBuilding || slidesDeck.length === 0}
                    title="View notes as Interactive 16:9 Revision Slides"
                  >
                    <Presentation size={14} />
                    <span>Slides</span>
                  </button>
                  <button
                    type="button"
                    onClick={handleRunFactCheck}
                    disabled={!builderOutput || isBuilding || isFactChecking}
                    title="Verify factual claims, formulas & complexities with AI + Web Search"
                  >
                    <ShieldCheck size={14} />
                    <span>{isFactChecking ? 'Checking...' : 'Fact-Check'}</span>
                  </button>
                  <button
                    type="button"
                    onClick={() => {
                      navigator.clipboard?.writeText(builderOutput);
                      setCopiedOutput(true);
                      setTimeout(() => setCopiedOutput(false), 1800);
                    }}
                    disabled={!builderOutput}
                  >
                    {copiedOutput ? <Check size={14} /> : <Copy size={14} />}
                    <span>{copiedOutput ? 'Copied' : 'Copy'}</span>
                  </button>
                  <button
                    type="button"
                    onClick={() =>
                      handleSaveCurrentNote(builderOutput, builderTopic, builderSubject, noteStyle, builderModelUsed)
                    }
                    disabled={!builderOutput || isBuilding}
                  >
                    {savedToast ? <BookmarkCheck size={14} color="#10b981" /> : <BookmarkPlus size={14} />}
                    <span>{savedToast ? 'Saved!' : 'Save'}</span>
                  </button>
                  <button
                    type="button"
                    onClick={() => triggerUniversalPrint(builderTopic || 'Custom_AI_Notes')}
                    disabled={!builderOutput || isBuilding}
                  >
                    <Printer size={14} />
                    <span>PDF</span>
                  </button>
                  <button
                    type="button"
                    onClick={() => handleExportMarkdown(builderOutput, builderTopic || builderSubject)}
                    disabled={!builderOutput || isBuilding}
                  >
                    <FileText size={14} />
                    <span>.MD</span>
                  </button>
                  <button
                    type="button"
                    onClick={() =>
                      handleExportMarkdown(
                        buildNotionMarkdown(builderOutput, {
                          title: builderTopic || builderSubject,
                          subject: builderSubject,
                          model: builderModelUsed,
                          noteStyle
                        }),
                        `${builderTopic || builderSubject}_Notion`
                      )
                    }
                    disabled={!builderOutput || isBuilding}
                    title="Download Notion / Obsidian Markdown with YAML front-matter"
                  >
                    <BookMarked size={14} />
                    <span>Notion</span>
                  </button>
                  <button
                    type="button"
                    onClick={() => handleExportRenderedHtml('ai-builder-printable', builderTopic || builderSubject)}
                    disabled={!builderOutput || isBuilding}
                  >
                    <Download size={14} />
                    <span>.HTML</span>
                  </button>
                </div>
              </div>

              {builderError && (
                <div className="ai-error-banner">{builderError}</div>
              )}

              {groundedSources.length > 0 && (
                <div className="ai-sources-strip no-print">
                  <span className="ai-sources-title">
                    <Globe size={13} /> Verified Grounding Sources ({groundedSources.length}):
                  </span>
                  <div className="ai-sources-list">
                    {groundedSources.map((src, idx) => (
                      <a
                        key={`${src.url}-${idx}`}
                        href={src.url}
                        target="_blank"
                        rel="noopener noreferrer"
                        className={`ai-source-chip tone-${src.tone || 'slate'}`}
                        title={src.snippet || src.title}
                      >
                        <span className="ai-source-badge">{src.badge || src.source}</span>
                        <span className="ai-source-name">{src.title}</span>
                        <ExternalLink size={11} />
                      </a>
                    ))}
                  </div>
                </div>
              )}

              {factCheckOpen && (
                <div className="ai-factcheck-panel no-print">
                  <div className="ai-factcheck-header">
                    <div style={{ display: 'flex', alignItems: 'center', gap: '8px' }}>
                      <ShieldCheck size={16} color="#fbbf24" />
                      <strong>AI Fact-Check & Formula Verification</strong>
                      {isFactChecking && <span style={{ fontSize: '0.75rem', color: '#94a3b8' }}>Analyzing claims...</span>}
                    </div>
                    <button type="button" onClick={() => setFactCheckOpen(false)} title="Close Fact-Check">
                      <X size={15} />
                    </button>
                  </div>
                  {factCheckError ? (
                    <div style={{ color: '#f87171', fontSize: '0.82rem' }}>{factCheckError}</div>
                  ) : (
                    <div className="ai-factcheck-body">
                      {factCheckReport || 'Scanning definitions, formulas, and empirical claims against academic references...'}
                    </div>
                  )}
                </div>
              )}

              <div id="ai-builder-printable" className="ai-output-body">
                <RichNotesRenderer
                  content={builderOutput}
                  paperMode={paperMode}
                  isStreaming={isBuilding}
                />
              </div>

              {!isBuilding && builderOutput && (
                <div className="ai-refine-bar no-print">
                  <div className="ai-refine-quick">
                    <button type="button" onClick={() => { setNoteStyle('diagram-heavy'); handleBuildCustomNotes('Rebuild these notes to be MUCH MORE diagram and flowchart heavy with at least 4 Mermaid/SVG diagrams.'); }}>
                      + More Diagrams & Flowcharts
                    </button>
                    <button type="button" onClick={() => { setNoteStyle('text-heavy'); handleBuildCustomNotes('Expand these notes into text-heavy exhaustive textbook prose with complete derivations.'); }}>
                      + Make Text-Heavy
                    </button>
                    <button type="button" onClick={() => handleBuildCustomNotes('Add 2 solved university exam numerical problems with step-by-step KaTeX math.')}>
                      + Add Solved Numericals
                    </button>
                  </div>
                  <div className="ai-refine-input-row">
                    <input
                      type="text"
                      value={refinePrompt}
                      onChange={(e) => setRefinePrompt(e.target.value)}
                      onKeyDown={(e) => {
                        if (e.key === 'Enter' && refinePrompt.trim()) {
                          handleBuildCustomNotes(refinePrompt);
                        }
                      }}
                      placeholder="Ask AI to refine these notes (e.g., 'Add a sequence diagram for Step 2' or 'Simplify language')..."
                    />
                    <button
                      type="button"
                      className="ai-primary-btn"
                      disabled={!refinePrompt.trim()}
                      onClick={() => handleBuildCustomNotes(refinePrompt)}
                    >
                      <RefreshCw size={14} /> Refine
                    </button>
                  </div>
                </div>
              )}
            </div>
          )}
        </div>
      )}

      {/* ===================================================================
          TAB B: INTERACTIVE AI TUTOR CHAT (Q&A + ON-DEMAND NOTES)
         =================================================================== */}
      {studioTab === 'chat' && (
        <div className="glass-panel ai-chat-shell">
          <div className="ai-chat-topbar">
            <div style={{ display: 'flex', alignItems: 'center', gap: '8px', flexWrap: 'wrap', flex: 1 }}>
              <span className="ai-mini-label" style={{ margin: 0 }}>Subject Context:</span>
              <select
                className="ai-select-control"
                value={chatSubject}
                onChange={(e) => setChatSubject(e.target.value)}
              >
                {subjectOptions.map((s) => (
                  <option key={s} value={s}>{s}</option>
                ))}
              </select>
            </div>
            <button
              type="button"
              className="btn-outline ai-icon-btn"
              onClick={() => {
                setChatMessages((prev) => prev.slice(0, 1));
              }}
              title="Clear Chat History"
            >
              <Trash2 size={14} /> Clear
            </button>
          </div>

          <div className="ai-chat-feed">
            {chatMessages.map((msg) => (
              <div key={msg.id} className={`ai-chat-msg ${msg.role}`}>
                <div className="ai-chat-msg-header">
                  <span className="ai-chat-role">
                    {msg.role === 'assistant' ? "🤖 Bhavya's AI Assistant" : `🎓 ${currentUser?.username || 'Student'}`}
                  </span>
                  {msg.model && msg.role === 'assistant' && (
                    <span className="ai-chat-model">{msg.model}</span>
                  )}
                </div>

                <div className="ai-chat-msg-body">
                  {msg.role === 'assistant' ? (
                    msg.content ? (
                      <RichNotesRenderer
                        content={msg.content}
                        paperMode={false}
                        isStreaming={isChatting && msg.id === chatMessages[chatMessages.length - 1]?.id}
                      />
                    ) : (
                      <div className="ai-typing-indicator">Thinking & drawing diagrams...</div>
                    )
                  ) : (
                    <div>
                      {msg.previewUrl && (
                        <img
                          src={msg.previewUrl}
                          alt="Uploaded question"
                          style={{ maxWidth: '240px', maxHeight: '180px', borderRadius: '10px', marginBottom: '8px', display: 'block', border: '1px solid rgba(56,189,248,0.4)' }}
                        />
                      )}
                      <div style={{ whiteSpace: 'pre-wrap' }}>{msg.content}</div>
                    </div>
                  )}
                </div>

                {msg.role === 'assistant' && msg.content && msg.id !== 'welcome-bhavya-ai' && (
                  <div className="ai-chat-msg-actions">
                    <button
                      type="button"
                      onClick={() => {
                        navigator.clipboard?.writeText(msg.content);
                        setCopiedMsgId(msg.id);
                        setTimeout(() => setCopiedMsgId(null), 1600);
                      }}
                    >
                      {copiedMsgId === msg.id ? <Check size={13} /> : <Copy size={13} />} Copy
                    </button>
                    <button
                      type="button"
                      onClick={() =>
                        handleSaveCurrentNote(msg.content, msg.content.slice(0, 60), chatSubject, 'balanced', msg.model)
                      }
                    >
                      <BookmarkPlus size={13} /> Save as Note
                    </button>
                    <button
                      type="button"
                      onClick={() => handleExportMarkdown(msg.content, chatSubject)}
                    >
                      <Download size={13} /> .MD
                    </button>
                  </div>
                )}
              </div>
            ))}
            <div ref={chatEndRef} />
          </div>

          <div className="ai-vision-upload-bar" style={{ padding: '0 4px' }}>
            <label className="ai-vision-btn">
              <ImagePlus size={14} /> Upload Question Pic
              <input
                type="file"
                accept="image/*"
                style={{ display: 'none' }}
                onChange={(e) => {
                  const file = e.target.files?.[0];
                  if (file) handleAttachImage(file, 'chat');
                  e.target.value = '';
                }}
              />
            </label>
            {chatImage && (
              <span className="ai-vision-preview-chip">
                <img src={chatImage.previewUrl} alt="Attached question" />
                <span>{chatImage.name}</span>
                <button
                  type="button"
                  className="ai-vision-remove-btn"
                  onClick={() => setChatImage(null)}
                >
                  Remove
                </button>
              </span>
            )}
          </div>

          <div className="ai-chat-composer">
            <textarea
              rows={2}
              value={chatInput}
              onChange={(e) => setChatInput(e.target.value)}
              onPaste={(e) => {
                const items = e.clipboardData?.items || [];
                for (const item of items) {
                  if (item.type?.startsWith('image/')) {
                    const file = item.getAsFile();
                    if (file) handleAttachImage(file, 'chat');
                    break;
                  }
                }
              }}
              onKeyDown={(e) => {
                if (e.key === 'Enter' && !e.shiftKey) {
                  e.preventDefault();
                  handleSendChat();
                }
              }}
              placeholder="Ask any question, paste/upload a circuit photo, or ask for 'text-heavy notes' / 'diagram-heavy flowcharts'..."
            />
            {isChatting ? (
              <button type="button" className="ai-stop-btn" onClick={handleStopGeneration}>
                <Square size={15} /> Stop
              </button>
            ) : (
              <button
                type="button"
                className="ai-primary-btn"
                disabled={!chatInput.trim() && !chatImage}
                onClick={() => handleSendChat()}
              >
                <Send size={16} /> Send
              </button>
            )}
          </div>
        </div>
      )}

      {/* ===================================================================
          TAB C: SAVED CUSTOM NOTES LIBRARY
         =================================================================== */}
      {studioTab === 'saved' && (
        <div className="glass-panel" style={{ padding: '20px' }}>
          <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', gap: '12px', flexWrap: 'wrap', marginBottom: '16px' }}>
            <h2 style={{ margin: 0, fontSize: '1.1rem', color: 'var(--text-main)' }}>
              Saved Custom AI Notes & Diagrams
            </h2>
            <div style={{ display: 'flex', gap: '8px', flexWrap: 'wrap', alignItems: 'center' }}>
              <select
                className="ai-select-control"
                value={savedSubjectFilter}
                onChange={(e) => setSavedSubjectFilter(e.target.value)}
                aria-label="Filter saved notes by subject"
              >
                <option value="ALL">All Subjects</option>
                {savedSubjects.map((sub) => (
                  <option key={sub} value={sub}>{sub}</option>
                ))}
              </select>
              <input
                type="text"
                className="ai-search-input"
                value={savedSearch}
                onChange={(e) => setSavedSearch(e.target.value)}
                placeholder="Search saved notes..."
              />
            </div>
          </div>

          {filteredSavedNotes.length === 0 ? (
            <div style={{ textAlign: 'center', padding: '40px 16px', color: 'var(--text-muted)' }}>
              <p style={{ marginBottom: '12px' }}>No saved custom notes yet.</p>
              <button type="button" className="ai-primary-btn" onClick={() => setStudioTab('builder')}>
                <Wand2 size={15} /> Build Your First Custom Note
              </button>
            </div>
          ) : (
            <div className="ai-saved-grid">
              {filteredSavedNotes.map((note) => {
                const styleMeta = NOTE_STYLES.find((s) => s.id === note.noteStyle) || NOTE_STYLES[2];
                return (
                  <div key={note.id} className="ai-saved-card">
                    <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', gap: '8px' }}>
                      <span className="ai-style-badge" style={{ color: styleMeta.accent }}>
                        {styleMeta.shortName}
                      </span>
                      <span style={{ fontSize: '0.72rem', color: 'var(--text-dim)' }}>
                        {new Date(note.updatedAt || note.createdAt).toLocaleDateString()}
                      </span>
                    </div>
                    <h3 style={{ margin: '8px 0 4px', fontSize: '0.98rem', color: 'var(--text-main)' }}>{note.title}</h3>
                    <div style={{ fontSize: '0.76rem', color: 'var(--neon-cyan)', marginBottom: '10px' }}>{note.subject}</div>
                    <p style={{ fontSize: '0.8rem', color: 'var(--text-muted)', margin: '0 0 12px', lineHeight: 1.4 }}>
                      {note.content.replace(/[#*`>$]/g, '').slice(0, 140)}...
                    </p>
                    <div style={{ display: 'flex', gap: '8px', flexWrap: 'wrap' }}>
                      <button
                        type="button"
                        className="ai-pill-btn active"
                        onClick={() => {
                          setBuilderSubject(note.subject);
                          setNoteStyle(note.noteStyle || 'balanced');
                          if (Number.isFinite(Number(note.visualPercent))) {
                            setVisualRatio(Number(note.visualPercent));
                          }
                          if (Number.isFinite(Number(note.depthScore))) {
                            setDepthScore(Number(note.depthScore));
                          }
                          if (note.domainScope) {
                            setDomainScope(note.domainScope);
                          }
                          if (note.outputLanguage) {
                            setOutputLanguage(note.outputLanguage);
                          }
                          setGroundedSources(Array.isArray(note.groundedSources) ? note.groundedSources : []);
                          setBuilderTopic(note.title);
                          setBuilderOutput(note.content);
                          setBuilderModelUsed(note.model || "Saved Note");
                          setStudioTab('builder');
                        }}
                      >
                        Open & Refine
                      </button>
                      <button
                        type="button"
                        className="ai-pill-btn"
                        onClick={() => handleExportMarkdown(note.content, note.title)}
                      >
                        .MD
                      </button>
                      <button
                        type="button"
                        className="ai-pill-btn"
                        style={{ color: '#f87171', borderColor: 'rgba(248,113,113,0.35)' }}
                        onClick={async () => setSavedNotes(await deleteSavedCustomNote(note.id))}
                      >
                        Delete
                      </button>
                    </div>
                  </div>
                );
              })}
            </div>
          )}
        </div>
      )}

      {/* Interactive 16:9 Revision Slide Deck Modal */}
      {slidesModalOpen && slidesDeck.length > 0 && (
        <div className="ai-diagram-modal-backdrop" onClick={() => setSlidesModalOpen(false)}>
          <div className={`glass-panel ai-slides-modal ${paperMode ? 'paper-surface' : ''}`} onClick={(e) => e.stopPropagation()}>
            <div className="ai-slides-header">
              <div style={{ display: 'flex', alignItems: 'center', gap: '8px' }}>
                <Presentation size={18} color="#00f0ff" />
                <strong style={{ color: paperMode ? '#0f172a' : 'var(--text-main)' }}>
                  16:9 Revision Slides
                </strong>
                <span className="badge-neon" style={{ fontSize: '0.7rem' }}>
                  Slide {slideIndex + 1} / {slidesDeck.length}
                </span>
              </div>
              <button
                type="button"
                className="btn-outline"
                onClick={() => setSlidesModalOpen(false)}
                style={{ padding: '4px 8px' }}
                title="Close Slides (Esc)"
              >
                <X size={16} />
              </button>
            </div>

            <div className="ai-slide-stage">
              <h2 className="ai-slide-title">
                {slidesDeck[slideIndex]?.title}
              </h2>
              <div className="ai-slide-body">
                <RichNotesRenderer
                  content={slidesDeck[slideIndex]?.content || ''}
                  paperMode={paperMode}
                  isStreaming={false}
                />
              </div>
            </div>

            <div className="ai-slides-footer">
              <button
                type="button"
                className="btn-outline ai-icon-btn"
                disabled={slideIndex <= 0}
                onClick={() => setSlideIndex((i) => Math.max(0, i - 1))}
              >
                <ChevronLeft size={16} />
                <span>Previous</span>
              </button>
              <div className="ai-slide-dots">
                {slidesDeck.map((_, idx) => (
                  <button
                    key={idx}
                    type="button"
                    className={`ai-slide-dot ${idx === slideIndex ? 'active' : ''}`}
                    onClick={() => setSlideIndex(idx)}
                    title={`Slide ${idx + 1}`}
                  />
                ))}
              </div>
              <button
                type="button"
                className="ai-primary-btn"
                disabled={slideIndex >= slidesDeck.length - 1}
                onClick={() => setSlideIndex((i) => Math.min(slidesDeck.length - 1, i + 1))}
              >
                <span>Next</span>
                <ChevronRight size={16} />
              </button>
            </div>
          </div>
        </div>
      )}

      {/* Optional Custom API Keys Modal */}
      {settingsOpen && (
        <div className="ai-diagram-modal-backdrop" onClick={() => { setProviderKeys(getStoredProviderKeys()); setSettingsOpen(false); }}>
          <div className="glass-panel ai-settings-modal" onClick={(e) => e.stopPropagation()}>
            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '10px' }}>
              <h3 style={{ margin: 0, color: 'var(--text-main)' }}>Bhavya's AI Assistant — Key Settings</h3>
              <button type="button" className="btn-outline" onClick={() => { setProviderKeys(getStoredProviderKeys()); setSettingsOpen(false); }} style={{ padding: '4px 8px' }}>
                <X size={16} />
              </button>
            </div>
            <p style={{ fontSize: '0.8rem', color: 'var(--text-muted)', marginTop: 0 }}>
              By default, All College Notes connects directly to Bhavya's AI Assistant cloud gateway. Optionally add your own keys below for dedicated quota:
            </p>
            <div className="ai-settings-fields">
              <label>
                <span>Google Gemini API Key (optional)</span>
                <input
                  type="password"
                  value={providerKeys.gemini}
                  onChange={(e) => setProviderKeys((p) => ({ ...p, gemini: e.target.value }))}
                  placeholder="AIza..."
                />
              </label>
              <label>
                <span>Groq API Key (optional)</span>
                <input
                  type="password"
                  value={providerKeys.groq}
                  onChange={(e) => setProviderKeys((p) => ({ ...p, groq: e.target.value }))}
                  placeholder="gsk_..."
                />
              </label>
              <label>
                <span>OpenRouter API Key (optional)</span>
                <input
                  type="password"
                  value={providerKeys.openrouter}
                  onChange={(e) => setProviderKeys((p) => ({ ...p, openrouter: e.target.value }))}
                  placeholder="sk-or-..."
                />
              </label>
            </div>
            <div style={{ display: 'flex', justifyContent: 'flex-end', gap: '10px', marginTop: '16px' }}>
              <button
                type="button"
                className="ai-primary-btn"
                onClick={() => {
                  saveStoredProviderKeys(providerKeys);
                  setKeysSavedToast(true);
                  setTimeout(() => {
                    setKeysSavedToast(false);
                    setSettingsOpen(false);
                  }, 900);
                }}
              >
                {keysSavedToast ? 'Saved!' : 'Save Keys'}
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
