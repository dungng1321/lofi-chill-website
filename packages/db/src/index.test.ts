import { expect, test } from 'vitest';
import { toSearchText } from './index.ts';

test.each([
  ['Đêm Hà Nội', 'dem ha noi'],
  ['  Café — "Noir" (lofi) ', 'cafe noir lofi'],
  ['夜の雨 2', '夜の雨 2'],
  ['"*()', ''],
])('%s is searched as %s', (text, expected) => {
  expect(toSearchText(text)).toBe(expected);
});
