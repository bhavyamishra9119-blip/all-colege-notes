import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import { createRequire } from 'node:module';

const require = createRequire(import.meta.url);
const parser = require('@babel/parser');
const traverse = require('@babel/traverse').default;

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const clientRoot = path.resolve(__dirname, '..');
const srcRoot = path.join(clientRoot, 'src');

const BROWSER_AND_JS_GLOBALS = new Set([
  // Standard ES / JS globals
  'Array', 'Boolean', 'Date', 'Error', 'EvalError', 'Function', 'Infinity',
  'JSON', 'Map', 'Math', 'NaN', 'Number', 'Object', 'Promise', 'Proxy',
  'RangeError', 'ReferenceError', 'Reflect', 'RegExp', 'Set', 'String',
  'Symbol', 'SyntaxError', 'TypeError', 'URIError', 'WeakMap', 'WeakSet',
  'BigInt', 'Int8Array', 'Uint8Array', 'Uint16Array', 'Uint32Array',
  'Float32Array', 'Float64Array', 'ArrayBuffer', 'DataView',
  'decodeURI', 'decodeURIComponent', 'encodeURI', 'encodeURIComponent',
  'eval', 'globalThis', 'isFinite', 'isNaN', 'parseFloat', 'parseInt',
  'undefined', 'arguments',
  // Browser / Web APIs
  'window', 'self', 'document', 'navigator', 'location', 'history', 'screen',
  'console', 'alert', 'confirm', 'prompt', 'performance', 'crypto',
  'fetch', 'Request', 'Response', 'Headers', 'AbortController', 'AbortSignal',
  'URL', 'URLSearchParams', 'Blob', 'File', 'FileReader', 'FormData',
  'TextDecoder', 'TextEncoder', 'atob', 'btoa', 'structuredClone',
  'localStorage', 'sessionStorage', 'indexedDB', 'caches', 'serviceWorker',
  'setTimeout', 'clearTimeout', 'setInterval', 'clearInterval',
  'requestAnimationFrame', 'cancelAnimationFrame', 'queueMicrotask',
  'IntersectionObserver', 'ResizeObserver', 'MutationObserver',
  'DOMParser', 'XMLSerializer', 'DOMException', 'CustomEvent', 'Event',
  'MessageChannel', 'BroadcastChannel', 'DOMPoint',
  'HTMLElement', 'Element', 'Node', 'Image', 'Audio', 'CanvasRenderingContext2D',
  'WebGLRenderingContext', 'getComputedStyle', 'matchMedia', 'scrollTo',
  // Vite / Node / Build globals
  'process', 'Buffer', '__dirname', '__filename', 'import'
]);

function walkJs(dir) {
  const out = [];
  for (const entry of fs.readdirSync(dir, { withFileTypes: true })) {
    const full = path.join(dir, entry.name);
    if (entry.isDirectory()) out.push(...walkJs(full));
    else if (/\.(js|jsx)$/i.test(entry.name)) out.push(full);
  }
  return out;
}

const files = walkJs(srcRoot);
const errors = [];

for (const file of files) {
  const code = fs.readFileSync(file, 'utf8');
  const rel = path.relative(clientRoot, file);
  let ast;
  try {
    ast = parser.parse(code, {
      sourceType: 'module',
      plugins: ['jsx']
    });
  } catch (err) {
    errors.push(`${rel}: Parse error: ${err.message}`);
    continue;
  }

  traverse(ast, {
    ReferencedIdentifier(p) {
      const name = p.node.name;
      if (BROWSER_AND_JS_GLOBALS.has(name)) return;
      // Ignore typeof x checks
      if (p.parentPath.isUnaryExpression({ operator: 'typeof' })) return;
      // Ignore JSX intrinsic lowercase tags (<div />, <svg />, etc.)
      if (p.parentPath.isJSXOpeningElement() && p.key === 'name' && /^[a-z]/.test(name)) return;
      if (p.parentPath.isJSXClosingElement() && p.key === 'name' && /^[a-z]/.test(name)) return;
      // Ignore JSX attribute names
      if (p.parentPath.isJSXAttribute() && p.key === 'name') return;

      if (!p.scope.hasBinding(name)) {
        const line = p.node.loc?.start?.line ?? '?';
        errors.push(`${rel}:${line} undefined identifier "${name}"`);
      }
    }
  });
}

if (errors.length > 0) {
  console.error(`Undefined-identifier check failed with ${errors.length} issue(s):`);
  for (const e of errors.slice(0, 30)) console.error(`  - ${e}`);
  process.exit(1);
}

console.log(`Scope check passed: 0 undefined identifiers across ${files.length} JS/JSX files.`);
