import {render, screen} from '@testing-library/react';
import {HustleProgressBar} from '@/components/ui/HustleProgressBar';

// Mock framer-motion
vi.mock('framer-motion', () => ({
  useScroll: () => ({scrollYProgress: {get: () => 0}}),
  motion: {
    div: ({children, ...props}: React.HTMLAttributes<HTMLDivElement> & {style?: React.CSSProperties}) => <div {...props}>{children}</div>,
  },
}));

test('renders progress bar with role', () => {
  render(<HustleProgressBar />);
  expect(screen.getByRole('progressbar')).toBeInTheDocument();
});

test('progress bar fixed to top of viewport', () => {
  render(<HustleProgressBar />);
  const bar = screen.getByRole('progressbar');
  expect(bar).toHaveClass('fixed');
  expect(bar).toHaveClass('top-0');
});
