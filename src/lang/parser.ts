import type { Token } from "./lexer";

//מנתח הדקדוק מקבל את רשימת הטוקנים ומחזיר רשימת פעולות

export type Move = {
  type: "move"; // סוג הפעולה: תמיד "move"
  direction: string; // "למעלה", "למטה","ימינה", "שמאלה"
  count: number; // כמה צעדים לזוז בכיוון הזה
  line: number; // מספר השורה בקוד של הילד, מתחיל מ־1
};

export function parse  (tokens: Token[]): Move[] {
  const moves: Move[] = [];
    for (let i = 0; i < tokens.length; i++) {
        const token = tokens[i];

        // אם המילה היא כיוון, והבאה אחריה היא מספר, יוצרים פעולה חדשה ומוסיפים אותה לרשימה
        if (token.type === "direction" && tokens[i + 1]?.type === "number") {
            const count = Number(tokens[i + 1]?.value);// המילה שאחריה היא המספר: כמה פעמים לזוז
            moves.push({
                type: "move",
                direction: token.value as string,
                count: count,
                line: token.line,
            });
        }
    }
    return moves;
}