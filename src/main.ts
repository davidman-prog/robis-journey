// ==========================================================
// הקובץ הראשי (המלצר)
// בונה את הדף, תופס את הכפתור, התיבה והמשבצות,
// וכשלוחצים על הכפתור: טקסט, מילים, צעדים, ורובי זז
// ==========================================================

// מביאים את קובץ העיצוב
import './style.css'
// מביאים את מנתח המילים (הסו-שף)
import { tokenize } from './lang/lexer'
// מביאים את המפרש (השף)
import { run } from './lang/interpreter'

// ----------------------------------------------------------
// חלק 1: תולים את הדף בתוך המסגרת app שב-index.html
// מה שבין הגרשיים ההפוכים הוא HTML, כלומר מה שרואים על המסך:
// כותרת, לוח של 5 משבצות (רובי בראשונה), תיבה לקוד וכפתור
// ----------------------------------------------------------
document.querySelector<HTMLDivElement>('#app')!.innerHTML = `
<h1>המסע של רובי</h1>
<div id="board">
  <div class="cell">🤖</div>
  <div class="cell"></div>
  <div class="cell"></div>
  <div class="cell"></div>
  <div class="cell"></div>
</div>

<textarea id="code"></textarea>
<button id="run-button">הפעל</button>
`

// ----------------------------------------------------------
// חלק 2: תופסים ביד את מה שצריך מהדף
// סימן הקריאה בסוף אומר: אני מבטיח שזה קיים
// ----------------------------------------------------------

// הכפתור הפעל
const button = document.querySelector<HTMLButtonElement>('#run-button')!
// התיבה שבה הילד כותב קוד
const codeBox = document.querySelector<HTMLTextAreaElement>('#code')!
// כל המשבצות, כרשימה. מקום 0 הוא המשבצת השמאלית
const cells = document.querySelectorAll<HTMLDivElement>('.cell')

// ----------------------------------------------------------
// חלק 3: הפעמון. הקוד בפנים רץ רק כשלוחצים על הכפתור
// ----------------------------------------------------------
button.addEventListener('click', () => {
  // הטקסט שהילד כתב הופך לרשימת מילים
  const tokens = tokenize(codeBox.value)
  // רשימת המילים הופכת לרשימת צעדים
  const steps = run(tokens)

  // הצעד האחרון הוא המקום שבו רובי מסיים
  // אם אין צעדים בכלל, רובי בנקודת ההתחלה
  const last = steps[steps.length - 1] ?? { row: 0, col: 0 };

  // אם הצעד האחרון מחוץ ללוח, רובי לא זז, ויוצאים
  // יוצאים לפני הניקוי, כדי שרובי לא יימחק
  if (!last || last.col < 0 || last.col >= cells.length) return;

  // מרוקנים את כל המשבצות, כדי שלא יהיו שני רובים
  for (let i = 0; i < cells.length; i++) {
    cells[i].textContent = ''
  }

  // שמים את רובי במשבצת של הצעד האחרון
  cells[last.col].textContent = '🤖'
})