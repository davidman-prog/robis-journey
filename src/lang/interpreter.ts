// ==========================================================
// המפרש (השף)
// מקבל את רשימת הפעולות ממנתח הדקדוק (parse),
// ומחזיר רשימת צעדים: איפה רובי עומד אחרי כל צעד.
// המפרש לא מזיז את רובי על המסך. הוא רק כותב רשימה.
// בגלל זה אפשר לבדוק אותו בלי דפדפן.
// ==========================================================

// מביאים את התבנית של פעולה (Move) ממנתח הדקדוק
import type { Move } from "./parser";

/** צעד אחד: איפה רובי עומד אחרי שזז משבצת אחת */
export type Step = {
  /** מספר השורה בלוח, מלמעלה, מתחיל מ־0 */
  row: number;
  /** מספר העמודה בלוח, משמאל, מתחיל מ־0 */
  col: number;
};

export type RunResult = {
  steps: Step[];
  outcome: "stuck" | "finished" | "success" | "missing-star";
};

/** מקבלת פעולות וקירות, ומחזירה רשימת צעדים. עוצרת בקיר או בקצה הלוח */
export function run(
  moves: Move[],
  walls: Step[] = [],
  home?: Step,
  stars: Step[] = [],
): RunResult {
  // נקודת ההתחלה של רובי: הפינה השמאלית העליונה
  // let ולא const, כי המיקום משתנה כשרובי זז
  let row = 0;
  let col = 0;

  // שקית ריקה לצעדים
  // נוצרת לפני הלולאה, כדי שלא תתרוקן בכל סיבוב
  const steps: Step[] = [];

  // עוברים על הפעולות אחת אחת. i הוא המקום של הפעולה ברשימה
  for (let i = 0; i < moves.length; i++) {
    const move = moves[i];

    // לוקחים מהפעולה את מספר הצעדים
    const count = move.count;

    // כמה השורה והעמודה משתנות בכל צעד. מתחילים ב-0, ומשנים לפי הכיוון
    let rowChange = 0; // כמה השורה משתנה בכל צעד
    let colChange = 0; // כמה העמודה משתנה בכל צעד

    if (move.direction === "ימינה") colChange = 1;
    else if (move.direction === "שמאלה") colChange = -1;
    else if (move.direction === "למעלה") rowChange = -1;
    else if (move.direction === "למטה") rowChange = 1;

    // זזים משבצת אחת לפי השינוי
    for (let k = 0; k < count; k++) {
      // זזים משבצת אחת בכיוון שנבחר
      col = col + colChange;
      row = row + rowChange;

      // אם רובי יצא מהלוח, עוצרים כאן ולא ממשיכים
      if (row < 0 || row > 4 || col < 0 || col > 4) {
        return { steps: steps, outcome: "stuck" }; // מחזירים את כל הצעדים עד עכשיו, בלי להוסיף את הצעד האחרון
      }

      // עוברים על כל הקירות. אם יש קיר במקום החדש, עוצרים
      for (let w = 0; w < walls.length; w++) {
        if (walls[w].row === row && walls[w].col === col) {
          return { steps: steps, outcome: "stuck" };
        }
      }

      // רושמים את המקום החדש כצעד, בסוף השקית
      steps.push({ row: row, col: col });
    }
  }

  // כל הפקודות נגמרו. אם רובי עומד בדיוק בבית, הוא הצליח
  if (home?.row === row && home?.col === col) {
    // עוברים על כל הכוכבים, ומחפשים כל אחד ברשימת הצעדים
    for (let s = 0; s < stars.length; s++) {
      let found = false; // הפתק בהתחלה

      for (let k = 0; k < steps.length; k++) {
        // האם הצעד הזה נמצא בדיוק על הכוכב?
        if (steps[k].row === stars[s].row && steps[k].col === stars[s].col) {

          found = true; 
        }
      }

      // עברנו על כל הצעדים. אם הפתק לא השתנה, הכוכב פוספס
      if (found === false) {
        return { steps: steps, outcome: "missing-star" }; // חור 4
      }
    }
    return { steps: steps, outcome: "success" };
  }

  // מחזירים את כל הצעדים, אחרי שכל הפעולות בוצעו
  return { steps: steps, outcome: "finished" };
}
