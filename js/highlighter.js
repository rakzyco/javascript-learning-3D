/**
 * Lightweight Vanilla JavaScript Syntax Highlighter
 * Produces safe HTML spans for the editable code overlay.
 */

const KEYWORDS = new Set([
  'const', 'let', 'var', 'function', 'return', 'if', 'else', 'for', 'while',
  'do', 'switch', 'case', 'break', 'continue', 'true', 'false', 'null',
  'undefined', 'typeof', 'new', 'class', 'extends', 'try', 'catch', 'async', 'await'
]);

const BUILTINS = new Set([
  'console', 'Math', 'Number', 'String', 'Boolean', 'Array', 'Object', 'sceneAPI'
]);

function escapeHtml(str) {
  return str
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;');
}

export function highlightJavaScript(code) {
  const src = typeof code === 'string' ? code : String(code ?? '');
  const tokenRegex =
    /(\/\/[^\n]*|\/\*[\s\S]*?\*\/|"(?:\\.|[^"\\])*"|'(?:\\.|[^'\\])*'|`(?:\\.|[^`\\])*`|\b\d+(?:\.\d+)?\b|\b[A-Za-z_$][\w$]*\b)/g;

  let result = '';
  let lastIndex = 0;
  let match;

  while ((match = tokenRegex.exec(src)) !== null) {
    if (match.index > lastIndex) {
      result += escapeHtml(src.slice(lastIndex, match.index));
    }

    const token = match[0];
    const safeToken = escapeHtml(token);

    if (token.startsWith('//') || token.startsWith('/*')) {
      result += `<span class="tok-comment">${safeToken}</span>`;
    } else if (token.startsWith('"') || token.startsWith("'") || token.startsWith('`')) {
      result += `<span class="tok-string">${safeToken}</span>`;
    } else if (/^\d/.test(token)) {
      result += `<span class="tok-num">${safeToken}</span>`;
    } else if (KEYWORDS.has(token)) {
      result += `<span class="tok-keyword">${safeToken}</span>`;
    } else if (BUILTINS.has(token)) {
      result += `<span class="tok-fn">${safeToken}</span>`;
    } else {
      result += safeToken;
    }

    lastIndex = tokenRegex.lastIndex;
  }

  if (lastIndex < src.length) {
    result += escapeHtml(src.slice(lastIndex));
  }

  // Trailing newline keeps textarea and highlighted <pre> scroll heights synchronized
  return result + '\n';
}
