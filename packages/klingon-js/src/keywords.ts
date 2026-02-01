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
  // Pragmatic, *canon-ish* word choices with minimal semantic lying.
  // We only map what we actively use in the demo + a few safe basics.
  //
  // Important Klingon-linguistics note:
  // Many JavaScript constructs (if/while/for/switch/try/etc.) are not expressed
  // as standalone words in Klingon; Klingon uses suffixes/clauses/aspect.
  // So we treat these as a *programming dialect*, not a faithful translation.

  // Declarations
  'Suq': 'const', // "acquire" (used as a programming convention)
  'lIj': 'let', // fallback alias used earlier; kept for compatibility
  'ghItlh': 'function', // "write" (TKD has ghItlh "write")

  // Control flow
  // Klingon conditional is typically expressed with the suffix -chugh.
  // We use the bare token as a dialect keyword.
  'chugh': 'if',

  // Booleans / null
  "HIja'": 'true', // yes
  "ghobe'": 'false', // no
  'pagh': 'null', // none/nothing

  // Allow regular JS keywords to pass through unchanged
  'let': 'let',
  'const': 'const',
  'var': 'var',
  'function': 'function',
  'return': 'return',
  'if': 'if',
  'else': 'else',
  'true': 'true',
  'false': 'false',
  'null': 'null',
  'this': 'this',
  'new': 'new',
  'import': 'import',
  'from': 'from',
  'export': 'export',
  'await': 'await',
  'async': 'async'
};
