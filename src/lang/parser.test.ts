import { test, expect } from "vitest";
import { parse } from "./parser";

// בדיקה של parse עם פקודה אחת בלבד, שמכילה כיוון ומספר צעדים.
// הפלט הצפוי הוא ארגז: פעולה אחת ב־moves, ובלי שגיאות.
test("parser: right 2 gives one move", () => {
  // הפקודה לבדיקה היא "ימינה 2", שמכילה כיוון ומספר צעדים.
  const tokens = [
    { type: "direction", value: "ימינה", line: 1 },
    { type: "number", value: 2, line: 1 },
  ];

  // פעולה אחת ב־moves, ו־errors ריקה כי לא חסר שום מספר
  const expected = {
    moves: [{ type: "move", direction: "ימינה", count: 2, line: 1 }],
    errors: [],
  };

  expect(parse(tokens)).toEqual(expected);
});

// בדיקה של parse עם שתי פקודות, כל אחת עם כיוון ומספר צעדים משלה.
// בודקת שהלולאה ממשיכה גם אחרי הפעולה הראשונה.
test("parser: two commands give two moves", () => {
  // הפקודות לבדיקה הן "ימינה 2" ו"למטה 3", כל אחת עם כיוון ומספר צעדים משלה.
  const tokens = [
    { type: "direction", value: "ימינה", line: 1 },
    { type: "number", value: 2, line: 1 },
    { type: "direction", value: "למטה", line: 2 },
    { type: "number", value: 3, line: 2 },
  ];

  // שתי פעולות ב־moves, ו־errors ריקה
  const expected = {
    moves: [
      { type: "move", direction: "ימינה", count: 2, line: 1 },
      { type: "move", direction: "למטה", count: 3, line: 2 },
    ],
    errors: [],
  };

  // מפעילים את parse על הטוקנים, ומשווים לארגז הצפוי
  expect(parse(tokens)).toEqual(expected);
});

// בדיקה של parse כשהילד שכח מספר: "ימינה" בשורה 1, ו"למטה 3" בשורה 2.
// בודקת ש־parse רושמת שגיאה, ולא מדלגת בשקט.
test("parser: missing number gives one error", () => {
  // הכרטיסים של הילד: ימינה בלי מספר, ואחריו למטה 3
  const tokens = [
    { type: "direction", value: "ימינה", line: 1 },
    { type: "direction", value: "למטה", line: 2 },
    { type: "number", value: 3, line: 2 },
  ];

  // פעולה אחת ב־moves, ושגיאה אחת ב־errors
  const expected = {
    moves: [{ type: "move", direction: "למטה", count: 3, line: 2 }],
    errors: [{ type: "missing-number", word: "ימינה", line: 1 }],
  };

  expect(parse(tokens)).toEqual(expected);
});

// הילד כתב "ימינה" בשורה 1, ואת המספר 3 לבד בשורה 2.
// כל פקודה בשורה משלה, ולכן מצפים לשגיאה על שורה 1, בלי פעולות.
test("parser: number on the next line gives an error", () => {
  const tokens = [
    { type: "direction", value: "ימינה", line: 1 },
    { type: "number", value: 3, line: 2 },
  ];

  const expected = {
    moves: [],
    errors: [{ type: "missing-number", word: "ימינה", line: 1 }],
  };

  expect(parse(tokens)).toEqual(expected);
});

// הילד טעה בכתיב וכתב "ימנה". parse לא מנחשת למה הוא התכוון,
// אלא רושמת שגיאה עם המילה בדיוק כמו שהוא כתב אותה.
test("parser: unknown word gives an error", () => {
  const tokens = [
    { type: "unknown", value: "ימנה", line: 1 },
    { type: "number", value: 2, line: 1 },
  ];

  const expected = {
    moves: [], // ← חור 3
    errors: [{ type: "unknown-word", word: "ימנה", line: 1 }], // ← חור 4
  };

  expect(parse(tokens)).toEqual(expected);
});

// הילד כתב "למטה 2 ימינה 3" בשורה אחת.
//  אנחנו רוצים שכל פקודה תהיה בשורה משלה, ולכן מצפים לשגיאה על הפקודה השנייה.
test("parser: two commands on one line give an error", () => {
  const tokens = [
    { type: "direction", value: "למטה", line: 1 },
    { type: "number", value: 2, line: 1 },
    { type: "direction", value: "ימינה", line: 1 },
    { type: "number", value: 3, line: 1 },
  ];

  const expected = {
    moves: [{ type: "move", direction: "למטה", count: 2, line: 1 }],
    errors: [{ type: "two-commands", word: "ימינה", line: 1 }],
  };

  expect(parse(tokens)).toEqual(expected);
});
