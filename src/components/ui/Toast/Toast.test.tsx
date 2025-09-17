import '@testing-library/jest-dom';
import { fireEvent, render, screen, waitFor } from '@testing-library/react';

import Toast from './Toast';
import { ToastProvider, useToast } from './ToastProvider';

// Toast 액션을 테스트하기 위한 테스트 컴포넌트
const TestComponent = () => {
  const { addToast, clearAllToasts } = useToast();

  return (
    <div>
      <button
        onClick={() =>
          addToast({
            message: 'Success message',
            title: 'Success',
            type: 'success',
          })
        }
        data-testid='success-btn'
      >
        Show Success
      </button>
      <button
        onClick={() =>
          addToast({ message: 'Error message', title: 'Error', type: 'error' })
        }
        data-testid='error-btn'
      >
        Show Error
      </button>
      <button
        onClick={() =>
          addToast({
            message: 'Warning message',
            title: 'Warning',
            type: 'warning',
          })
        }
        data-testid='warning-btn'
      >
        Show Warning
      </button>
      <button
        onClick={() =>
          addToast({ message: 'Info message', title: 'Info', type: 'info' })
        }
        data-testid='info-btn'
      >
        Show Info
      </button>
      <button
        onClick={() =>
          addToast({
            message: 'Custom message',
            title: 'Custom',
            type: 'default',
          })
        }
        data-testid='custom-btn'
      >
        Show Custom
      </button>
      <button onClick={clearAllToasts} data-testid='clear-btn'>
        Clear All
      </button>
    </div>
  );
};

describe('Toast Component', () => {
  it('renders toast with title and message', () => {
    render(
      <Toast
        id='test-toast'
        title='Test Title'
        message='Test message'
        type='success'
      />
    );

    expect(screen.getByText('Test Title')).toBeInTheDocument();
    expect(screen.getByText('Test message')).toBeInTheDocument();
  });

  it('renders toast without title', () => {
    render(<Toast id='test-toast' message='Test message' type='success' />);

    expect(screen.getByText('Test message')).toBeInTheDocument();
    expect(screen.queryByText('Test Title')).not.toBeInTheDocument();
  });

  it('renders close button when showCloseButton is true', () => {
    render(
      <Toast id='test-toast' message='Test message' showCloseButton={true} />
    );

    expect(screen.getByLabelText('Close toast')).toBeInTheDocument();
  });

  it('does not render close button when showCloseButton is false', () => {
    render(
      <Toast id='test-toast' message='Test message' showCloseButton={false} />
    );

    expect(screen.queryByLabelText('Close toast')).not.toBeInTheDocument();
  });

  it('calls onClose when close button is clicked', () => {
    const mockOnClose = jest.fn();
    render(
      <Toast id='test-toast' message='Test message' onClose={mockOnClose} />
    );

    fireEvent.click(screen.getByLabelText('Close toast'));
    expect(mockOnClose).toHaveBeenCalledWith('test-toast');
  });

  it('applies correct classes for different types', () => {
    const { rerender } = render(
      <Toast id='test-toast' message='Test message' type='success' />
    );

    const toastElement = screen.getByText('Test message').closest('div');
    expect(toastElement).toHaveClass(
      'bg-bg-success',
      'border-success',
      'text-success'
    );

    rerender(<Toast id='test-toast' message='Test message' type='error' />);

    expect(toastElement).toHaveClass(
      'bg-bg-danger',
      'border-danger',
      'text-danger'
    );
  });
});

describe('ToastProvider and useToast', () => {
  it('adds and displays toast when success button is clicked', async () => {
    render(
      <ToastProvider>
        <TestComponent />
      </ToastProvider>
    );

    fireEvent.click(screen.getByTestId('success-btn'));

    await waitFor(() => {
      expect(screen.getByText('Success message')).toBeInTheDocument();
      expect(screen.getByText('Success')).toBeInTheDocument();
    });
  });

  it('adds and displays toast when error button is clicked', async () => {
    render(
      <ToastProvider>
        <TestComponent />
      </ToastProvider>
    );

    fireEvent.click(screen.getByTestId('error-btn'));

    await waitFor(() => {
      expect(screen.getByText('Error message')).toBeInTheDocument();
      expect(screen.getByText('Error')).toBeInTheDocument();
    });
  });

  it('adds and displays toast when warning button is clicked', async () => {
    render(
      <ToastProvider>
        <TestComponent />
      </ToastProvider>
    );

    fireEvent.click(screen.getByTestId('warning-btn'));

    await waitFor(() => {
      expect(screen.getByText('Warning message')).toBeInTheDocument();
      expect(screen.getByText('Warning')).toBeInTheDocument();
    });
  });

  it('adds and displays toast when info button is clicked', async () => {
    render(
      <ToastProvider>
        <TestComponent />
      </ToastProvider>
    );

    fireEvent.click(screen.getByTestId('info-btn'));

    await waitFor(() => {
      expect(screen.getByText('Info message')).toBeInTheDocument();
      expect(screen.getByText('Info')).toBeInTheDocument();
    });
  });

  it('adds and displays toast when custom button is clicked', async () => {
    render(
      <ToastProvider>
        <TestComponent />
      </ToastProvider>
    );

    fireEvent.click(screen.getByTestId('custom-btn'));

    await waitFor(() => {
      expect(screen.getByText('Custom message')).toBeInTheDocument();
      expect(screen.getByText('Custom')).toBeInTheDocument();
    });
  });

  it('clears all toasts when clearAllToasts is called', async () => {
    render(
      <ToastProvider>
        <TestComponent />
      </ToastProvider>
    );

    // Add multiple toasts
    fireEvent.click(screen.getByTestId('success-btn'));
    fireEvent.click(screen.getByTestId('error-btn'));

    await waitFor(() => {
      expect(screen.getByText('Success message')).toBeInTheDocument();
      expect(screen.getByText('Error message')).toBeInTheDocument();
    });

    // Clear all toasts
    fireEvent.click(screen.getByTestId('clear-btn'));

    await waitFor(() => {
      expect(screen.queryByText('Success message')).not.toBeInTheDocument();
      expect(screen.queryByText('Error message')).not.toBeInTheDocument();
    });
  });

  it('auto-removes toast after duration', async () => {
    jest.useFakeTimers();

    render(
      <ToastProvider>
        <TestComponent />
      </ToastProvider>
    );

    fireEvent.click(screen.getByTestId('success-btn'));

    await waitFor(() => {
      expect(screen.getByText('Success message')).toBeInTheDocument();
    });

    // Fast-forward time by 5 seconds (default duration)
    jest.advanceTimersByTime(5000);

    await waitFor(() => {
      expect(screen.queryByText('Success message')).not.toBeInTheDocument();
    });

    jest.useRealTimers();
  });
});

describe('ToastProvider error handling', () => {
  it('throws error when useToast is used outside ToastProvider', () => {
    // Suppress console.error for this test
    const consoleSpy = jest
      .spyOn(console, 'error')
      .mockImplementation(() => {});

    expect(() => {
      render(<TestComponent />);
    }).toThrow('useToast must be used within a ToastProvider');

    consoleSpy.mockRestore();
  });
});
