import {render, screen} from '@testing-library/react';
import {BeforeAfter} from '@/components/ui/BeforeAfter';

const props = {
  before: '/before.jpg',
  after: '/after.jpg',
  altBefore: 'Dirty window',
  altAfter: 'Clean window',
};

test('renders both images', () => {
  render(<BeforeAfter {...props} />);
  expect(screen.getByAltText('Dirty window')).toBeInTheDocument();
  expect(screen.getByAltText('Clean window')).toBeInTheDocument();
});

test('handle starts at 50%', () => {
  const {container} = render(<BeforeAfter {...props} />);
  const handle = container.querySelector('[data-handle]') as HTMLElement;
  expect(handle).toBeInTheDocument();
  expect(handle.style.left).toBe('50%');
});
