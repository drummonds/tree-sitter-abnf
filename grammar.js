/// <reference types="tree-sitter-cli/dsl" />
// @ts-check

// ABNF grammar per RFC 5234 + RFC 7405 (case-sensitive strings)
// Accepts both LF and CRLF line endings (pragmatic deviation from RFC).

module.exports = grammar({
  name: "abnf",

  extras: (_) => [/\r/],

  conflicts: ($) => [[$.concatenation], [$.alternation], [$.rule]],

  rules: {
    source_file: ($) => repeat(choice($.rule, $.comment, /\n/)),

    rule: ($) =>
      seq(
        $.rulename,
        $.defined_as,
        repeat($._c_wsp),
        $.alternation,
        repeat($._c_wsp),
      ),

    rulename: (_) => /[A-Za-z][A-Za-z0-9-]*/,

    defined_as: (_) => token(seq(/[ \t]*/, choice("=", "=/"), /[ \t]*/)),

    // RFC 5234 c-wsp: single whitespace or continuation (newline + indent).
    // Continuation is a single token so the lexer can disambiguate from
    // a bare newline (which terminates a rule).
    _c_wsp: ($) => choice(/[ \t]/, $._continuation),

    // Newline (or comment + newline) followed by whitespace = continuation
    _continuation: ($) => choice(/\n[ \t]/, seq($.comment, /[ \t]/)),

    alternation: ($) =>
      seq(
        $.concatenation,
        repeat(seq(repeat($._c_wsp), "/", repeat($._c_wsp), $.concatenation)),
      ),

    concatenation: ($) =>
      seq($.repetition, repeat(seq(repeat1($._c_wsp), $.repetition))),

    repetition: ($) => seq(optional($.repeat), $.element),

    repeat: (_) => token(choice(/[0-9]+/, seq(/[0-9]*/, "*", /[0-9]*/))),

    element: ($) =>
      choice(
        $.core_rulename,
        $.rulename,
        $.group,
        $.option,
        $.char_val,
        $.num_val,
        $.prose_val,
      ),

    group: ($) =>
      seq("(", repeat($._c_wsp), $.alternation, repeat($._c_wsp), ")"),

    option: ($) =>
      seq("[", repeat($._c_wsp), $.alternation, repeat($._c_wsp), "]"),

    // RFC 7405: case-sensitive / case-insensitive string values
    char_val: (_) =>
      token(
        choice(
          seq(optional("%i"), '"', /[\x20-\x21\x23-\x7E]*/, '"'),
          seq("%s", '"', /[\x20-\x21\x23-\x7E]*/, '"'),
        ),
      ),

    num_val: ($) => seq("%", choice($.bin_val, $.dec_val, $.hex_val)),

    bin_val: (_) =>
      token.immediate(
        seq("b", /[01]+/, optional(choice(/(\.[01]+)+/, seq("-", /[01]+/)))),
      ),

    dec_val: (_) =>
      token.immediate(
        seq("d", /[0-9]+/, optional(choice(/(\.[0-9]+)+/, seq("-", /[0-9]+/)))),
      ),

    hex_val: (_) =>
      token.immediate(
        seq(
          "x",
          /[0-9A-Fa-f]+/,
          optional(choice(/(\.[0-9A-Fa-f]+)+/, seq("-", /[0-9A-Fa-f]+/))),
        ),
      ),

    prose_val: (_) => token(seq("<", /[\x20-\x3D\x3F-\x7E]*/, ">")),

    comment: (_) => token(seq(";", /[\t \x21-\x7E]*/, /\n/)),

    // RFC 5234 Appendix B core rulenames — distinguished for highlighting
    core_rulename: (_) =>
      token(
        prec(
          2,
          choice(
            "ALPHA",
            "BIT",
            "CHAR",
            "CR",
            "CRLF",
            "CTL",
            "DIGIT",
            "DQUOTE",
            "HEXDIG",
            "HTAB",
            "LF",
            "LWSP",
            "OCTET",
            "SP",
            "VCHAR",
            "WSP",
          ),
        ),
      ),
  },
});
