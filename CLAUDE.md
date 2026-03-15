# tree-sitter-abnf - LLM Reference

## What is tree-sitter-abnf

A tree-sitter grammar for ABNF (Augmented BNF, RFC 5234 + RFC 7405). This is a JavaScript/Node project — not Go.

## Project structure

```
tree-sitter-abnf/
  grammar.js          # Grammar definition (the main source file)
  src/                # Generated parser (C code, do not edit)
    parser.c
    grammar.json
    node-types.json
  queries/
    highlights.scm    # Syntax highlighting queries
  test/
    corpus/           # Tree-sitter test cases (text files with expected parse trees)
  examples/           # Example ABNF files for manual testing
  tree-sitter.json    # Language metadata and binding config
  package.json        # Node dependencies (tree-sitter-cli)
```

## Development workflow

```bash
task generate    # Regenerate parser from grammar.js (npx tree-sitter generate)
task test        # Run tree-sitter test corpus
task check       # fmt + vet + generate + test
task fmt         # Format grammar.js (prettier)
task vet         # Lint grammar.js (prettier --check)
```

## Key design decisions

- Uses `token()` and `token.immediate()` to flatten parse trees (vs deeper AST in jmitchell/tree-sitter-abnf)
- Accepts both LF and CRLF (pragmatic deviation from RFC's strict CRLF)
- `_continuation` token (`\n[ \t]`) handles line continuations at the lexer level
- `core_rulename` node type with `prec(2)` for syntax highlighting of RFC 5234 Appendix B names
- `extras: [/\r/]` — only carriage return is implicit; whitespace is handled explicitly via `_c_wsp`

## Documentation

- `task docs:build` renders README.md and index.md to docs/ via `task-plus md2html`
- Deployed to statichost: h3-tree-sitter-abnf
- `tp pages` for local preview
