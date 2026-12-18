declare module 'node:fs/promises' {
  export function readFile(path: string, options: { encoding: 'utf8' }): Promise<string>;
}

declare const sealed: ClassDecorator;
