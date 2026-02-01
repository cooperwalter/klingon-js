// A pragmatic Klingon→JavaScript mapping.
//
// Design goal: keep it readable for Klingon-ish code, but deterministic.
// - Only keywords are translated (identifiers stay identifiers).
// - Transpiler is *lexical* (it won't rewrite inside strings/comments).
// - Keywords are matched as identifiers (word boundaries).
//
// Notes: Klingon is a real language with case sensitivity; for simplicity we
// treat keywords as case-sensitive.

export const KLINGON_KEYWORDS: Record<string, string> = {
  // declarations
  'let': 'let', // allow plain JS too
  'Suq': 'const', // "acquire" → const
  'lIj': 'let', // "mine" → let (mutable)
  'ghItlh': 'function', // "write" → function
  'patlh': 'class', // "rank" → class
  'this': 'this',
  'new': 'new',

  // control flow
  'chov': 'if', // "light" → if
  "ghobe'": 'else', // else
  'qaS': 'while', // "happen" → while
  'reH': 'for', // "always" → for
  'qaQ': 'return', // "good" → return
  "tagha'": 'break',
  'yIqIm': 'continue',
  'Qagh': 'throw',
  'SuH': 'try',
  'Huv': 'catch',
  'rIn': 'finally',
  'nIvbogh': 'switch',
  'Doch': 'case',
  'toH': 'default',

  // booleans / null
  "HIja'": 'true',
  'ghobe': 'false',
  'pagh': 'null',
  'yIqaw': 'undefined',

  // misc
  'import': 'import',
  'from': 'from',
  'export': 'export',
  'await': 'await',
  'async': 'async',
};
