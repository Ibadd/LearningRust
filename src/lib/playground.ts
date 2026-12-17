export function buildRustPlaygroundUrl(
  code: string,
  edition: "2021" | "2024" = "2021"
): string {
  const encoded = encodeURIComponent(code);
  return `https://play.rust-lang.org/?version=stable&mode=debug&edition=${edition}&code=${encoded}`;
}
