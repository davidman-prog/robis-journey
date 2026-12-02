import type { Token } from "./lexer";

export function run(tokens: Token[]) {
  let row = 0;
  let col = 0;
  const steps: { row: number; col: number }[] = [];

  for (let i = 0; i < tokens.length; i++) {
    const token = tokens[i];

    if (token.value === "ימינה") {
      const count = Number(tokens[i + 1]?.value);

      for (let k = 0; k < count; k++) {
        col = col + 1;
        steps.push({ row: row, col: col });
      }
    }
  }

  return steps;
}
