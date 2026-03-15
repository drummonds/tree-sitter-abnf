# tree-sitter-abnf

Tree-sitter grammar for [ABNF](https://datatracker.ietf.org/doc/html/rfc5234) (Augmented BNF for Syntax Specifications).

Implements [RFC 5234](https://datatracker.ietf.org/doc/html/rfc5234) and [RFC 7405](https://datatracker.ietf.org/doc/html/rfc7405) (case-sensitive string support).

## Features

- Full RFC 5234 ABNF syntax: rules, alternation, concatenation, repetition, groups, options
- RFC 7405 case-sensitive (`%s"..."`) and case-insensitive (`%i"..."`) strings
- Numeric values: binary (`%b`), decimal (`%d`), hex (`%x`) with concatenation (`.`) and ranges (`-`)
- Prose values (`<...>`)
- Continuation lines (newline + indent continues a rule)
- Core rulenames (ALPHA, DIGIT, etc.) as a distinct node type for highlighting
- Accepts both LF and CRLF line endings

## Links

- [Documentation](https://h3-tree-sitter-abnf.statichost.eu)
- [Source](https://codeberg.org/hum3/tree-sitter-abnf)
- [Mirror](https://github.com/drummonds/tree-sitter-abnf)
