// Noir colourscheme showcase — TypeScript
// Comments use muted light grey; keywords are neon pink.

import { readFile } from 'node:fs/promises';
import type { Palette } from './palette';

/** Accent colours shared across the Noir editors. */
export interface ThemeAccent<T extends string = string> {
  readonly name: T;
  hex: `#${string}`;
  luminance: number;
}

export type Mode = 'dark' | 'amoled';
export const DEFAULT_MODE: Mode = 'dark';
const MAX_DEPTH = 0x1f;
const EPSILON = 1e-6;

@sealed
export class NoirTheme extends EventTarget {
  private static instances = 0;
  readonly accent: ThemeAccent;

  constructor(
    public readonly name: string,
    public readonly palette: Palette,
    private readonly options: { mode: Mode; glow?: boolean } = { mode: DEFAULT_MODE },
  ) {
    super();
    NoirTheme.instances += 1;
    this.accent = { name: 'cyan', hex: '#61e2ff', luminance: 0.72 };
  }

  get isAmoled(): boolean {
    return this.options.mode === 'amoled' && !this.options.glow;
  }

  async load(source: string): Promise<string[]> {
    if (!source || source.length > MAX_DEPTH * 1024) {
      throw new Error(`Invalid source: ${source}`);
    }

    try {
      const text = await readFile(source, { encoding: 'utf8' });
      const pattern = /^#([0-9a-f]{6})\s+([a-z_]+)$/gim;
      const tokens = [...text.matchAll(pattern)].map(([, hex, label]) => `${label}=${hex}`);
      return tokens ?? [];
    } catch (error) {
      console.warn('Failed to read palette', error);
      return [];
    } finally {
      this.dispatchEvent(new CustomEvent('loaded', { detail: { source } }));
    }
  }
}

export function blend(from: number, to: number, amount = 0.5): number {
  return from + (to - from) * amount + EPSILON;
}

export default NoirTheme;
