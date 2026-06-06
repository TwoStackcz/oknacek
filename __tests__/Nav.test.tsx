import {render, screen} from '@testing-library/react';
import {Nav} from '@/components/ui/Nav';

vi.mock('next-intl', () => ({
  useTranslations: () => (key: string) => key,
}));

vi.mock('next-intl/navigation', () => ({
  useRouter: () => ({replace: vi.fn()}),
  usePathname: () => '/',
}));

vi.mock('next/link', () => ({
  default: ({children, href}: {children: React.ReactNode; href: string}) =>
    <a href={href}>{children}</a>,
}));

test('renders brand name', () => {
  render(<Nav locale="cs" />);
  expect(screen.getByText('OKŇÁČEK')).toBeInTheDocument();
});

test('renders locale switcher with CS and EN', () => {
  render(<Nav locale="cs" />);
  expect(screen.getByText('CS')).toBeInTheDocument();
  expect(screen.getByText('EN')).toBeInTheDocument();
});

test('active locale is bold', () => {
  render(<Nav locale="cs" />);
  const csBtn = screen.getByText('CS');
  expect(csBtn).toHaveClass('font-bold');
});
