export type Token = {
  type: string;
  value: string | number;
  line: number;
};

export function tokenize(text: string) {
  const lines = text.split("\n");
  const tokens: Token[] = [];
  for (let i = 0; i < lines.length; i++) {
    const line = lines[i];
    const words = line.split(" ");
    for (let j = 0; j < words.length; j++) {
      const word = words[j];
      if (word === "") continue;

      const num = Number(word);

      if (!Number.isNaN(num)) {
        tokens.push({
          type: "number",
          value: num,
          line: i + 1,
        });
      } else {
        tokens.push({
          type: "direction",
          value: word,
          line: i + 1,
        });
      }
    }
  }
  return tokens;
}
