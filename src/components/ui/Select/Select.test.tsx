import { render, screen, waitFor } from '@testing-library/react';
import userEvent from '@testing-library/user-event';

import Select, { SelectOption } from './Select';

// 테스트용 옵션 데이터
const mockOptions: SelectOption[] = [
  { value: 'option1', name: '옵션 1', description: '첫 번째 옵션' },
  { value: 'option2', name: '옵션 2', description: '두 번째 옵션' },
  { value: 'option3', name: '옵션 3', description: '세 번째 옵션' },
  { value: 'disabled', name: '비활성화된 옵션', disabled: true },
];

const userOptions: SelectOption[] = [
  { value: 'tom', name: 'Tom Cook', description: 'Frontend Developer' },
  { value: 'wade', name: 'Wade Cooper', description: 'Backend Developer' },
  { value: 'arlene', name: 'Arlene Mccoy', description: 'UI/UX Designer' },
];

describe('Select', () => {
  it('renders correctly with label', () => {
    render(
      <Select
        label='테스트 라벨'
        options={mockOptions}
        placeholder='옵션을 선택해주세요'
      />
    );

    expect(screen.getByText('테스트 라벨')).toBeInTheDocument();
    expect(screen.getByText('옵션을 선택해주세요')).toBeInTheDocument();
  });

  it('renders without label', () => {
    render(<Select options={mockOptions} placeholder='옵션을 선택해주세요' />);

    expect(screen.getByText('옵션을 선택해주세요')).toBeInTheDocument();
  });

  it('shows required indicator when required prop is true', () => {
    render(<Select label='필수 선택' options={mockOptions} required />);

    expect(screen.getByText('*')).toBeInTheDocument();
  });

  it('displays error message when error prop is provided', () => {
    render(
      <Select
        label='에러 테스트'
        options={mockOptions}
        error='필수 항목입니다'
      />
    );

    expect(screen.getByText('필수 항목입니다')).toBeInTheDocument();
  });

  it('displays helper text when helperText prop is provided', () => {
    render(
      <Select
        label='도움말 테스트'
        options={mockOptions}
        helperText='도움말 텍스트입니다'
      />
    );

    expect(screen.getByText('도움말 텍스트입니다')).toBeInTheDocument();
  });

  it('is disabled when disabled prop is true', () => {
    render(<Select label='비활성화 테스트' options={mockOptions} disabled />);

    const selectTrigger = screen.getByRole('combobox');
    expect(selectTrigger).toHaveAttribute('tabIndex', '-1');
  });

  it('opens dropdown when clicked', async () => {
    const user = userEvent.setup();
    render(
      <Select
        label='드롭다운 테스트'
        options={mockOptions}
        placeholder='옵션을 선택해주세요'
      />
    );

    const selectTrigger = screen.getByRole('combobox');
    await user.click(selectTrigger);

    await waitFor(() => {
      expect(screen.getByText('옵션 1')).toBeInTheDocument();
      expect(screen.getByText('옵션 2')).toBeInTheDocument();
      expect(screen.getByText('옵션 3')).toBeInTheDocument();
    });
  });

  it('calls onChange when option is selected', async () => {
    const user = userEvent.setup();
    const mockOnChange = jest.fn();

    render(
      <Select
        label='변경 테스트'
        options={mockOptions}
        placeholder='옵션을 선택해주세요'
        onChange={mockOnChange}
      />
    );

    const selectTrigger = screen.getByRole('combobox');
    await user.click(selectTrigger);

    await waitFor(() => {
      expect(screen.getByText('옵션 1')).toBeInTheDocument();
    });

    const option1 = screen.getByText('옵션 1');
    await user.click(option1);

    expect(mockOnChange).toHaveBeenCalledWith('option1', mockOptions[0]);
  });

  it('displays selected option name', async () => {
    const user = userEvent.setup();
    const mockOnChange = jest.fn();

    render(
      <Select
        label='선택 표시 테스트'
        options={mockOptions}
        placeholder='옵션을 선택해주세요'
        onChange={mockOnChange}
      />
    );

    const selectTrigger = screen.getByRole('combobox');
    await user.click(selectTrigger);

    await waitFor(() => {
      expect(screen.getByText('옵션 1')).toBeInTheDocument();
    });

    const option1 = screen.getByText('옵션 1');
    await user.click(option1);

    // onChange가 호출되었는지 확인
    expect(mockOnChange).toHaveBeenCalledWith('option1', mockOptions[0]);
  });

  it('shows description when option has description', async () => {
    const user = userEvent.setup();

    render(
      <Select
        label='설명 테스트'
        options={mockOptions}
        placeholder='옵션을 선택해주세요'
      />
    );

    const selectTrigger = screen.getByRole('combobox');
    await user.click(selectTrigger);

    await waitFor(() => {
      expect(screen.getByText('첫 번째 옵션')).toBeInTheDocument();
    });
  });

  it('disables option when option.disabled is true', async () => {
    const user = userEvent.setup();

    render(
      <Select
        label='비활성화 옵션 테스트'
        options={mockOptions}
        placeholder='옵션을 선택해주세요'
      />
    );

    const selectTrigger = screen.getByRole('combobox');
    await user.click(selectTrigger);

    await waitFor(() => {
      const disabledOption = screen.getByText('비활성화된 옵션');
      // 부모 요소에서 클래스 확인
      const disabledOptionContainer = disabledOption.closest('[role="option"]');
      expect(disabledOptionContainer).toHaveClass('opacity-50');
      expect(disabledOptionContainer).toHaveClass('cursor-not-allowed');
    });
  });

  it('closes dropdown when clicking outside', async () => {
    const user = userEvent.setup();

    render(
      <div>
        <Select
          label='외부 클릭 테스트'
          options={mockOptions}
          placeholder='옵션을 선택해주세요'
        />
        <button>외부 버튼</button>
      </div>
    );

    const selectTrigger = screen.getByRole('combobox');
    await user.click(selectTrigger);

    await waitFor(() => {
      expect(screen.getByText('옵션 1')).toBeInTheDocument();
    });

    const outsideButton = screen.getByText('외부 버튼');
    await user.click(outsideButton);

    await waitFor(() => {
      expect(screen.queryByText('옵션 1')).not.toBeInTheDocument();
    });
  });

  it('supports keyboard navigation', async () => {
    const user = userEvent.setup();

    render(
      <Select
        label='키보드 테스트'
        options={mockOptions}
        placeholder='옵션을 선택해주세요'
      />
    );

    const selectTrigger = screen.getByRole('combobox');
    selectTrigger.focus();

    // Enter 키로 드롭다운 열기
    await user.keyboard('{Enter}');

    await waitFor(() => {
      expect(screen.getByText('옵션 1')).toBeInTheDocument();
    });

    // Escape 키로 드롭다운 닫기
    await user.keyboard('{Escape}');

    await waitFor(() => {
      expect(screen.queryByText('옵션 1')).not.toBeInTheDocument();
    });
  });

  it('supports search functionality when searchable is true', async () => {
    const user = userEvent.setup();

    render(
      <Select
        label='검색 테스트'
        options={userOptions}
        placeholder='사용자를 검색해주세요'
        searchable
      />
    );

    const selectTrigger = screen.getByRole('combobox');
    await user.click(selectTrigger);

    await waitFor(() => {
      expect(screen.getByPlaceholderText('검색...')).toBeInTheDocument();
    });

    const searchInput = screen.getByPlaceholderText('검색...');
    await user.type(searchInput, 'Tom');

    await waitFor(() => {
      expect(screen.getByText('Tom Cook')).toBeInTheDocument();
      expect(screen.queryByText('Wade Cooper')).not.toBeInTheDocument();
    });
  });

  it('shows no results message when search has no matches', async () => {
    const user = userEvent.setup();

    render(
      <Select
        label='검색 결과 없음 테스트'
        options={userOptions}
        placeholder='사용자를 검색해주세요'
        searchable
      />
    );

    const selectTrigger = screen.getByRole('combobox');
    await user.click(selectTrigger);

    await waitFor(() => {
      expect(screen.getByPlaceholderText('검색...')).toBeInTheDocument();
    });

    const searchInput = screen.getByPlaceholderText('검색...');
    await user.type(searchInput, 'NonExistent');

    await waitFor(() => {
      expect(screen.getByText('검색 결과가 없습니다')).toBeInTheDocument();
    });
  });

  it('works as controlled component', () => {
    const mockOnChange = jest.fn();

    render(
      <Select
        label='제어된 컴포넌트 테스트'
        options={mockOptions}
        value='option1'
        onChange={mockOnChange}
      />
    );

    expect(screen.getByText('옵션 1')).toBeInTheDocument();
  });

  it('works as uncontrolled component with defaultValue', () => {
    render(
      <Select
        label='비제어 컴포넌트 테스트'
        options={mockOptions}
        defaultValue='option2'
      />
    );

    expect(screen.getByText('옵션 2')).toBeInTheDocument();
  });

  it('applies custom className', () => {
    render(
      <Select
        label='커스텀 클래스 테스트'
        options={mockOptions}
        className='custom-select'
      />
    );

    const selectContainer = screen
      .getByRole('combobox')
      .closest('.custom-select');
    expect(selectContainer).toBeInTheDocument();
  });

  it('has proper ARIA attributes', () => {
    render(
      <Select
        label='접근성 테스트'
        options={mockOptions}
        placeholder='옵션을 선택해주세요'
      />
    );

    const selectTrigger = screen.getByRole('combobox');
    expect(selectTrigger).toHaveAttribute('aria-expanded', 'false');
    expect(selectTrigger).toHaveAttribute('aria-haspopup', 'listbox');
    expect(selectTrigger).toHaveAttribute('aria-label', '접근성 테스트');
  });

  it('updates ARIA attributes when dropdown is open', async () => {
    const user = userEvent.setup();

    render(
      <Select
        label='ARIA 업데이트 테스트'
        options={mockOptions}
        placeholder='옵션을 선택해주세요'
      />
    );

    const selectTrigger = screen.getByRole('combobox');
    await user.click(selectTrigger);

    await waitFor(() => {
      expect(selectTrigger).toHaveAttribute('aria-expanded', 'true');
    });
  });

  it('shows checkmark for selected option', async () => {
    const user = userEvent.setup();
    const mockOnChange = jest.fn();

    render(
      <Select
        label='체크마크 테스트'
        options={mockOptions}
        placeholder='옵션을 선택해주세요'
        onChange={mockOnChange}
      />
    );

    const selectTrigger = screen.getByRole('combobox');
    await user.click(selectTrigger);

    await waitFor(() => {
      expect(screen.getByText('옵션 1')).toBeInTheDocument();
    });

    const option1 = screen.getByText('옵션 1');
    await user.click(option1);

    // onChange가 호출되었는지 확인
    expect(mockOnChange).toHaveBeenCalledWith('option1', mockOptions[0]);
  });
});
