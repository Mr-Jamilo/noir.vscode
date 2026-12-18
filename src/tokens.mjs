// TextMate token colours for VS Code.
//
// The mapping follows noir.nvim's Treesitter (@*) highlight groups as closely
// as TextMate scopes allow. Semantic tokens cover languages where an LSP is
// available; these rules make the same palette visible everywhere else.
//
// Rules are ordered from broad to specific so language- and construct-specific
// scopes win where scopes overlap. Only `underline` and `strikethrough` are
// used as font styles, matching the source theme; there is no italic or bold.

import { palette as c } from './palette.mjs';

const t = (name, scope, settings) => ({
  name,
  scope: Array.isArray(scope) ? scope : [scope],
  settings,
});

const fg = (foreground) => ({ foreground });

export const tokenColors = [
  // ---------------------------------------------------------------------------
  // Comments
  // ---------------------------------------------------------------------------
  t(
    'Comments',
    [
      'comment',
      'punctuation.definition.comment',
      'string.comment',
      'comment.block',
      'comment.line',
    ],
    fg(c.lightGrey),
  ),

  // ---------------------------------------------------------------------------
  // Punctuation
  // ---------------------------------------------------------------------------
  t('Punctuation', 'punctuation', fg(c.sky)),
  t(
    'Delimiters, separators, terminators and accessors',
    [
      'punctuation.separator',
      'punctuation.terminator',
      'punctuation.delimiter',
      'punctuation.accessor',
      'punctuation.dot',
    ],
    fg(c.red),
  ),
  t(
    'Brackets and grouping punctuation',
    [
      'punctuation.definition.parameters',
      'punctuation.definition.arguments',
      'punctuation.definition.dict',
      'punctuation.definition.list',
      'punctuation.definition.array',
      'punctuation.definition.inheritance',
      'punctuation.definition.typeparameters',
      'punctuation.definition.block',
      'punctuation.definition.match-expression',
      'punctuation.definition.switch-expression',
      'punctuation.definition.imports',
      'punctuation.definition.class',
      'punctuation.definition.enum',
      'punctuation.definition.interface',
      'punctuation.definition.trait',
      'punctuation.definition.namespace',
      'punctuation.definition.use',
      'punctuation.definition.storage-type',
      'punctuation.definition.annotation-arguments',
      'punctuation.definition.condition',
      'punctuation.definition.function',
      'punctuation.definition.begin.bracket',
      'punctuation.definition.end.bracket',
      'punctuation.definition.entity.begin.bracket',
      'punctuation.definition.entity.end.bracket',
      'punctuation.definition.mapping',
      'punctuation.definition.sequence',
      'punctuation.definition.attribute',
      'punctuation.definition.type.begin.bracket',
      'punctuation.definition.type.end.bracket',
      'punctuation.bracket',
      'punctuation.brackets',
      'punctuation.curlybrace',
      'punctuation.parenthesis',
      'punctuation.squarebracket',
      'punctuation.section',
      'meta.brace',
    ],
    fg(c.purple),
  ),
  t(
    'Special punctuation and interpolation',
    [
      'punctuation.special',
      'punctuation.section.embedded',
      'punctuation.definition.template-expression',
      'punctuation.definition.interpolation',
      'punctuation.section.interpolation',
      'punctuation.definition.variable',
      'punctuation.definition.evaluation',
      'punctuation.definition.placeholder',
    ],
    fg(c.orange),
  ),

  // ---------------------------------------------------------------------------
  // Constants, numbers, characters and escapes
  // ---------------------------------------------------------------------------
  t('Numbers', 'constant.numeric', fg(c.green)),
  t('Constants and booleans', ['constant', 'constant.language'], fg(c.green)),
  t(
    'User constants and enum members',
    [
      'variable.other.constant',
      'variable.other.enummember',
      'entity.name.constant',
      'support.constant',
      'variable.other.predefined',
    ],
    fg(c.green),
  ),
  t(
    'Characters and runes',
    [
      'constant.character',
      'constant.other.rune',
      'string.quoted.single.char.rust',
      'punctuation.definition.char.rust',
    ],
    fg(c.blue),
  ),
  t(
    'Escapes and placeholders',
    [
      'constant.character.escape',
      'constant.character.entity',
      'constant.other.placeholder',
    ],
    fg(c.orange),
  ),
  t(
    'Numeric units, separators and exponent signs',
    [
      'keyword.other.unit',
      'keyword.operator.exponent',
      'keyword.operator.plus.exponent',
      'keyword.operator.minus.exponent',
      'punctuation.separator.constant.numeric',
      'punctuation.separator.dot.decimal.rust',
    ],
    fg(c.green),
  ),

  // ---------------------------------------------------------------------------
  // Strings and regular expressions
  // ---------------------------------------------------------------------------
  t('Strings', ['string', 'string.quoted', 'string.unquoted', 'string.interpolated'], fg(c.violet)),
  t(
    'String delimiters',
    ['punctuation.definition.string', 'punctuation.support.type.property-name'],
    fg(c.violet),
  ),
  t(
    'Regular expressions',
    ['string.regexp', 'string.regex', 'source.regexp', 'constant.regexp'],
    fg(c.sky),
  ),
  t(
    'Regular expression operators and classes',
    [
      'keyword.operator.quantifier.regexp',
      'keyword.operator.or.regexp',
      'keyword.operator.negation.regexp',
      'keyword.operator.conditional.regexp',
      'keyword.operator.disjunction.regexp',
      'keyword.operator.lookahead',
      'keyword.operator.lookbehind',
      'constant.other.character-class.regexp',
      'constant.other.set.regexp',
      'constant.character.set.regexp',
      'support.other.escape.special.regexp',
      'support.other.match.any.regexp',
      'support.other.match.begin.regexp',
      'support.other.match.end.regexp',
      'support.other.parenthesis.regexp',
      'punctuation.character.set.begin.regexp',
      'punctuation.character.set.end.regexp',
      'entity.name.tag.backreference.regexp',
      'entity.name.tag.named.backreference.regexp',
      'entity.name.tag.named.group.regexp',
      'punctuation.section.regexp',
    ],
    fg(c.sky),
  ),

  // ---------------------------------------------------------------------------
  // Variables, parameters and built-ins
  // ---------------------------------------------------------------------------
  t('Variables', 'variable', fg(c.blue)),
  t(
    'Properties and object keys',
    [
      'variable.other.property',
      'variable.other.member',
      'variable.other.object.property',
      'support.variable.property',
      'meta.object-literal.key',
    ],
    fg(c.blue),
  ),
  t('Parameters', ['variable.parameter', 'entity.name.variable.parameter'], fg(c.orange)),
  t(
    'Built-in variables and magic values',
    [
      'variable.language',
      'variable.legacy.builtin',
      'variable.parameter.function.language.special',
      'support.variable',
      'support.variable.magic',
    ],
    fg(c.green),
  ),
  t('Labels', ['entity.name.label', 'variable.other.label'], fg(c.babyPink)),

  // ---------------------------------------------------------------------------
  // Keywords, storage and types
  // ---------------------------------------------------------------------------
  t('Keywords and storage', ['keyword', 'storage'], fg(c.babyPink)),
  t('Keyword operators (base)', 'keyword.operator', fg(c.red)),
  t(
    'Word operators',
    [
      'keyword.operator.new',
      'keyword.operator.delete',
      'keyword.operator.expression',
      'keyword.operator.typeof',
      'keyword.operator.instanceof',
      'keyword.operator.word',
      'keyword.operator.wordlike',
      'keyword.operator.keyword',
      'keyword.operator.sizeof',
      'keyword.operator.alignof',
      'keyword.operator.alignas',
      'keyword.operator.typeid',
      'keyword.operator.noexcept',
      'keyword.operator.type.modifier',
      'keyword.operator.as.php',
      'keyword.operator.logical.python',
      'keyword.operator.logical.lua',
    ],
    fg(c.babyPink),
  ),
  t(
    'Symbolic operator punctuation',
    ['storage.type.function.arrow', 'keyword.generator.asterisk'],
    fg(c.red),
  ),
  t(
    'Import and package directives',
    [
      'keyword.control.import',
      'keyword.control.export',
      'keyword.control.from',
      'keyword.control.as',
      'keyword.control.default',
      'keyword.control.at-rule.import',
      'keyword.other.import',
      'keyword.other.package',
      'keyword.other.use',
      'keyword.other.use-as',
      'keyword.other.use-insteadof',
      'keyword.other.directive.using',
      'keyword.other.using.directive',
      'keyword.other.namespace.directive',
      'keyword.control.directive.include',
      'keyword.control.directive.import',
      'storage.modifier.import',
      'storage.modifier.package',
    ],
    fg(c.yellow),
  ),
  t(
    'Exception keywords',
    [
      'keyword.control.exception',
      'keyword.control.throw',
      'keyword.control.trycatch',
      'keyword.control.flow.throw',
      'keyword.control.catch',
      'keyword.control.try',
      'keyword.control.finally',
    ],
    fg(c.blue),
  ),
  t(
    'Types and classes',
    [
      'entity.name.type',
      'entity.name.class',
      'entity.name.struct',
      'entity.name.enum',
      'entity.name.interface',
      'entity.name.trait',
      'entity.other.inherited-class',
      'support.type',
      'support.class',
    ],
    fg(c.babyPink),
  ),
  t(
    'Namespace and module names',
    [
      'entity.name.namespace',
      'entity.name.module',
      'entity.name.type.namespace',
      'entity.name.type.module',
      'entity.name.type.package',
    ],
    fg(c.blue),
  ),

  // ---------------------------------------------------------------------------
  // Functions, constructors, macros, decorators and tags
  // ---------------------------------------------------------------------------
  t(
    'Functions and constructors',
    [
      'entity.name.function',
      'entity.name.command',
      'support.function',
      'variable.function',
    ],
    fg(c.yellow),
  ),
  t(
    'Macros',
    [
      'entity.name.function.macro',
      'entity.name.function.preprocessor',
      'entity.name.other.preprocessor.macro',
      'support.function.macro',
    ],
    fg(c.blue),
  ),
  t(
    'Decorators and annotations',
    [
      'entity.name.function.decorator',
      'entity.name.decorator',
      'storage.type.annotation',
      'punctuation.definition.decorator',
      'punctuation.decorator',
      'punctuation.definition.annotation',
      'meta.decorator entity.name.function',
      'meta.declaration.annotation entity.name.type',
    ],
    fg(c.sky),
  ),
  t('Tags', 'entity.name.tag', fg(c.babyPink)),
  t('Tag delimiters', 'punctuation.definition.tag', fg(c.sky)),
  t('Markup attributes', 'entity.other.attribute-name', fg(c.blue)),

  // ---------------------------------------------------------------------------
  // Invalid, diff and markup tokens
  // ---------------------------------------------------------------------------
  t('Invalid and error tokens', ['invalid', 'message.error'], fg(c.red)),
  t(
    'Diff headers and changes',
    ['meta.diff.header', 'markup.changed'],
    fg(c.lightGrey),
  ),
  t('Diff insertions', 'markup.inserted', fg(c.green)),
  t('Diff deletions', 'markup.deleted', fg(c.red)),

  // ---------------------------------------------------------------------------
  // Property names, JSON, TOML
  // ---------------------------------------------------------------------------
  t('Property names', 'support.type.property-name', fg(c.blue)),
  t('Vendored property names', 'support.type.vendored.property-name', fg(c.blue)),
  t(
    'TOML table and key names',
    [
      'entity.name.section.toml',
      'entity.name.table.toml',
      'entity.name.tag.toml',
      'variable.other.key.toml',
    ],
    fg(c.blue),
  ),

  // ---------------------------------------------------------------------------
  // YAML
  // ---------------------------------------------------------------------------
  t('YAML keys', 'entity.name.tag.yaml', fg(c.blue)),
  t('YAML sequence markers', 'punctuation.definition.block.sequence.item', fg(c.red)),
  t(
    'YAML anchors and aliases',
    [
      'punctuation.definition.alias',
      'punctuation.definition.anchor',
      'variable.other.alias',
      'variable.other.anchor',
    ],
    fg(c.orange),
  ),

  // ---------------------------------------------------------------------------
  // INI and dotenv
  // ---------------------------------------------------------------------------
  t('INI sections', 'entity.name.section.group-title.ini', fg(c.blue)),
  t('INI keys', 'keyword.other.definition.ini', fg(c.blue)),
  t('INI section brackets', 'punctuation.definition.entity.ini', fg(c.purple)),
  t('Dotenv keys', 'variable.key.dotenv', fg(c.blue)),
  t('Dotenv values', 'property.value.dotenv', fg(c.violet)),
  t('Dotenv interpolation', 'keyword.interpolation', fg(c.orange)),
  t('Dotenv export', 'keyword.key.export.dotenv', fg(c.yellow)),

  // ---------------------------------------------------------------------------
  // CSS
  // ---------------------------------------------------------------------------
  t(
    'CSS class and id selectors',
    ['entity.other.attribute-name.class.css', 'entity.other.attribute-name.id.css'],
    fg(c.yellow),
  ),
  t(
    'CSS pseudo selectors',
    [
      'entity.other.attribute-name.pseudo-class.css',
      'entity.other.attribute-name.pseudo-element.css',
    ],
    fg(c.purple),
  ),
  t('CSS units', 'source.css keyword.other.unit', fg(c.babyPink)),
  t('CSS keyframe offsets', 'entity.other.keyframe-offset', fg(c.yellow)),
  t('CSS URL parameters', 'variable.parameter.url.css', fg(c.violet)),

  // ---------------------------------------------------------------------------
  // Markdown
  // ---------------------------------------------------------------------------
  t('Markdown heading 1', 'heading.1.markdown', fg(c.red)),
  t('Markdown heading 2', 'heading.2.markdown', fg(c.orange)),
  t('Markdown heading 3', 'heading.3.markdown', fg(c.yellow)),
  t('Markdown heading 4', 'heading.4.markdown', fg(c.green)),
  t('Markdown heading 5', 'heading.5.markdown', fg(c.blue)),
  t('Markdown heading 6', 'heading.6.markdown', fg(c.purple)),
  t('Markdown setext heading 1', 'markup.heading.setext.1.markdown', fg(c.red)),
  t('Markdown setext heading 2', 'markup.heading.setext.2.markdown', fg(c.orange)),
  t(
    'Markdown links',
    ['markup.underline.link', 'markup.underline.link.image'],
    { foreground: c.green, fontStyle: 'underline' },
  ),
  t(
    'Markdown link labels',
    [
      'string.other.link.title.markdown',
      'string.other.link.description.markdown',
      'string.other.link.description.title.markdown',
      'constant.other.reference.link.markdown',
    ],
    fg(c.orange),
  ),
  t(
    'Markdown link punctuation',
    ['punctuation.definition.link', 'punctuation.definition.metadata'],
    fg(c.sky),
  ),
  t(
    'Markdown inline code and raw blocks',
    [
      'markup.inline.raw.string.markdown',
      'markup.raw.block.markdown',
      'punctuation.definition.raw.markdown',
    ],
    fg(c.green),
  ),
  t(
    'Markdown emphasis',
    [
      'markup.italic.markdown',
      'punctuation.definition.italic.markdown',
      'markup.bold.markdown',
      'punctuation.definition.bold.markdown',
    ],
    fg(c.green),
  ),
  t(
    'Markdown strikethrough',
    ['markup.strikethrough.markdown', 'punctuation.definition.strikethrough.markdown'],
    { foreground: c.sky, fontStyle: 'strikethrough' },
  ),
  t(
    'Markdown quotes',
    ['markup.quote.markdown', 'punctuation.definition.quote.begin.markdown'],
    { foreground: c.lightGrey, background: c.black2 },
  ),
  t(
    'Markdown lists',
    [
      'markup.list.numbered.markdown',
      'markup.list.unnumbered.markdown',
      'punctuation.definition.list.begin.markdown',
    ],
    fg(c.blue),
  ),
  t('Markdown fenced code language', 'fenced_code.block.language', fg(c.yellow)),
  t('Markdown separator', 'meta.separator.markdown', fg(c.lightGrey)),

  // ---------------------------------------------------------------------------
  // Shell
  // ---------------------------------------------------------------------------
  t('Shell command names', 'entity.name.command.shell', fg(c.yellow)),
  t('Shell options', 'constant.other.option', fg(c.green)),

  // ---------------------------------------------------------------------------
  // Rust
  // ---------------------------------------------------------------------------
  t(
    'Rust use and import keywords',
    [
      'meta.use.rust keyword.other.rust',
      'meta.import.rust storage.type.rust',
      'meta.import.rust keyword.other.crate.rust',
    ],
    fg(c.yellow),
  ),
  t(
    'Rust lifetimes',
    ['entity.name.type.lifetime.rust', 'punctuation.definition.lifetime.rust'],
    fg(c.orange),
  ),
  t('Rust macro dollar', 'keyword.operator.macro.dollar.rust', fg(c.orange)),
  t(
    'Rust metavariables',
    ['variable.other.metavariable.name.rust', 'variable.other.metavariable.specifier.rust'],
    fg(c.orange),
  ),
  t('Rust attribute names', 'meta.attribute.rust entity.name.function', fg(c.babyPink)),

  // ---------------------------------------------------------------------------
  // Python
  // ---------------------------------------------------------------------------
  t('Python string prefixes', 'storage.type.string.python', fg(c.violet)),
  t('Python f-string placeholders', 'constant.character.format.placeholder', fg(c.orange)),
  t('Python f-string format spec', 'storage.type.format.python', fg(c.orange)),

  // ---------------------------------------------------------------------------
  // Go
  // ---------------------------------------------------------------------------
  t('Go package keyword', 'keyword.package.go', fg(c.yellow)),
  t(
    'Go punctuation delimiters',
    ['punctuation.other.colon', 'punctuation.other.comma', 'punctuation.other.period'],
    fg(c.red),
  ),
];

export default tokenColors;
