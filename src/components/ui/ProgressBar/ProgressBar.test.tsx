import { render, screen } from '@testing-library/react';
import { describe, expect, it } from 'vitest';

import ProgressBar from './ProgressBar';

import { ColorVariant, CommonSize } from '@/constant/ui/common';

describe('ProgressBar', () => {
  it('기본 렌더링이 올바르게 작동한다', () => {
    render(<ProgressBar value={50} />);

    const progressBar = screen.getByRole('progressbar');
    expect(progressBar).toBeInTheDocument();
    expect(progressBar).toHaveAttribute('aria-valuenow', '50');
    expect(progressBar).toHaveAttribute('aria-valuemin', '0');
    expect(progressBar).toHaveAttribute('aria-valuemax', '100');
  });

  it('커스텀 최대값이 올바르게 설정된다', () => {
    render(<ProgressBar value={30} max={50} />);

    const progressBar = screen.getByRole('progressbar');
    expect(progressBar).toHaveAttribute('aria-valuenow', '30');
    expect(progressBar).toHaveAttribute('aria-valuemax', '50');
  });

  it('라벨이 표시된다', () => {
    render(<ProgressBar value={50} showLabel label="테스트 진행률" />);

    expect(screen.getByText('테스트 진행률')).toBeInTheDocument();
  });

  it('퍼센트가 표시된다', () => {
    render(<ProgressBar value={75} showPercentage />);

    expect(screen.getByText('75%')).toBeInTheDocument();
  });

  it('라벨과 퍼센트가 모두 표시된다', () => {
    render(<ProgressBar value={60} showLabel showPercentage label="진행률" />);

    expect(screen.getByText('진행률')).toBeInTheDocument();
    expect(screen.getByText('60%')).toBeInTheDocument();
  });

  it('다양한 크기가 올바르게 적용된다', () => {
    const { rerender } = render(
      <ProgressBar value={50} size={CommonSize.SMALL} />
    );
    let progressBar = screen.getByRole('progressbar');
    expect(progressBar.parentElement).toHaveClass('h-2');

    rerender(<ProgressBar value={50} size={CommonSize.MEDIUM} />);
    progressBar = screen.getByRole('progressbar');
    expect(progressBar.parentElement).toHaveClass('h-3');

    rerender(<ProgressBar value={50} size={CommonSize.LARGE} />);
    progressBar = screen.getByRole('progressbar');
    expect(progressBar.parentElement).toHaveClass('h-4');
  });

  it('다양한 색상 변형이 올바르게 적용된다', () => {
    const { rerender } = render(
      <ProgressBar value={50} variant={ColorVariant.PRIMARY} />
    );
    let progressFill = screen.getByRole('progressbar').querySelector('div');
    expect(progressFill).toHaveClass('bg-blue-600');

    rerender(<ProgressBar value={50} variant={ColorVariant.SUCCESS} />);
    progressFill = screen.getByRole('progressbar').querySelector('div');
    expect(progressFill).toHaveClass('bg-green-600');

    rerender(<ProgressBar value={50} variant={ColorVariant.ERROR} />);
    progressFill = screen.getByRole('progressbar').querySelector('div');
    expect(progressFill).toHaveClass('bg-red-600');
  });

  it('애니메이션 클래스가 올바르게 적용된다', () => {
    render(<ProgressBar value={50} animated />);

    const progressFill = screen.getByRole('progressbar').querySelector('div');
    expect(progressFill).toHaveClass('animate-pulse');
  });

  it('줄무늬 패턴이 올바르게 적용된다', () => {
    render(<ProgressBar value={50} striped />);

    const progressFill = screen.getByRole('progressbar').querySelector('div');
    expect(progressFill).toHaveClass('bg-stripes');
  });

  it('값이 0보다 작을 때 0으로 제한된다', () => {
    render(<ProgressBar value={-10} />);

    const progressFill = screen.getByRole('progressbar').querySelector('div');
    expect(progressFill).toHaveStyle('width: 0%');
  });

  it('값이 최대값보다 클 때 100%로 제한된다', () => {
    render(<ProgressBar value={150} max={100} />);

    const progressFill = screen.getByRole('progressbar').querySelector('div');
    expect(progressFill).toHaveStyle('width: 100%');
  });

  it('커스텀 클래스명이 올바르게 적용된다', () => {
    render(<ProgressBar value={50} className="custom-class" />);

    const container = screen.getByRole('progressbar').parentElement;
    expect(container).toHaveClass('custom-class');
  });

  it('ID가 올바르게 설정된다', () => {
    render(<ProgressBar value={50} id="test-progress" />);

    const progressBar = screen.getByRole('progressbar');
    expect(progressBar).toHaveAttribute('id', 'test-progress');
  });

  it('접근성 속성이 올바르게 설정된다', () => {
    render(<ProgressBar value={50} label="테스트 진행률" />);

    const progressBar = screen.getByRole('progressbar');
    expect(progressBar).toHaveAttribute('aria-label', '테스트 진행률');
  });

  it('퍼센트 계산이 올바르게 작동한다', () => {
    render(<ProgressBar value={25} max={50} showPercentage />);

    expect(screen.getByText('50%')).toBeInTheDocument();
  });

  it('라벨이 없을 때 기본 라벨이 사용된다', () => {
    render(<ProgressBar value={50} showLabel />);

    expect(screen.getByText('Progress')).toBeInTheDocument();
  });
});
