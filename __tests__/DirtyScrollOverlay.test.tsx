import {render} from '@testing-library/react';
import {DirtyScrollOverlay} from '@/components/ui/DirtyScrollOverlay';

vi.mock('framer-motion', () => ({
  useScroll: () => ({scrollYProgress: {get: () => 0}}),
  useTransform: (_val: unknown, _from: number[], _to: number[]) => 0.08,
  motion: {
    div: ({children, style, ...props}: React.HTMLAttributes<HTMLDivElement> & {style?: React.CSSProperties}) =>
      <div {...props} style={style}>{children}</div>,
  },
}));

test('renders SVG with noise filter', () => {
  const {container} = render(<DirtyScrollOverlay />);
  expect(container.querySelector('svg')).toBeInTheDocument();
  expect(container.querySelector('feTurbulence')).toBeInTheDocument();
});

test('has aria-hidden', () => {
  const {container} = render(<DirtyScrollOverlay />);
  const overlay = container.firstChild as HTMLElement;
  expect(overlay).toHaveAttribute('aria-hidden', 'true');
});
