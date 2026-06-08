import {render} from '@testing-library/react';
import {DirtyScrollOverlay} from '@/components/ui/DirtyScrollOverlay';

vi.mock('framer-motion', () => ({
  useScroll: () => ({scrollYProgress: {get: () => 0}}),
  useTransform: (_val: unknown, _from: number[], _to: number[]) => 0.16,
  motion: {
    div: ({children, style, ...props}: React.HTMLAttributes<HTMLDivElement> & {style?: React.CSSProperties}) =>
      <div {...props} style={style}>{children}</div>,
  },
}));

test('renders a soap-tint overlay layer', () => {
  const {container} = render(<DirtyScrollOverlay />);
  const overlay = container.firstChild as HTMLElement;
  expect(overlay).toBeInTheDocument();
  expect(overlay.style.background).toContain('radial-gradient');
});

test('has aria-hidden', () => {
  const {container} = render(<DirtyScrollOverlay />);
  const overlay = container.firstChild as HTMLElement;
  expect(overlay).toHaveAttribute('aria-hidden', 'true');
});
