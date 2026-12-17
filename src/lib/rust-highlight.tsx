import type { ReactNode } from "react";

const RUST_KEYWORDS = new Set([
  "as",
  "async",
  "await",
  "break",
  "const",
  "continue",
  "crate",
  "dyn",
  "else",
  "enum",
  "extern",
  "false",
  "fn",
  "for",
  "if",
  "impl",
  "in",
  "let",
  "loop",
  "match",
  "mod",
  "move",
  "mut",
  "pub",
  "ref",
  "return",
  "self",
  "Self",
  "static",
  "struct",
  "super",
  "trait",
  "true",
  "type",
  "unsafe",
  "use",
  "where",
  "while",
]);

const RUST_TYPES = new Set([
  "bool",
  "char",
  "f32",
  "f64",
  "i8",
  "i16",
  "i32",
  "i64",
  "i128",
  "isize",
  "str",
  "u8",
  "u16",
  "u32",
  "u64",
  "u128",
  "usize",
  "String",
  "Vec",
  "Option",
  "Result",
  "Some",
  "None",
  "Ok",
  "Err",
]);

const CLI_TOOLS = new Set(["cargo", "rustup", "rustc", "cd"]);

const TOKEN_PATTERN =
  /"(?:\\.|[^"\\])*"|\/\/.*$|#!?\[[^\]]*\]|'(?:\\.|[^'\\])'|'[a-zA-Z_][a-zA-Z0-9_]*|\b[a-z_][a-z0-9_]*!|--[a-zA-Z0-9-]+|\b\d[\d_]*(?:\.\d[\d_]*)?(?:[iu](?:8|16|32|64|128|size)|f(?:32|64))?\b|\b[a-zA-Z_][a-zA-Z0-9_]*\b/g;

export function highlightRustLine(line: string): ReactNode[] {
  if (line.length === 0) {
    return ["\u00A0"];
  }

  const nodes: ReactNode[] = [];
  let lastIndex = 0;
  let tokenKey = 0;
  TOKEN_PATTERN.lastIndex = 0;

  let match = TOKEN_PATTERN.exec(line);
  while (match !== null) {
    if (match.index > lastIndex) {
      nodes.push(line.slice(lastIndex, match.index));
    }

    const token = match[0];
    let className: string | null = null;

    if (token.startsWith("//")) {
      className = "text-[#8B7D72] italic";
    } else if (token.startsWith('"') || (token.startsWith("'") && token.endsWith("'"))) {
      className = "text-emerald-300";
    } else if (token.startsWith("#")) {
      className = "text-violet-300";
    } else if (token.startsWith("'")) {
      className = "text-amber-300";
    } else if (token.endsWith("!")) {
      className = "text-orange-300 font-medium";
    } else if (token.startsWith("--")) {
      className = "text-sky-300";
    } else if (/^\d/.test(token)) {
      className = "text-amber-200";
    } else if (RUST_KEYWORDS.has(token)) {
      className = "text-orange-400 font-medium";
    } else if (RUST_TYPES.has(token)) {
      className = "text-sky-300";
    } else if (CLI_TOOLS.has(token)) {
      className = "text-orange-300 font-semibold";
    }

    if (className) {
      nodes.push(
        <span key={tokenKey++} className={className}>
          {token}
        </span>
      );
    } else {
      nodes.push(token);
    }

    lastIndex = match.index + token.length;
    match = TOKEN_PATTERN.exec(line);
  }

  if (lastIndex < line.length) {
    nodes.push(line.slice(lastIndex));
  }

  return nodes;
}
