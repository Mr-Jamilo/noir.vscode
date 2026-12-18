// Semantic token colours, mirroring the @lsp.* highlight groups in
// noir.nvim/colors/noir.lua. Only foreground colours are set: the Neovim theme
// does not use italics or bold for LSP tokens.

import { palette as c } from './palette.mjs';

export const semanticTokenColors = {
  namespace: c.blue,
  class: c.babyPink,
  enum: c.babyPink,
  interface: c.babyPink,
  struct: c.babyPink,
  typeParameter: c.babyPink,
  type: c.babyPink,
  parameter: c.blue,
  variable: c.blue,
  property: c.blue,
  enumMember: c.green,
  event: c.babyPink,
  decorator: c.blue,
  label: c.babyPink,
  function: c.yellow,
  method: c.yellow,
  macro: c.blue,
  comment: c.lightGrey,
  string: c.violet,
  keyword: c.babyPink,
  number: c.green,
  regexp: c.sky,
  operator: c.blue,

  // @lsp.typemod.* mappings from the source theme.
  'variable.static': c.green,
  'variable.defaultLibrary': c.green,
  'variable.readonly': c.green,
  'variable.callable': c.yellow,
  'function.defaultLibrary': c.yellow,
  'method.defaultLibrary': c.yellow,
  'macro.defaultLibrary': c.yellow,
  'enumMember.defaultLibrary': c.green,
  'class.defaultLibrary': c.babyPink,
  'enum.defaultLibrary': c.babyPink,
  'struct.defaultLibrary': c.babyPink,
  'interface.defaultLibrary': c.babyPink,
  'type.defaultLibrary': c.babyPink,
  'typeParameter.defaultLibrary': c.babyPink,
};
