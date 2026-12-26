import type { Token } from "./lexer";

//מנתח הדקדוק מקבל את רשימת הטוקנים ומחזיר רשימת פעולות

export type Move = {
  type: "move"; // סוג הפעולה: תמיד "move"
  direction: string; // "למעלה", "למטה","ימינה", "שמאלה"
  count: number; // כמה צעדים לזוז בכיוון הזה
  line: number; // מספר השורה בקוד של הילד, מתחיל מ־1
};

export function parse(tokens: Token[]): Move[] {
  const moves: Move[] = [];

  for (let i = 0; i < tokens.length; i++) {
    const token = tokens[i];
    if (token.type === "direction" && tokens[i + 1]?.type === "number") {

        // יצירת אובייקט Move חדש עם המידע מהטוקנים
        const move: Move = {
            type: "move",                       // סוג הפעולה: תמיד "move"
            direction: token.value as string,   // הכיוון של התנועה (למעלה, למטה, ימינה, שמאלה)
            count: Number(tokens[i + 1].value),// מספר הצעדים לזוז בכיוון הזה
            line: token.line,                   // מספר השורה בקוד של הילד, מתחיל מ־1
        };
        moves.push(move);
    }
  }
  return moves;
}
