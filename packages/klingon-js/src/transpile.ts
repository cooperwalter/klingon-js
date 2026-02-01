import { KLINGON_KEYWORDS } from './keywords.js';

export type TranspileResult = {
  code: string;
  map?: null; // placeholder for future sourcemaps
};

function isIdentStart(ch: string): boolean {
  return /[A-Za-z_$]/.test(ch) || ch.charCodeAt(0) > 0x7f;
}
function isIdentPart(ch: string): boolean {
  return /[A-Za-z0-9_$]/.test(ch) || ch.charCodeAt(0) > 0x7f;
}

// A small, robust lexer that preserves strings/comments, and only replaces
// identifiers that match our keyword table.
//
// Intentionally *not* a full parser: the goal is deterministic keyword
// replacement without touching strings/comments.
export function transpileKlingonJs(input: string): TranspileResult {
  let i = 0;
  const out: string[] = [];

  while (i < input.length) {
    const ch = input[i]!;

    // Strings: ', ", ` (template expressions are treated as raw text)
    if (ch === '"' || ch === "'" || ch === '`') {
      const quote = ch;
      out.push(ch);
      i++;
      while (i < input.length) {
        const c = input[i]!;
        out.push(c);
        i++;
        if (c === '\\' && i < input.length) {
          // escape next
          out.push(input[i]!);
          i++;
          continue;
        }
        if (c === quote) break;
      }
      continue;
    }

    // Line comment
    if (ch === '/' && input[i + 1] === '/') {
      out.push('//');
      i += 2;
      while (i < input.length) {
        const c = input[i]!;
        out.push(c);
        i++;
        if (c === '\n') break;
      }
      continue;
    }

    // Block comment
    if (ch === '/' && input[i + 1] === '*') {
      out.push('/*');
      i += 2;
      while (i < input.length) {
        const c = input[i]!;
        out.push(c);
        i++;
        if (c === '*' && input[i] === '/') {
          out.push('/');
          i++;
          break;
        }
      }
      continue;
    }

    // Identifier / keyword
    if (isIdentStart(ch)) {
      let j = i + 1;
      while (j < input.length && isIdentPart(input[j]!)) j++;
      const word = input.slice(i, j);

      out.push(KLINGON_KEYWORDS[word] ?? word);
      i = j;
      continue;
    }

    // Default passthrough
    out.push(ch);
    i++;
  }

  return { code: out.join(''), map: null };
}
