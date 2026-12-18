# noir.vscode

A dark, AMOLED-black Visual Studio Code port of the [noir.nvim](https://github.com/Mr-Jamilo/noir.nvim) colourscheme, with neon cyan, pink, violet and yellow accents.

![Noir theme preview](assets/screenshots/noir-preview.png)

## Features

- True black (`#000000`) editor and workbench surfaces with the original Noir palette
- Faithful TextMate rules for comments, punctuation, constants, strings, regex, variables, keywords, types, functions, tags, markup, JSON, YAML, CSS, Markdown, shell, Rust, Python and Go
- Semantic token colours mirroring `noir.nvim`'s `@lsp.*` highlight groups
- The exact terminal ANSI 0–15 mapping from `noir.nvim`, unconventional colours included
- Dark only, with no italics or bold added

## Install

Install **noir.vscode** from the Visual Studio Marketplace (extension ID `MrJamilo.noir-vscode`), or install the packaged VSIX:

```sh
code --install-extension noir-vscode-1.0.1.vsix
```

Then choose **Noir** from **Preferences: Color Theme** (`Ctrl+K Ctrl+T` / `Cmd+K Cmd+T`).

## Credits

Ported from [noir.nvim](https://github.com/Mr-Jamilo/noir.nvim), which is built on base46's "flouromachine" palette. Licensed under the MIT License; see [LICENSE](LICENSE).
