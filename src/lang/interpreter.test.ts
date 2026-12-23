import { describe, it, expect } from "vitest";
import { run } from "./interpreter";

// ==========================================================
// בדיקות למפרש
// כל בדיקה נותנת למפרש כרטיסים שכתבנו ביד,
// ובודקת שהוא מחזיר את רשימת הצעדים הנכונה.
// כל בדיקה בנויה משלושה חלקים: מכינים, מפעילים, משווים
// ==========================================================

// קבוצה של כל הבדיקות של המפרש
describe("interpreter", () => {
  it("right 1 moves Robi one cell", () => {
    // מכינים: הכרטיסים של "ימינה 1"
    const tokens = [
      { type: "direction", value: "ימינה", line: 1 },
      { type: "number", value: 1, line: 1 },
    ];

    // מפעילים את המפרש, ומשווים: מצפים לצעד אחד, לעמודה 1
    expect(run(tokens)).toEqual([{ row: 0, col: 1 }]);
  });

  // למטה משנה רק את השורה, ונרשם צעד על כל משבצת
  it("down 2 moves Robi two cells down", () => {
    const tokens = [
      { type: "direction", value: "למטה", line: 1 },
      { type: "number", value: 2, line: 1 },
    ];

    expect(run(tokens)).toEqual([
      { row: 1, col: 0 },
      { row: 2, col: 0 },
    ]);
  });

  // שתי פקודות: רובי הולך ימינה ואז חוזר צעד אחד
  it("right 2 then left 1", () => {
    const tokens = [
      { type: "direction", value: "ימינה", line: 1 },
      { type: "number", value: 2, line: 1 },
      { type: "direction", value: "שמאלה", line: 2 },
      { type: "number", value: 1, line: 2 },
    ];

    expect(run(tokens)).toEqual([
      { row: 0, col: 1 },
      { row: 0, col: 2 },
      { row: 0, col: 1 },
    ]);
  });

  // למטה ואז למעלה: רובי חוזר לנקודת ההתחלה
  it("down 1 then up 1", () => {
    const tokens = [
      { type: "direction", value: "למטה", line: 1 },
      { type: "number", value: 1, line: 1 },
      { type: "direction", value: "למעלה", line: 2 },
      { type: "number", value: 1, line: 2 },
    ];

    expect(run(tokens)).toEqual([
      { row: 1, col: 0 },
      { row: 0, col: 0 },
    ]);
  });

  // שמאלה מהפינה יוצא מהלוח: עוצרים מיד, השקית ריקה
  it("stops at the board edge", () => {
    const tokens = [
      { type: "direction", value: "שמאלה", line: 1 },
      { type: "number", value: 1, line: 1 },
      { type: "direction", value: "ימינה", line: 2 },
      { type: "number", value: 2, line: 2 },
    ];

    expect(run(tokens)).toEqual([]);
  });

  // ימינה 5: עמודה 5 מחוץ ללוח, אז נרשמים רק 4 צעדים
  it("right 5 stops at the right edge", () => {
    const tokens = [
      { type: "direction", value: "ימינה", line: 1 },
      { type: "number", value: 5, line: 1 },
    ];

    expect(run(tokens)).toEqual([
      { row: 0, col: 1 },
      { row: 0, col: 2 },
      { row: 0, col: 3 },
      { row: 0, col: 4 },
    ]);
  });
});
