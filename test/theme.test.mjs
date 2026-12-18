import assert from 'node:assert/strict';
import fs from 'node:fs';
import path from 'node:path';
import test from 'node:test';
import { fileURLToPath } from 'node:url';

import {
  alpha,
  allSourceHexes,
  mix,
  palette,
  sourcePalette,
  terminal,
} from '../src/palette.mjs';
import {
  buildTheme,
  paletteHexes,
  renderTheme,
  rootDir,
  themePath,
} from '../src/build.mjs';
import { semanticTokenColors } from '../src/semantic.mjs';
import { tokenColors } from '../src/tokens.mjs';
import { workbenchColors } from '../src/workbench.mjs';

const here = path.dirname(fileURLToPath(import.meta.url));
const packageJson = JSON.parse(fs.readFileSync(path.join(rootDir, 'package.json'), 'utf8'));
const themeColorIds = new Set(
  JSON.parse(fs.readFileSync(path.join(here, 'fixtures', 'theme-color-ids.json'), 'utf8')),
);

test('source palette keeps noir.lua aliases and exact hex values', () => {
  assert.equal(sourcePalette.black, '#000000');
  assert.equal(sourcePalette.darker_black, '#000000');
  assert.equal(sourcePalette.baby_pink, '#fc199a');
  assert.equal(sourcePalette.pink, '#fe4450');
  assert.equal(sourcePalette.red, '#fe4450');
  assert.equal(sourcePalette.blue, '#61e2ff');
  assert.equal(sourcePalette.green, '#72f1b8');
  assert.equal(sourcePalette.purple, '#af6df9');
  assert.equal(sourcePalette.orange, '#ff8b39');
  assert.equal(palette.babyPink, '#fc199a');
  assert.equal(palette.pink, undefined);
});

test('all 46 distinct source colours are present', () => {
  assert.deepEqual(allSourceHexes, [
    '#000000', '#09090d', '#091619', '#095a36', '#0a683e', '#0b1812', '#0e2126', '#0f0f0f',
    '#110a18', '#11241b', '#12b76d', '#190607', '#190d05', '#191400', '#191919', '#1c3c2e',
    '#260a0c', '#282828', '#2b1b3e', '#2c293e', '#322f47', '#333049', '#373737', '#383550',
    '#3e3b59', '#3f1114', '#3f3300', '#40dbfc', '#420004', '#4a476b', '#510005', '#545076',
    '#56537d', '#5a567f', '#605c88', '#61e2ff', '#72f1b8', '#736f9d', '#7975a1', '#af6df9',
    '#b77bf9', '#fc199a', '#fe4450', '#ff8b39', '#ffcc00', '#ffffff',
  ]);
  assert.equal(allSourceHexes.length, 46);
  for (const hex of paletteHexes) assert.ok(allSourceHexes.includes(hex), hex);
});

test('terminal ANSI 0-15 mapping is preserved verbatim', () => {
  assert.deepEqual(terminal, [
    '#322f47', '#61e2ff', '#b77bf9', '#fc199a',
    '#ffcc00', '#fc199a', '#ff8b39', '#61e2ff',
    '#4a476b', '#61e2ff', '#b77bf9', '#fc199a',
    '#ffcc00', '#fc199a', '#ff8b39', '#ffffff',
  ]);
  const names = [
    'Black', 'Red', 'Green', 'Yellow', 'Blue', 'Magenta', 'Cyan', 'White',
    'BrightBlack', 'BrightRed', 'BrightGreen', 'BrightYellow',
    'BrightBlue', 'BrightMagenta', 'BrightCyan', 'BrightWhite',
  ];
  names.forEach((name, i) => {
    assert.equal(workbenchColors[`terminal.ansi${name}`], terminal[i]);
  });
  assert.equal(workbenchColors['terminal.background'], palette.black);
  assert.equal(workbenchColors['terminal.foreground'], palette.blue);
});

test('alpha and mix helpers are deterministic and validate input', () => {
  assert.equal(alpha('#61e2ff', 0.5), '#61e2ff80');
  assert.equal(alpha('#000000', 0), '#00000000');
  assert.equal(alpha('#ffffff', 1), '#ffffffff');
  assert.equal(alpha('#FFFFFF', 2), '#ffffffff');
  assert.equal(alpha('#61E2FF', -1), '#61e2ff00');
  assert.equal(mix('#000000', '#ffffff', 0), '#000000');
  assert.equal(mix('#000000', '#ffffff', 1), '#ffffff');
  assert.equal(mix('#000000', '#ffffff', 0.5), '#808080');
  assert.throws(() => alpha('nope', 0.5), TypeError);
  assert.throws(() => alpha('#000000', Number.NaN), TypeError);
  assert.throws(() => mix('#000000', 'nope', 0.5), TypeError);
  assert.throws(() => mix('#000000', '#ffffff', 1.5), TypeError);
});

test('workbench colours only use valid VS Code colour IDs', () => {
  const keys = Object.keys(workbenchColors);
  assert.ok(keys.length > 900);
  for (const key of keys) {
    assert.ok(themeColorIds.has(key), `Unknown theme colour ID: ${key}`);
  }
  const derivedHover = {
    '#8bf4c5': mix(palette.green, palette.white, 0.18),
    '#fe6670': mix(palette.red, palette.white, 0.18),
    '#ffd52e': mix(palette.yellow, palette.white, 0.18),
  };
  for (const [key, value] of Object.entries(workbenchColors)) {
    assert.match(value, /^#[0-9a-f]{6}([0-9a-f]{2})?$/i, `${key} => ${value}`);
    if (value.length === 9) {
      const rgb = value.slice(0, 7);
      assert.ok(allSourceHexes.includes(rgb), `${key} translucent base not in palette: ${rgb}`);
    } else if (!allSourceHexes.includes(value.toLowerCase())) {
      assert.equal(derivedHover[value], value, `${key} not in source palette or known mix: ${value}`);
    }
  }
});

test('semantic tokens only use valid colours and standard selectors', () => {
  const allowedStandard = new Set([
    'namespace', 'class', 'enum', 'interface', 'struct', 'typeParameter', 'type',
    'parameter', 'variable', 'property', 'enumMember', 'event', 'decorator', 'label',
    'function', 'method', 'macro', 'comment', 'string', 'keyword', 'number', 'regexp',
    'operator',
  ]);
  const allowedModifiers = new Set([
    'static', 'defaultLibrary', 'readonly', 'callable',
  ]);
  for (const [selector, value] of Object.entries(semanticTokenColors)) {
    assert.match(value, /^#[0-9a-f]{6}$/i, `${selector} => ${value}`);
    assert.ok(allSourceHexes.includes(value.toLowerCase()), `${selector}: ${value}`);
    const [type, modifier] = selector.split('.');
    assert.ok(allowedStandard.has(type), `Unknown semantic token type: ${selector}`);
    if (modifier !== undefined) assert.ok(allowedModifiers.has(modifier), selector);
  }
  assert.equal(semanticTokenColors['variable.readonly'], palette.green);
  assert.equal(semanticTokenColors['variable.callable'], palette.yellow);
});

test('TextMate token rules are well-formed and restrained', () => {
  const seen = new Map();
  for (const rule of tokenColors) {
    assert.equal(typeof rule.name, 'string');
    assert.ok(rule.name.length > 0);
    assert.ok(rule.scope.length > 0);
    for (const scope of rule.scope) {
      assert.equal(typeof scope, 'string');
      if (seen.has(scope)) {
        assert.fail(`Duplicate scope ${scope} in "${seen.get(scope)}" and "${rule.name}"`);
      }
      seen.set(scope, rule.name);
    }
    const entries = Object.entries(rule.settings);
    assert.ok(entries.length > 0);
    for (const [key, value] of entries) {
      if (key === 'foreground' || key === 'background') {
        assert.match(value, /^#[0-9a-f]{6}([0-9a-f]{2})?$/i, `${rule.name} ${key}`);
        assert.ok(allSourceHexes.includes(value.toLowerCase()), `${rule.name} ${key}: ${value}`);
      } else if (key === 'fontStyle') {
        assert.ok(
          ['underline', 'strikethrough', 'underline strikethrough'].includes(value),
          `${rule.name} fontStyle: ${value}`,
        );
      } else {
        assert.fail(`Unexpected token setting ${key} in ${rule.name}`);
      }
    }
  }
  assert.ok(seen.has('markup.underline.link'));
  assert.equal(tokenColors.find((r) => r.scope.includes('markup.underline.link')).settings.fontStyle, 'underline');
  assert.equal(tokenColors.find((r) => r.scope.includes('markup.strikethrough.markdown')).settings.fontStyle, 'strikethrough');
  const markdownQuote = tokenColors.find((r) => r.scope.includes('markup.quote.markdown'));
  assert.deepEqual(markdownQuote.settings, { foreground: palette.lightGrey, background: palette.black2 });
});

test('built theme is deterministic and matches committed file', () => {
  const theme = buildTheme();
  assert.equal(theme.$schema, 'vscode://schemas/color-theme');
  assert.equal(theme.name, 'Noir');
  assert.equal(theme.type, 'dark');
  assert.equal(theme.semanticHighlighting, true);
  assert.deepEqual(Object.keys(theme.colors), Object.keys(theme.colors).sort());
  assert.deepEqual(Object.keys(theme.semanticTokenColors), Object.keys(theme.semanticTokenColors).sort());
  assert.equal(theme.tokenColors, tokenColors);
  assert.equal(renderTheme(), renderTheme());
  assert.ok(fs.existsSync(themePath));
  assert.equal(fs.readFileSync(themePath, 'utf8'), renderTheme());
  const parsed = JSON.parse(fs.readFileSync(themePath, 'utf8'));
  assert.equal(parsed.name, 'Noir');
  assert.equal(parsed.type, 'dark');
});

test('extension manifest matches the Marketplace requirements', () => {
  assert.equal(packageJson.publisher, 'Mr-Jamilo');
  assert.equal(packageJson.name, 'noir-vscode');
  assert.equal(packageJson.displayName, 'noir.vscode');
  assert.equal(packageJson.version, '1.0.0');
  assert.equal(packageJson.license, 'MIT');
  assert.equal(packageJson.dependencies, undefined);
  assert.deepEqual(Object.keys(packageJson.devDependencies), ['@vscode/vsce']);
  assert.match(packageJson.icon, /\.png$/);
  assert.ok(fs.existsSync(path.join(rootDir, packageJson.icon)));
  const banner = fs.readFileSync(path.join(rootDir, packageJson.icon));
  assert.deepEqual([...banner.subarray(1, 4)], [0x50, 0x4e, 0x47]);
  const themes = packageJson.contributes.themes;
  assert.equal(themes.length, 1);
  assert.equal(themes[0].label, 'Noir');
  assert.equal(themes[0].uiTheme, 'vs-dark');
  assert.equal(themes[0].path, './themes/noir-color-theme.json');
  assert.ok(fs.existsSync(path.join(rootDir, themes[0].path)));
  assert.equal(packageJson.scripts.build, 'node src/build.mjs');
  assert.equal(packageJson.scripts.test, 'node --test test/theme.test.mjs');
  assert.ok(packageJson.repository.url.includes('Mr-Jamilo/noir.vscode'));
  for (const file of ['README.md', 'CHANGELOG.md', 'LICENSE']) {
    assert.ok(fs.existsSync(path.join(rootDir, file)), `${file} missing`);
  }
});
