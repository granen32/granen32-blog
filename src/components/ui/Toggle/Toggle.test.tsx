import { fireEvent, render, screen } from '@testing-library/react';

import { Toggle } from './index';

import { ColorVariant, CommonSize } from '@/constant/ui/common';

describe('Toggle', () => {
  it('renders correctly', () => {
    render(<Toggle label='Test Toggle' />);
    expect(screen.getByRole('switch')).toBeInTheDocument();
    expect(screen.getByText('Test Toggle')).toBeInTheDocument();
  });

  it('toggles when clicked', () => {
    const handleChange = jest.fn();
    render(<Toggle onChange={handleChange} />);

    const toggle = screen.getByRole('switch');
    fireEvent.click(toggle);

    expect(handleChange).toHaveBeenCalledWith(true);
  });

  it('respects controlled state', () => {
    const handleChange = jest.fn();
    render(<Toggle checked={true} onChange={handleChange} />);

    const toggle = screen.getByRole('switch');
    expect(toggle).toHaveAttribute('aria-checked', 'true');

    fireEvent.click(toggle);
    expect(handleChange).toHaveBeenCalledWith(false);
  });

  it('respects uncontrolled state', () => {
    render(<Toggle defaultChecked={true} />);

    const toggle = screen.getByRole('switch');
    expect(toggle).toHaveAttribute('aria-checked', 'true');
  });

  it('is disabled when disabled prop is true', () => {
    const handleChange = jest.fn();
    render(<Toggle disabled={true} onChange={handleChange} />);

    const toggle = screen.getByRole('switch');
    expect(toggle).toBeDisabled();

    fireEvent.click(toggle);
    expect(handleChange).not.toHaveBeenCalled();
  });

  it('responds to keyboard events', () => {
    const handleChange = jest.fn();
    render(<Toggle onChange={handleChange} />);

    const toggle = screen.getByRole('switch');
    fireEvent.keyDown(toggle, { key: ' ' });

    expect(handleChange).toHaveBeenCalledWith(true);
  });

  it('renders helper text when provided', () => {
    render(<Toggle helperText='This is helper text' />);
    expect(screen.getByText('This is helper text')).toBeInTheDocument();
  });

  it('applies correct size classes', () => {
    const { rerender } = render(<Toggle size={CommonSize.SMALL} />);
    expect(screen.getByRole('switch')).toHaveClass('w-8', 'h-4');

    rerender(<Toggle size={CommonSize.MEDIUM} />);
    expect(screen.getByRole('switch')).toHaveClass('w-11', 'h-6');

    rerender(<Toggle size={CommonSize.LARGE} />);
    expect(screen.getByRole('switch')).toHaveClass('w-14', 'h-7');
  });

  it('applies correct variant classes', () => {
    const { rerender } = render(
      <Toggle variant={ColorVariant.SUCCESS} checked />
    );
    expect(screen.getByRole('switch')).toHaveClass('bg-green-600');

    rerender(<Toggle variant={ColorVariant.WARNING} checked />);
    expect(screen.getByRole('switch')).toHaveClass('bg-yellow-600');

    rerender(<Toggle variant={ColorVariant.ERROR} checked />);
    expect(screen.getByRole('switch')).toHaveClass('bg-red-600');
  });
});
