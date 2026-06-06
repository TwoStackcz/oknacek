import {render, screen} from '@testing-library/react';
import {HustleProgressBar} from '@/components/ui/HustleProgressBar';

// Mock framer-motion
vi.mock('framer-motion', () => ({
  useScroll: () => ({scrollYProgress: {get: () => 0}}),
  useTransform: (_val: unknown, _from: number[], _to: unknown[]) => 0,
  motion: {
    div: ({children, ...props}: React.HTMLAttributes<HTMLDivElement> & {style?: React.CSSProperties}) => <div {...props}>{children}</div>,
    span: ({children, ...props}: React.HTMLAttributes<HTMLSpanElement> & {style?: React.CSSProperties}) => <span {...props}>{children}</span>,
  },
}));

test('renders progress bar with role', () => {
  render(<HustleProgressBar />);
  expect(screen.getByRole('progressbar')).toBeInTheDocument();
});

test('renders first stage label', () => {
  render(<HustleProgressBar />);
  expect(screen.getByText('[SCOPE]')).toBeInTheDocument();
});
