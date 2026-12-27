import { directions, keywords } from "./words";
// מנתח המילים: הופך את הטקסט שהילד כתב לרשימה של מילים מסומנות

/** תבנית (טופס ריק) של מילה אחת */
export type Token = {
  /** סוג המילה: "number", "direction", "keyword" או "unknown" */
  type: string;
  /** המילה עצמה: טקסט, או מספר אם type הוא "number" */
  value: string | number;
  /** מספר השורה בקוד של הילד, מתחיל מ־1 */
  line: number;
};

/** מקבלת את הטקסט שהילד כתב, ומחזירה רשימה של טוקנים */
export function tokenize(text: string): Token[] {
  // חותכים את הטקסט לשורות, לפי מעבר שורה, מה יוצא? רשימה של שורות
  const lines = text.split("\n");

  // שקית ריקה למילים. יוצרים אותה לפני הלולאה, כדי שלא תתרוקן בכל סיבוב
  const tokens: Token[] = [];

  // עוברים על כל השורות. i הוא מספר השורה, ומתחיל מ־0
  for (let i = 0; i < lines.length; i++) {
    const line = lines[i];

    //  חותכים את השורה למילים, לפי רווח מה יוצא? רשימה של מילים
    const words = line.split(" ");

    // עוברים על כל המילים בשורה
    for (let j = 0; j < words.length; j++) {
      const word = words[j];

      // שני רווחים צמודים יוצרים מילה ריקה, ומדלגים עליה
      if (word === "") continue;

      // מנסים להפוך את המילה למספר. אם היא לא מספר, יוצא NaN
      const num = Number(word);

      if (!Number.isNaN(num)) {
        // זה מספר: שומרים אותו כמספר
        tokens.push({
          type: "number",
          value: num,
          line: i + 1, // הילד סופר שורות מ-1, והלולאה מ-0
        });
      } else {
        if (directions.includes(word)) {
          // המילה ברשימת הכיוונים
          tokens.push({
            type: "direction",
            value: word,
            line: i + 1,
          });
        } else if (keywords.includes(word)) {
          // המילה ברשימת מילות המפתח
          tokens.push({
            type: "keyword",
            value: word,
            line: i + 1,
          });
        } else {
          // המילה לא באף רשימה: מילה לא מוכרת (רמה 1 של המגיה תטפל בה)
          tokens.push({
            type: "unknown",
            value: word,
            line: i + 1,
          });
        }
      }
    }
  }

  // מחזירים את כל המילים
  return tokens;
}
