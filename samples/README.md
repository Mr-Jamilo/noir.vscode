# Noir Markdown Showcase

A quick tour of **Noir** typography in Markdown: headings, *emphasis*, ~~strikethrough~~, `inline code`, links and blockquotes.

> "Colour is a language. Noir speaks in neon on black."
>
> — jamtop

## Heading level 2

1. Neon cyan for primary prose and lists
2. Warm orange for links and labels
3. Yellow for functions and headings

### Heading level 3

- [x] Palette ported from `noir.nvim`
- [x] ANSI 0–15 mapping preserved
- [ ] Publish `v1.0.0`

See the [noir.nvim repository](https://github.com/Mr-Jamilo/noir.nvim) for the Neovim original.

```ts
const accent = '#61e2ff';
export const apply = (hex: string) => hex.toLowerCase();
```

#### Heading level 4

Inline code such as `palette.babyPink` is rendered in green, and [reference links][palette] work too.

##### Heading level 5

| Surface | Hex |
| --- | --- |
| Background | `#000000` |
| Foreground | `#61e2ff` |

###### Heading level 6

---

[palette]: https://github.com/Mr-Jamilo/noir.nvim "Noir palette"
