import { test, expect } from 'vitest';
import { parse } from './parser';

// בדיקה של הפונקציה parse עם פקודה אחת בלבד. הפלט הצפוי הוא מערך עם אובייקט Move אחד, שמייצג את הפקודה שניתנה.
test('parser: right 2 gives one move', () => {
  const tokens = [
    { type: 'direction', value: 'ימינה', line: 1 },
    { type: 'number', value: 2, line: 1 }
  ];

  const expected = [
    { type: 'move', direction: 'ימינה', count: 2, line: 1 }
  ];

  expect( parse( tokens ) ).toEqual( expected );
});

//בדיקה של הפונקציה parse עם שני פקודות שונות, כל אחת עם כיוון ומספר צעדים משלה. הפלט הצפוי הוא מערך של שני אובייקטי Move, כל אחד מהם מייצג את הפקודה המתאימה.
test('parser: two commands give two moves', () => {
  const tokens = [
    { type: 'direction', value: 'ימינה', line: 1 },
    { type: 'number', value: 2, line: 1 },
    { type: 'direction', value: 'למטה', line: 2 },
    { type: 'number', value: 3, line: 2 }
  ];

  const expected = [
    { type: 'move', direction: 'ימינה', count: 2, line: 1 },
    { type: 'move', direction: 'למטה', count: 3, line: 2 }
  ];

  expect( parse( tokens ) ).toEqual( expected );
});