# tree-sitter-abnf

Tree-sitter grammar for [ABNF](https://datatracker.ietf.org/doc/html/rfc5234) (Augmented BNF for Syntax Specifications).

Implements [RFC 5234](https://datatracker.ietf.org/doc/html/rfc5234) and [RFC 7405](https://datatracker.ietf.org/doc/html/rfc7405) (case-sensitive string support).

## Usage

```sh
npm install
npx tree-sitter generate
npx tree-sitter test
```

Or with [Taskfile](https://taskfile.dev):

```sh
task check
```

## Features

- Full RFC 5234 ABNF syntax: rules, alternation, concatenation, repetition, groups, options
- RFC 7405 case-sensitive (`%s"..."`) and case-insensitive (`%i"..."`) strings
- Numeric values: binary (`%b`), decimal (`%d`), hex (`%x`) with concatenation (`.`) and ranges (`-`)
- Prose values (`<...>`)
- Continuation lines (newline + indent continues a rule)
- Comment continuations (comment followed by indented continuation)
- Core rulenames (ALPHA, DIGIT, etc.) as a distinct node type for highlighting
- Accepts both LF and CRLF line endings

## Comparison with jmitchell/tree-sitter-abnf

[jmitchell/tree-sitter-abnf](https://github.com/jmitchell/tree-sitter-abnf) is the original tree-sitter ABNF grammar (2019, MIT). This grammar is a ground-up rewrite with different design choices.

| Aspect | hum3 | jmitchell |
|---|---|---|
| tree-sitter-cli | ^0.24.7 | ^0.14.4 (2019) |
| Line endings | LF or CRLF | Strict CRLF only |
| Whitespace handling | Single-token continuation (`\n[ \t]`) | Manual `_c_wsp` / `_c_nl` rule tree |
| Core rulenames | `core_rulename` node (prec 2) | `core_rulename` choice node |
| char_val | Single `token()` | Decomposed: `case_insensitive_string` / `case_sensitive_string` / `quoted_string` |
| Numeric value digits | `token.immediate()` regex | Individual `DIGIT`/`BIT`/`HEXDIG` nodes per character |
| repeat | Single `token()` | Individual `DIGIT` nodes |
| Test corpus | 17 tests with expected parse trees | None (only example file parsing) |
| Syntax highlighting | `queries/highlights.scm` | None |
| tree-sitter.json | Yes (c, go, node, python, rust, swift) | No |
| Bindings | Modern (via tree-sitter.json) | Legacy (binding.gyp + nan) |

### Key design differences

**Parse tree depth**: jmitchell produces deeper trees — `repeat` contains individual `DIGIT` nodes, `char_val` decomposes into `quoted_string`, and each whitespace is a `_c_wsp` node. This grammar uses `token()` and `token.immediate()` to flatten these into leaf nodes.

**Continuation handling**: jmitchell uses `_c_wsp = WSP / (c-nl WSP)` with GLR conflicts, requiring `extras: []` and manual whitespace throughout. This grammar uses a single-token approach — `\n[ \t]` is lexed as one continuation token, letting the lexer disambiguate continuation from rule termination without needing GLR for whitespace.

**Line endings**: jmitchell strictly requires `\r\n` (per RFC). This grammar accepts both `\n` and `\r\n`, which is more practical for files edited on Unix systems.

**Inline comments**: In this grammar, inline comments (e.g. `start = ALPHA ; a letter`) appear as siblings of the rule in the parse tree, not as children. In jmitchell's grammar, comments are part of `_c_nl` within the rule.

## Unicode in ABNF

[draft-seantek-unicode-in-abnf-00](https://datatracker.ietf.org/doc/html/draft-seantek-unicode-in-abnf-00) proposed Unicode extensions to ABNF (2016, expired). It would add `%su"..."` for case-sensitive Unicode strings, allow Unicode in comments, and extend `%x` values beyond ASCII to the full Unicode range. Since this draft was never adopted and expired in 2017, this grammar does not implement it. The changes would be additive if support is needed in future.

## Links

- Source: https://codeberg.org/hum3/tree-sitter-abnf
- Mirror: https://github.com/drummonds/tree-sitter-abnf
