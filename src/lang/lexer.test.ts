import { test, expect } from 'vitest';
import { tokenize } from './lexer';

test('lexer: right 1 gives two tokens', () => {
  const expected = [
    { type: 'direction', value: 'ימינה', line: 1 },
    { type: 'number', value: 1, line: 1 }               
  ];

  expect( tokenize( 'ימינה 1' ) ).toEqual( expected );
});

test('lexer: keywords are recognized', () => {
  const expected = [
    { type: 'keyword', value: 'חזור', line: 1 },
    { type: 'number', value: 4, line: 1 },
    { type: 'keyword', value: 'פעמים', line: 1 }
  ];

  expect( tokenize('חזור 4 פעמים') ).toEqual( expected );
});