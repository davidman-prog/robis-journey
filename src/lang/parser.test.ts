import { test, expect } from 'vitest';
import { parse } from './parser';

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