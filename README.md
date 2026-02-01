# Klingon JavaScript (KJS)

A toy transpiler that lets you write JavaScript using Klingon-ish keywords.

## What this is

- A **lexical transpiler**: it scans the source and replaces *identifier tokens* that match a keyword dictionary.
- It **does not** rewrite inside strings or comments.
- It’s intentionally minimal so it’s easy to extend.

## Keywords

See `packages/klingon-js/src/keywords.ts`.

Example:

- `Suq` → `const`
- `lIj` → `let`
- `ghItlh` → `function`
- `chov` → `if`
- `qaQ` → `return`

## Build & run the demo app

```bash
cd klingon-js
npm install
npm run -w klingon-js build
npm run -w hello-klingon-js build
npm run -w hello-klingon-js start
# http://localhost:3000
```
