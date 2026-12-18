// Palette ported from noir.nvim/colors/noir.lua (base46 "flouromachine",
// harmony 0, AMOLED background). Keep these values in sync with the source.

/**
 * Canonical colours used by the VS Code port. Every value below appears in
 * noir.nvim; the names drop base46 aliases that point at the same hex value.
 */
export const palette = Object.freeze({
  black: '#000000',
  black2: '#0f0f0f',
  oneBg: '#191919',
  oneBg2: '#282828',
  oneBg3: '#373737',
  grey: '#4a476b',
  greyFg: '#545076',
  greyFg2: '#5a567f',
  lightGrey: '#605c88',
  line: '#383550',
  white: '#ffffff',

  red: '#fe4450',
  babyPink: '#fc199a',
  green: '#72f1b8',
  blue: '#61e2ff',
  yellow: '#ffcc00',
  purple: '#af6df9',
  orange: '#ff8b39',

  statuslineBg: '#2c293e',
  lightBg: '#322f47',

  // Extended colours used by individual highlight groups in noir.lua.
  sky: '#40dbfc',
  violet: '#b77bf9',
  selection: '#3e3b59',
  diffAddBg: '#0b1812',
  diffChangeBg: '#09090d',
  diffDeleteBg: '#190607',
  diffModifiedBg: '#190d05',
  plusDeep: '#095a36',
  plusBright: '#0a683e',
  minusDeep: '#420004',
  minusBright: '#510005',
  greenStrong: '#12b76d',
  conflictAddBg: '#0e2126',
  conflictTextBg: '#11241b',
  deleteStrongBg: '#260a0c',
  errorBg: '#3f1114',
  warnBg: '#3f3300',
  infoBg: '#1c3c2e',
  hintBg: '#2b1b3e',
  markdownH1Bg: '#091619',
  markdownH2Bg: '#191400',
  markdownH5Bg: '#110a18',
  indentMarker: '#333049',
  definition: '#56537d',
  gitIcon: '#736f9d',
  blame: '#7975a1',
});

/**
 * The named palette exactly as it appears in colors/noir.lua, including its
 * aliases (notably `pink = #fe4450`; `baby_pink` is the #fc199a accent).
 */
export const sourcePalette = Object.freeze({
  black: '#000000',
  darker_black: '#000000',
  black2: '#0f0f0f',
  one_bg: '#191919',
  one_bg2: '#282828',
  one_bg3: '#373737',
  grey: '#4a476b',
  grey_fg: '#545076',
  grey_fg2: '#5a567f',
  light_grey: '#605c88',
  line: '#383550',
  white: '#ffffff',
  red: '#fe4450',
  baby_pink: '#fc199a',
  pink: '#fe4450',
  green: '#72f1b8',
  vibrant_green: '#72f1b8',
  blue: '#61e2ff',
  nord_blue: '#61e2ff',
  yellow: '#ffcc00',
  sun: '#ffcc00',
  purple: '#af6df9',
  dark_purple: '#af6df9',
  teal: '#61e2ff',
  orange: '#ff8b39',
  cyan: '#61e2ff',
  statusline_bg: '#2c293e',
  lightbg: '#322f47',
  pmenu_bg: '#72f1b8',
  folder_bg: '#61e2ff',
});

/**
 * Terminal colours 0-15, copied verbatim from the base46 mapping in
 * colors/noir.lua. They are intentionally unconventional (ANSI "red" is cyan,
 * ANSI "green" is violet) and must not be "corrected".
 */
export const terminal = Object.freeze([
  '#322f47', // 0 black
  '#61e2ff', // 1 red
  '#b77bf9', // 2 green
  '#fc199a', // 3 yellow
  '#ffcc00', // 4 blue
  '#fc199a', // 5 magenta
  '#ff8b39', // 6 cyan
  '#61e2ff', // 7 white
  '#4a476b', // 8 bright black
  '#61e2ff', // 9 bright red
  '#b77bf9', // 10 bright green
  '#fc199a', // 11 bright yellow
  '#ffcc00', // 12 bright blue
  '#fc199a', // 13 bright magenta
  '#ff8b39', // 14 bright cyan
  '#ffffff', // 15 bright white
]);

/** All 46 distinct hex colours that appear in noir.nvim highlight groups. */
export const allSourceHexes = Object.freeze(
  [...new Set([...Object.values(sourcePalette), ...Object.values(palette), ...terminal])].sort(),
);

const HEX = /^#[0-9a-f]{6}$/i;

function parseHex(hex, label = 'colour') {
  if (typeof hex !== 'string' || !HEX.test(hex)) {
    throw new TypeError(`Invalid ${label}: expected #RRGGBB, received ${JSON.stringify(hex)}`);
  }
  return [
    Number.parseInt(hex.slice(1, 3), 16),
    Number.parseInt(hex.slice(3, 5), 16),
    Number.parseInt(hex.slice(5, 7), 16),
  ];
}

function byte(value) {
  return Math.max(0, Math.min(255, Math.round(value))).toString(16).padStart(2, '0');
}

/**
 * Append an alpha channel to a palette colour. `opacity` is clamped to 0..1.
 * Used for translucent overlays that VS Code needs and noir.nvim does not
 * define directly.
 */
export function alpha(hex, opacity) {
  parseHex(hex);
  if (typeof opacity !== 'number' || !Number.isFinite(opacity)) {
    throw new TypeError(`Invalid opacity: ${opacity}`);
  }
  return `${hex.toLowerCase()}${byte(Math.max(0, Math.min(1, opacity)) * 255)}`;
}

/** Blend two palette colours in sRGB space; `amount` 0 returns `from`. */
export function mix(from, to, amount) {
  const a = parseHex(from, 'from colour');
  const b = parseHex(to, 'to colour');
  if (typeof amount !== 'number' || !Number.isFinite(amount) || amount < 0 || amount > 1) {
    throw new TypeError(`Invalid mix amount: ${amount}`);
  }
  const channel = (i) => byte(a[i] + (b[i] - a[i]) * amount);
  return `#${channel(0)}${channel(1)}${channel(2)}`;
}
