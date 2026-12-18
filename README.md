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
code --install-extension noir-vscode-1.0.0.vsix
```

Then choose **Noir** from **Preferences: Color Theme** (`Ctrl+K Ctrl+T` / `Cmd+K Cmd+T`).

## Development

The committed theme at `themes/noir-color-theme.json` is generated from the modules in `src/` and must not be edited by hand.

```sh
npm install
npm run build      # regenerate themes/noir-color-theme.json
npm run check      # verify the built theme and run tests
npm run package    # produce a .vsix
```

- `src/palette.mjs` — source palette, ANSI map and deterministic `alpha()` / `mix()` helpers
- `src/workbench.mjs` — workbench (UI) colours
- `src/tokens.mjs` — TextMate token rules
- `src/semantic.mjs` — semantic token colours
- `src/build.mjs` — deterministic theme builder

The extension has no runtime dependencies.

## Publishing

Publishing uses VS Code Marketplace **Trusted Publishing** through GitHub Actions OIDC (no personal access tokens). The workflow in `.github/workflows/publish.yml` runs on a published GitHub release and on manual dispatch.

Required setup:

1. The Marketplace publisher must be `MrJamilo`.
2. The repository must be `Mr-Jamilo/noir.vscode`.
3. Add a Marketplace Trusted Publishing policy with:
   - Owner (GitHub account): `Mr-Jamilo`
   - Repository: `noir.vscode`
   - Workflow: `publish.yml`
   - Environment: `marketplace`
4. Create a GitHub environment named `marketplace` in the repository.
5. Tag a release as `v1.0.0` with a matching `CHANGELOG.md` entry and publish the release.

## Credits

Ported from [noir.nvim](https://github.com/Mr-Jamilo/noir.nvim) by jamtop, which is built on base46's "flouromachine" palette. Licensed under the MIT License; see [LICENSE](LICENSE).
