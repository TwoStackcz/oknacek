import {readFileSync} from 'fs';
import {join} from 'path';

const css = readFileSync(join(process.cwd(), 'app/globals.css'), 'utf-8');

test('design token --color-glass is defined', () => {
  expect(css).toContain('--color-glass');
  expect(css).toContain('#F8FAFC');
});

test('design token --color-ink is defined', () => {
  expect(css).toContain('--color-ink');
  expect(css).toContain('#111111');
});

test('design token --color-hustle is defined', () => {
  expect(css).toContain('--color-hustle');
  expect(css).toContain('#FF6B00');
});

test('design token --color-sky is defined', () => {
  expect(css).toContain('--color-sky');
  expect(css).toContain('#38BDF8');
});

test('design token --color-mint is defined', () => {
  expect(css).toContain('--color-mint');
  expect(css).toContain('#7CFFCB');
});

test('design token --color-yolk is defined', () => {
  expect(css).toContain('--color-yolk');
  expect(css).toContain('#FFE45E');
});

test('design token --color-bubble is defined', () => {
  expect(css).toContain('--color-bubble');
  expect(css).toContain('#FF8FD8');
});

test('Space Grotesk font is imported', () => {
  expect(css).toContain('Space+Grotesk');
});

test('DM Sans font is imported', () => {
  expect(css).toContain('DM+Sans');
});

test('JetBrains Mono font is imported', () => {
  expect(css).toContain('JetBrains+Mono');
});

test('sticker-card utility is defined', () => {
  expect(css).toContain('.sticker-card');
});

test('btn-chunky utility is defined', () => {
  expect(css).toContain('.btn-chunky');
});
