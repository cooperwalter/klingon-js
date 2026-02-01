#!/usr/bin/env node
import { readFileSync, mkdirSync, writeFileSync } from 'node:fs';
import { dirname, resolve } from 'node:path';
import { transpileKlingonJs } from './transpile.js';

function usage(): never {
  console.error(`kjs - Klingon JavaScript transpiler

Usage:
  kjs <input.kjs> [-o <output.js>]

Examples:
  kjs apps/hello-kjs/src/server.kjs -o apps/hello-kjs/dist/server.js
`);
  process.exit(1);
}

const args = process.argv.slice(2);
if (args.length === 0) usage();

const inputPath = args[0];
let outPath: string | undefined;
for (let i = 1; i < args.length; i++) {
  if (args[i] === '-o') {
    outPath = args[i + 1];
    i++;
  }
}

if (!outPath) {
  outPath = inputPath.replace(/\.(kjs|klingon\.js)$/i, '.js');
  if (outPath === inputPath) outPath = inputPath + '.js';
}

const inAbs = resolve(inputPath);
const outAbs = resolve(outPath);

const src = readFileSync(inAbs, 'utf8');
const res = transpileKlingonJs(src);
mkdirSync(dirname(outAbs), { recursive: true });
writeFileSync(outAbs, res.code, 'utf8');
console.log(outAbs);
