// Lazy Markdown (.md) content loader for all 14 subjects.
// Vite bundles each subject's .md files into its own small async chunk instead of one giant upfront bundle.
// In Node CLI scripts (build_bca_pdfs.mjs, generate-search-index.mjs): falls back to fs synchronously.

let lazyMdLoaders = null;
try {
  lazyMdLoaders = import.meta.glob('./**/*.md', { query: '?raw', import: 'default' });
} catch {
  lazyMdLoaders = null;
}

const mdMemoryCache = Object.create(null);

export async function preloadSubjectMarkdown(subjectSlug) {
  if (!lazyMdLoaders || !subjectSlug) return {};
  const prefix = `./${subjectSlug}/`.toLowerCase();
  const matchingKeys = Object.keys(lazyMdLoaders).filter((k) => k.toLowerCase().startsWith(prefix));
  const out = {};

  await Promise.all(
    matchingKeys.map(async (relKey) => {
      if (mdMemoryCache[relKey] === undefined) {
        const mod = await lazyMdLoaders[relKey]();
        mdMemoryCache[relKey] = typeof mod === 'string' ? mod : (mod?.default || '');
      }
      const lowerKey = relKey.toLowerCase();
      mdMemoryCache[lowerKey] = mdMemoryCache[relKey];
      const sectionId = relKey.slice(prefix.length).replace(/\.md$/i, '');
      out[sectionId] = mdMemoryCache[relKey];
    })
  );

  return out;
}

export function getSectionMarkdown(subjectSlug, sectionId) {
  const relKey = `./${subjectSlug}/${sectionId}.md`;
  if (mdMemoryCache[relKey] !== undefined) {
    return mdMemoryCache[relKey];
  }
  const lowerKey = relKey.toLowerCase();
  if (mdMemoryCache[lowerKey] !== undefined) {
    return mdMemoryCache[lowerKey];
  }
  if (typeof globalThis.__READ_MD_SYNC__ === 'function') {
    return globalThis.__READ_MD_SYNC__(subjectSlug, sectionId);
  }
  if (typeof globalThis.process !== 'undefined' && typeof globalThis.process.getBuiltinModule === 'function') {
    const fs = globalThis.process.getBuiltinModule('fs');
    const url = globalThis.process.getBuiltinModule('url');
    const path = globalThis.process.getBuiltinModule('path');
    const dir = path.dirname(url.fileURLToPath(import.meta.url));
    return fs.readFileSync(path.join(dir, subjectSlug, `${sectionId}.md`), 'utf8');
  }
  return '';
}
