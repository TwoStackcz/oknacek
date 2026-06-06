import {readFileSync} from 'fs';
import {join} from 'path';

const css = readFileSync(join(process.cwd(), 'app/globals.css'), 'utf-8');

test('design token --color-frame is defined', () => {
  expect(css).toContain('--color-frame');
  expect(css).toContain('#383E42');
});

test('design token --color-hustle is defined', () => {
  expect(css).toContain('--color-hustle');
  expect(css).toContain('#FF6B00');
});

test('design token --color-ink is defined', () => {
  expect(css).toContain('--color-ink');
  expect(css).toContain('#1A1A1A');
});

test('design token --color-glass is defined', () => {
  expect(css).toContain('--color-glass');
  expect(css).toContain('#FFFFFF');
});

test('design token --color-smudge is defined', () => {
  expect(css).toContain('--color-smudge');
  expect(css).toContain('#C8C8C8');
});

test('design token --color-concrete is defined', () => {
  expect(css).toContain('--color-concrete');
  expect(css).toContain('#F2F2F0');
});

test('Syne font is imported', () => {
  expect(css).toContain('Syne');
});

test('JetBrains Mono font is imported', () => {
  expect(css).toContain('JetBrains+Mono');
});

test('Inter font is imported', () => {
  expect(css).toContain('Inter');
});
