import { render, screen } from '@testing-library/react';
import userEvent from '@testing-library/user-event';

import TestComponent from './TestComponent';

describe('TestComponent', () => {
  it('기본 렌더링이 올바르게 작동한다', () => {
    render(<TestComponent />);

    expect(screen.getByText('테스트 컴포넌트')).toBeInTheDocument();
    expect(
      screen.getByText(
        '다양한 UI 컴포넌트들을 테스트할 수 있는 컴포넌트입니다.'
      )
    ).toBeInTheDocument();
    expect(
      screen.getByPlaceholderText('텍스트를 입력하세요')
    ).toBeInTheDocument();
    expect(screen.getByText('결과 확인')).toBeInTheDocument();
  });

  it('사용자 정의 props가 올바르게 적용된다', () => {
    const customTitle = '커스텀 제목';
    const customDescription = '커스텀 설명';

    render(
      <TestComponent
        title={customTitle}
        description={customDescription}
        initialValue="초기값"
        showProgress={true}
      />
    );

    expect(screen.getByText(customTitle)).toBeInTheDocument();
    expect(screen.getByText(customDescription)).toBeInTheDocument();
    expect(screen.getByDisplayValue('초기값')).toBeInTheDocument();
    expect(screen.getByText('진행률: 0%')).toBeInTheDocument();
  });

  it('입력값 변경이 올바르게 작동한다', async () => {
    const user = userEvent.setup();
    render(<TestComponent />);

    const input = screen.getByPlaceholderText('텍스트를 입력하세요');
    await user.type(input, '테스트 입력');

    expect(input).toHaveValue('테스트 입력');
  });

  it('토글 스위치가 올바르게 작동한다', async () => {
    const user = userEvent.setup();
    render(<TestComponent />);

    const toggle = screen.getByRole('switch');
    expect(screen.getByText('비활성화됨')).toBeInTheDocument();

    await user.click(toggle);
    expect(screen.getByText('활성화됨')).toBeInTheDocument();

    await user.click(toggle);
    expect(screen.getByText('비활성화됨')).toBeInTheDocument();
  });

  it('진행률 바가 올바르게 작동한다', async () => {
    const user = userEvent.setup();
    render(<TestComponent showProgress={true} />);

    expect(screen.getByText('진행률: 0%')).toBeInTheDocument();

    const increaseButton = screen.getByText('+10%');
    await user.click(increaseButton);
    expect(screen.getByText('진행률: 10%')).toBeInTheDocument();

    const decreaseButton = screen.getByText('-10%');
    await user.click(decreaseButton);
    expect(screen.getByText('진행률: 0%')).toBeInTheDocument();

    const resetButton = screen.getByText('리셋');
    await user.click(increaseButton);
    await user.click(increaseButton);
    expect(screen.getByText('진행률: 20%')).toBeInTheDocument();

    await user.click(resetButton);
    expect(screen.getByText('진행률: 0%')).toBeInTheDocument();
  });

  it('결과 확인 버튼이 올바르게 작동한다', async () => {
    const user = userEvent.setup();
    const alertSpy = jest.spyOn(window, 'alert').mockImplementation(() => {});

    render(<TestComponent />);

    const input = screen.getByPlaceholderText('텍스트를 입력하세요');
    const toggle = screen.getByRole('switch');
    const resultButton = screen.getByText('결과 확인');

    await user.type(input, '테스트');
    await user.click(toggle);
    await user.click(resultButton);

    expect(alertSpy).toHaveBeenCalledWith('입력된 값: 테스트\n토글 상태: ON');

    alertSpy.mockRestore();
  });

  it('초기화 버튼이 올바르게 작동한다', async () => {
    const user = userEvent.setup();
    render(<TestComponent initialValue="초기값" />);

    const input = screen.getByDisplayValue('초기값');
    const resetButton = screen.getByText('초기화');

    await user.type(input, ' 추가 텍스트');
    expect(input).toHaveValue('초기값 추가 텍스트');

    await user.click(resetButton);
    expect(input).toHaveValue('');
  });

  it('현재 상태가 올바르게 표시된다', async () => {
    const user = userEvent.setup();
    render(<TestComponent showProgress={true} />);

    const input = screen.getByPlaceholderText('텍스트를 입력하세요');
    const toggle = screen.getByRole('switch');
    const increaseButton = screen.getByText('+10%');

    await user.type(input, '상태 테스트');
    await user.click(toggle);
    await user.click(increaseButton);

    expect(screen.getByText('입력값: 상태 테스트')).toBeInTheDocument();
    expect(screen.getByText('토글: ON')).toBeInTheDocument();
    expect(screen.getByText('진행률: 10%')).toBeInTheDocument();
  });
});
