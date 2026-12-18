#!/usr/bin/env node
// Deterministically build themes/noir-color-theme.json from the palette,
// workbench, TextMate and semantic-token modules.

import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';

import { palette } from './palette.mjs';
import { semanticTokenColors } from './semantic.mjs';
import { tokenColors } from './tokens.mjs';
import { workbenchColors } from './workbench.mjs';

const here = path.dirname(fileURLToPath(import.meta.url));
export const rootDir = path.resolve(here, '..');
export const themePath = path.join(rootDir, 'themes', 'noir-color-theme.json');

function sortedByKey(object) {
  return Object.fromEntries(
    Object.entries(object).sort(([a], [b]) => (a < b ? -1 : a > b ? 1 : 0)),
  );
}

export function buildTheme() {
  return {
    $schema: 'vscode://schemas/color-theme',
    name: 'Noir',
    type: 'dark',
    semanticHighlighting: true,
    colors: sortedByKey(workbenchColors),
    tokenColors,
    semanticTokenColors: sortedByKey(semanticTokenColors),
  };
}

export function renderTheme() {
  return `${JSON.stringify(buildTheme(), null, 2)}\n`;
}

export const paletteHexes = Object.freeze(Object.values(palette));

function main() {
  const check = process.argv.includes('--check');
  const output = renderTheme();

  if (check) {
    if (!fs.existsSync(themePath)) {
      console.error(`Theme is missing: ${path.relative(rootDir, themePath)}`);
      process.exitCode = 1;
      return;
    }
    const current = fs.readFileSync(themePath, 'utf8');
    if (current !== output) {
      console.error(
        `Theme is out of date: ${path.relative(rootDir, themePath)} (run "npm run build")`,
      );
      process.exitCode = 1;
      return;
    }
    console.log('Theme is up to date.');
    return;
  }

  fs.mkdirSync(path.dirname(themePath), { recursive: true });
  fs.writeFileSync(themePath, output);
  console.log(`Wrote ${path.relative(rootDir, themePath)}.`);
}

if (process.argv[1] && path.resolve(process.argv[1]) === fileURLToPath(import.meta.url)) {
  main();
}
