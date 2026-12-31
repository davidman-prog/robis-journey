import { describe, it, expect } from "vitest";
import { run } from "./interpreter";
import type { Move } from "./parser";

// ==========================================================
// בדיקות למפרש
// כל בדיקה נותנת למפרש פעולות שכתבנו ביד,
// ובודקת שהוא מחזיר את רשימת הצעדים הנכונה.
// כל בדיקה בנויה משלושה חלקים: מכינים, מפעילים, משווים
// ==========================================================

// קבוצה של כל הבדיקות של המפרש
describe("interpreter", () => {
  it("right 1 moves Robi one cell", () => {
    // מכינים: הפעולה של ימינה 1
    const moves: Move[] = [
      { type: "move", direction: "ימינה", count: 1, line: 1 },
    ];

    // מפעילים את המפרש, ומשווים: מצפים לצעד אחד, לעמודה 1
    expect(run(moves)).toEqual({
      steps: [{ row: 0, col: 1 }],
      outcome: "finished",
    });
  });

  // למטה משנה רק את השורה, ונרשם צעד על כל משבצת
  it("down 2 moves Robi two cells down", () => {
    const moves: Move[] = [
      { type: "move", direction: "למטה", count: 2, line: 1 },
    ];

    expect(run(moves)).toEqual({
      steps: [
        { row: 1, col: 0 },
        { row: 2, col: 0 },
      ],
      outcome: "finished",
    });
  });

  // שתי פקודות: רובי הולך ימינה ואז חוזר צעד אחד
  it("right 2 then left 1", () => {
    const moves: Move[] = [
      { type: "move", direction: "ימינה", count: 2, line: 1 },
      { type: "move", direction: "שמאלה", count: 1, line: 2 },
    ];

    expect(run(moves)).toEqual({
      steps: [
        { row: 0, col: 1 },
        { row: 0, col: 2 },
        { row: 0, col: 1 },
      ],
      outcome: "finished",
    });
  });

  // למטה ואז למעלה: רובי חוזר לנקודת ההתחלה
  it("down 1 then up 1", () => {
    const moves: Move[] = [
      { type: "move", direction: "למטה", count: 1, line: 1 },
      { type: "move", direction: "למעלה", count: 1, line: 2 },
    ];

    expect(run(moves)).toEqual({
      steps: [
        { row: 1, col: 0 },
        { row: 0, col: 0 },
      ],
      outcome: "finished",
    });
  });

  // שמאלה מהפינה יוצא מהלוח: עוצרים מיד, השקית ריקה
  it("stops at the board edge", () => {
    const moves: Move[] = [
      { type: "move", direction: "שמאלה", count: 1, line: 1 },
      { type: "move", direction: "ימינה", count: 2, line: 2 },
    ];

    expect(run(moves)).toEqual({
      steps: [],
      outcome: "stuck",
    });
  });

  // ימינה 5: עמודה 5 מחוץ ללוח, אז נרשמים רק 4 צעדים
  it("right 5 stops at the right edge", () => {
    const moves: Move[] = [
      { type: "move", direction: "ימינה", count: 5, line: 1 },
    ];

    expect(run(moves)).toEqual({
      steps: [
        { row: 0, col: 1 },
        { row: 0, col: 2 },
        { row: 0, col: 3 },
        { row: 0, col: 4 },
      ],
      outcome: "stuck",
    });
  });

  // רובי בעמודה 0, והקיר בעמודה 2: רובי עוצר לפני הקיר
  it("stops before a wall", () => {
    const moves: Move[] = [
      { type: "move", direction: "ימינה", count: 4, line: 1 },
    ];

    const walls = [{ row: 0, col: 2 }];

    expect(run(moves, walls)).toEqual({
      steps: [{ row: 0, col: 1 }],
      outcome: "stuck",
    });
  });

  // הבית בעמודה 3, ורובי מגיע אליו בדיוק
  it("reaches home", () => {
    const moves: Move[] = [
      { type: "move", direction: "ימינה", count: 3, line: 1 },
    ];

    const home = { row: 0, col: 3 };

    expect(run(moves, [], home)).toEqual({
      steps: [
        { row: 0, col: 1 },
        { row: 0, col: 2 },
        { row: 0, col: 3 },
      ],
      outcome: "success",
    });
  });

  // רובי עובר את הבית ולא נעצר בו, אז זו לא הצלחה
  it("passes home without stopping", () => {
    // מכינים: הילד כתב ימינה 4
    const moves: Move[] = [
      { type: "move", direction: "ימינה", count: 4, line: 1 },
    ];

    // הבית בעמודה 3, צעד אחד לפני המקום שבו רובי ייעצר
    const home = { row: 0, col: 3 };

    // מפעילים ומשווים
    expect(run(moves, [], home)).toEqual({
      steps: [
        { row: 0, col: 1 },
        { row: 0, col: 2 },
        { row: 0, col: 3 }, // כאן רובי עובר בבית, וממשיך
        { row: 0, col: 4 }, // הצעד הרביעי
      ],
      outcome: "finished", // הפקודות נגמרו, אבל רובי לא בבית
    });
  });

  // רובי הגיע הביתה, אבל לא עבר בכוכב, אז זו עוד לא הצלחה
  it("reaches home but misses a star", () => {
    const moves: Move[] = [
      { type: "move", direction: "ימינה", count: 3, line: 1 },
    ];

    const home = { row: 0, col: 3 };
    const stars = [{ row: 1, col: 1 }]; // חור 1

    expect(run(moves, [], home, stars)).toEqual({
      steps: [
        { row: 0, col: 1 },
        { row: 0, col: 2 },
        { row: 0, col: 3 },
      ],
      outcome: "missing-star", // חור 3
    });
  });

  
  // הכוכב באותה שורה, אבל אחרי הבית, ורובי לא הגיע אליו
  it("misses a star in the same row", () => {
    // הילד כתב: ימינה 3
    const moves: Move[] = [
      { type: "move", direction: "ימינה", count: 3, line: 1 },
    ];

    // הבית בעמודה 3, ושם רובי נעצר
    const home = { row: 0, col: 3 };

    // הכוכב באותה שורה של הבית, עמודה אחת אחריו
    const stars = [{ row: 0, col: 4 }]; 

    // מפעילים ומשווים
    expect(run(moves, [], home, stars)).toEqual({
      steps: [
        { row: 0, col: 1 },
        { row: 0, col: 2 },
        { row: 0, col: 3 }, // כאן רובי נעצר, לפני הכוכב
      ],
      outcome: "missing-star", // חור 3: רובי בבית, אבל הכוכב פוספס
    });
  });
});
