import type { Token } from "./lexer";

// מנתח הדקדוק: מקבל את רשימת הטוקנים, ומחזיר ארגז עם פעולות ושגיאות

/** פעולה אחת: כיוון ומספר צעדים, למשל "ימינה 2" */
export type Move = {
  /** סוג הפעולה: תמיד "move" */
  type: "move";
  /** לאן זזים: "ימינה", "שמאלה", "למעלה" או "למטה" */
  direction: string;
  /** כמה צעדים לזוז בכיוון הזה */
  count: number;
  /** מספר השורה בקוד של הילד, מתחיל מ־1 */
  line: number;
};

/** שגיאה אחת: כיוון שהילד כתב, ואחריו חסר מספר */
export type ParseError = {
  /** סוג השגיאה: תמיד "missing-number" */
  type: "missing-number";
  /** הכיוון שהילד כתב, ואחריו חסר מספר */
  word: string;
  /** מספר השורה בקוד של הילד, מתחיל מ־1 */
  line: number;
};

/** הארגז ש־parse מחזירה: הערימה הירוקה והערימה האדומה */
export type ParseResult = {
  /** הערימה הירוקה: הפעולות השלמות */
  moves: Move[];
  /** הערימה האדומה: השגיאות. אם היא ריקה, הקוד תקין */
  errors: ParseError[];
};

/** מקבלת טוקנים, ומחזירה ארגז: פעולות (moves) ושגיאות (errors) */
export function parse(tokens: Token[]): ParseResult {
  const moves: Move[] = []; // רשימת הפעולות שנמצאו
  const errors: ParseError[] = []; // רשימת השגיאות שנמצאו

  for (let i = 0; i < tokens.length; i++) {
    const token = tokens[i];
    if (token.type === "direction") {
      if (tokens[i + 1]?.type === "number" && token.line === tokens[i + 1].line ) {
        const move: Move = {
          type: "move", // סוג הפעולה: תמיד "move"
          direction: token.value as string, // הכיוון של התנועה (למעלה, למטה, ימינה, שמאלה)
          count: Number(tokens[i + 1].value), // מספר הצעדים לזוז בכיוון הזה
          line: token.line, // מספר השורה בקוד של הילד, מתחיל מ־1
        };
        moves.push(move);
      } else {
        const error: ParseError = {
          type: "missing-number", // סוג השגיאה: תמיד "missing-number"
          word: token.value as string, // הכיוון שהילד כתב, ואחריו חסר מספר
          line: token.line, // מספר השורה בקוד של הילד, מתחיל מ־1
        };
        errors.push(error);
      }
    }
  }
  return { moves, errors };
}
