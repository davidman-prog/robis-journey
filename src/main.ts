// ==========================================================
// הקובץ הראשי (המלצר)
// בונה את הדף, תופס את הכפתור, התיבה והמשבצות,
// וכשלוחצים על הכפתור: טקסט, מילים, פעולות, צעדים, ורובי זז
// ==========================================================

// מביאים את קובץ העיצוב
import "./style.css";
// מביאים את מנתח המילים
import { tokenize } from "./lang/lexer";
// מביאים את המפרש
import { run, type Step } from "./lang/interpreter";
// מביאים את מנתח הדקדוק
import { parse } from "./lang/parser";

// ----------------------------------------------------------
// חלק 1: תולים את הדף בתוך המסגרת app שב-index.html
// מה שבין הגרשיים ההפוכים הוא HTML, כלומר מה שרואים על המסך:
// כותרת, לוח של 5 על 5 משבצות (רובי בראשונה), תיבה לקוד, מקום להודעות וכפתור
// ----------------------------------------------------------
document.querySelector<HTMLDivElement>("#app")!.innerHTML = `
<h1>המסע של רובי</h1>
<div id="board">
  <div class="cell">🤖</div>
  <div class="cell"></div>
  <div class="cell"></div>
  <div class="cell"></div>
  <div class="cell"></div>

  <div class="cell"></div>
  <div class="cell"></div>
  <div class="cell"></div>
  <div class="cell"></div>
  <div class="cell"></div>
  
  <div class="cell"></div>
  <div class="cell"></div>
  <div class="cell"></div>
  <div class="cell"></div>
  <div class="cell"></div>

  <div class="cell"></div>
  <div class="cell"></div>
  <div class="cell"></div>
  <div class="cell"></div>
  <div class="cell"></div>

  <div class="cell"></div>
  <div class="cell"></div>
  <div class="cell"></div>
  <div class="cell"></div>
  <div class="cell"></div>
</div>

<textarea id="code" dir="rtl"></textarea>
<p id="message" dir="rtl"></p>
<button id="run-button">הפעל</button>
`;

// ----------------------------------------------------------
// חלק 2: תופסים ביד את מה שצריך מהדף
// סימן הקריאה בסוף אומר: אני מבטיח שזה קיים
// ----------------------------------------------------------

// הכפתור הפעל
const button = document.querySelector<HTMLButtonElement>("#run-button")!;
// התיבה שבה הילד כותב קוד
const codeBox = document.querySelector<HTMLTextAreaElement>("#code")!;
// המקום שבו מציגים הודעות לילד
const messageBox = document.querySelector<HTMLParagraphElement>("#message")!;
// כל המשבצות, כרשימה. מקום 0 הוא המשבצת השמאלית
const cells = document.querySelectorAll<HTMLDivElement>(".cell");

// הקירות על הלוח. בינתיים אחד, ובהמשך הם יגיעו מקובץ השלב
const walls = [{ row: 0, col: 2 }];

// הבית של רובי. בינתיים קבוע, ובהמשך הוא יגיע מקובץ השלב
const home = { row: 2, col: 3 };

// הכוכבים שרובי צריך לאסוף. בינתיים אחד, ובהמשך הם יגיעו מקובץ השלב
const stars = [{ row: 1, col: 1 }];

// מציירת את הלוח מחדש: מנקה הכול, מציירת קירות, ואז את רובי
function drawBoard(robiRow: number, robiCol: number, visited: Step[] = []) {
  for (let c = 0; c < cells.length; c++) {
    cells[c].textContent = "";
  }
  for (let w = 0; w < walls.length; w++) {
    cells[walls[w].row * 5 + walls[w].col].textContent = "🧱";
  }

    // עוברים על כל הכוכבים, ומציירים רק את מי שעוד לא נאסף
  for (let s = 0; s < stars.length; s++) {
    let collected = false; // הפתק: עוד לא נאסף

    for (let k = 0; k < visited.length; k++) {
      // האם רובי כבר עבר על הכוכב הזה?
      if (visited[k].row === stars[s].row && visited[k].col === stars[s].col) { // חור
        collected = true;
      }
    }

    if (collected === false) {
      cells[stars[s].row * 5 + stars[s].col].textContent = "⭐";
    }
  }

  cells[home.row * 5 + home.col].textContent = "🏠";
  cells[robiRow * 5 + robiCol].textContent = "🤖";
}

// ציור ראשון, כשהדף נפתח: רובי בפינה
drawBoard(0, 0);

// ----------------------------------------------------------
// חלק 3: הפעמון. הקוד בפנים רץ רק כשלוחצים על הכפתור
// ----------------------------------------------------------
button.addEventListener("click", () => {
  // הטקסט שהילד כתב בתיבה הופך לרשימת מילים
  const tokens = tokenize(codeBox.value);
  // parse מחזירה ארגז: פעולות (moves) ושגיאות (errors)
  const result = parse(tokens);

  // יש שגיאה? מראים לילד הודעה על השגיאה הראשונה, ויוצאים.
  // בגלל ה־return, רובי לא זז (כך כתוב באפיון)
  if (result.errors.length > 0) {
    const error = result.errors[0];
    if (error.type === "unknown-word") {
      messageBox.textContent = `בשורה ${error.line} אני לא מכיר את המילה "${error.word}". בדוק אם כתבת אותה נכון, אות אחרי אות.`;
    } else if (error.type === "two-commands") {
      messageBox.textContent = `בשורה ${error.line} כתבת שתי פקודות, אבל כל פקודה צריכה שורה משלה. תוריד את "${error.word}" לשורה הבאה, ואל תתבאס, אתה גאון!`;
    } else {
      messageBox.textContent = `בשורה ${error.line} כתבת "${error.word}", אבל לא כתבת כמה צעדים. נסה למשל: ${error.word} 2`;
    }
    return;
  }
  // אין שגיאה: מוחקים הודעה ישנה, אם נשארה מלחיצה קודמת
  messageBox.textContent = "";
  drawBoard(0, 0);

  // הפעולות הופכות לרשימת צעדים
  const runResult = run(result.moves, walls, home, stars);
  const steps = runResult.steps;

  // עוברים על כל הצעדים, אחד אחד
  for (let i = 0; i < steps.length; i++) {
    const step = steps[i];
    // לכל צעד מכוונים שעון, וכך רובי הולך צעד אחרי צעד
    setTimeout(
      () => {
        // אם הצעד הזה מחוץ ללוח, רובי לא זז, ויוצאים
        // יוצאים לפני הניקוי, כדי שרובי לא יימחק
        if (step.col < 0 || step.col >= 5 || step.row < 0 || step.row >= 5)
          return;

        // מציירים את הלוח מחדש, עם רובי במקום החדש
        drawBoard(step.row, step.col, steps.slice(0, i + 1));
      },
      (i + 1) * 400,
    );
  }

  if (runResult.outcome === "stuck") {
    setTimeout(
      () => {
        messageBox.textContent =
          "אופס! רובי נתקע ואין לו לאן ללכת. הוא מחכה לרעיון חדש ממך!";
      },
      (steps.length + 1) * 400,
    );
  }

  // אם רובי הגיע הביתה, חוגגים
  if (runResult.outcome === "success") {
    setTimeout(() => {
      messageBox.textContent = "🎉🎉🎉 וואוו בן אדם!! עשית את זה!! 🎉🎉🎉";
    }, steps.length * 400);
  }

  // אם הפקודות נגמרו ורובי לא בבית, מעודדים לנסות שוב
  if (runResult.outcome === "finished") {
    setTimeout(() => {
      messageBox.textContent =
        "רובי סיים את כל הפקודות, אבל עוד לא הגיע הביתה. תנסה שוב!";
    }, steps.length * 400);
  }

  // רובי בבית, אבל פספס כוכב
  if (runResult.outcome === "missing-star") {
    setTimeout(() => {
      messageBox.textContent =
        "הגעת הביתה, אבל לא אספת את כל הכוכבים. תנסה שוב, גאון!";
    }, steps.length * 400);
  }
});
