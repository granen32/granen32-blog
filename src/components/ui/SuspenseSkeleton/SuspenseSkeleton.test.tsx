import { render, screen, waitFor } from '@testing-library/react';
import { describe, expect, it, vi } from 'vitest';

import {
  SuspenseAvatar,
  SuspenseCard,
  SuspenseImageGrid,
  SuspenseList,
  SuspenseSkeleton,
  SuspenseTable,
  SuspenseText,
} from './SuspenseSkeleton';

// 비동기 컴포넌트 모킹
const AsyncComponent = ({
  delay = 100,
  content = '로딩된 콘텐츠',
}: {
  delay?: number;
  content?: string;
}) => {
  if (delay > 0) {
    throw new Promise(resolve => setTimeout(resolve, delay));
  }
  return <div data-testid='async-content'>{content}</div>;
};

// 에러 컴포넌트 모킹
const ErrorComponent = () => {
  throw new Error('테스트 에러');
};

describe('SuspenseSkeleton', () => {
  it('기본 렌더링이 올바르게 작동한다', () => {
    render(
      <SuspenseSkeleton type='custom'>
        <AsyncComponent delay={0} />
      </SuspenseSkeleton>
    );

    expect(screen.getByTestId('async-content')).toBeInTheDocument();
  });

  it('로딩 중일 때 스켈레톤이 표시된다', () => {
    render(
      <SuspenseSkeleton type='custom'>
        <AsyncComponent delay={1000} />
      </SuspenseSkeleton>
    );

    // 스켈레톤이 표시되는지 확인
    const skeleton = document.querySelector('.animate-pulse');
    expect(skeleton).toBeInTheDocument();
  });

  it('커스텀 fallback이 올바르게 표시된다', () => {
    const customFallback = (
      <div data-testid='custom-fallback'>커스텀 로딩...</div>
    );

    render(
      <SuspenseSkeleton type='custom' fallback={customFallback}>
        <AsyncComponent delay={1000} />
      </SuspenseSkeleton>
    );

    expect(screen.getByTestId('custom-fallback')).toBeInTheDocument();
  });

  it('다양한 타입의 스켈레톤이 올바르게 렌더링된다', () => {
    const { rerender } = render(
      <SuspenseSkeleton type='card'>
        <AsyncComponent delay={1000} />
      </SuspenseSkeleton>
    );

    // 카드 스켈레톤 확인
    expect(document.querySelector('.p-4.border')).toBeInTheDocument();

    rerender(
      <SuspenseSkeleton type='avatar'>
        <AsyncComponent delay={1000} />
      </SuspenseSkeleton>
    );

    // 아바타 스켈레톤 확인
    expect(document.querySelector('.rounded-full')).toBeInTheDocument();

    rerender(
      <SuspenseSkeleton type='text'>
        <AsyncComponent delay={1000} />
      </SuspenseSkeleton>
    );

    // 텍스트 스켈레톤 확인
    expect(document.querySelector('.space-y-2')).toBeInTheDocument();
  });

  it('카드 옵션이 올바르게 적용된다', () => {
    render(
      <SuspenseSkeleton
        type='card'
        cardOptions={{
          showImage: false,
          showTitle: true,
          showDescription: false,
          showActions: false,
        }}
      >
        <AsyncComponent delay={1000} />
      </SuspenseSkeleton>
    );

    // 이미지가 표시되지 않는지 확인
    const images = document.querySelectorAll('.w-full.h-48');
    expect(images).toHaveLength(0);

    // 제목이 표시되는지 확인
    const titles = document.querySelectorAll('.w-3\\/4.h-6');
    expect(titles).toHaveLength(1);
  });

  it('아바타 옵션이 올바르게 적용된다', () => {
    const { rerender } = render(
      <SuspenseSkeleton type='avatar' avatarOptions={{ size: 'SMALL' }}>
        <AsyncComponent delay={1000} />
      </SuspenseSkeleton>
    );

    expect(document.querySelector('.w-8.h-8')).toBeInTheDocument();

    rerender(
      <SuspenseSkeleton type='avatar' avatarOptions={{ size: 'LARGE' }}>
        <AsyncComponent delay={1000} />
      </SuspenseSkeleton>
    );

    expect(document.querySelector('.w-16.h-16')).toBeInTheDocument();
  });

  it('텍스트 옵션이 올바르게 적용된다', () => {
    render(
      <SuspenseSkeleton
        type='text'
        textOptions={{ lines: 5, lastLineWidth: 'w-1/2' }}
      >
        <AsyncComponent delay={1000} />
      </SuspenseSkeleton>
    );

    // 5줄의 텍스트 스켈레톤이 생성되는지 확인
    const textLines = document.querySelectorAll('.space-y-2 > div');
    expect(textLines).toHaveLength(5);
  });

  it('테이블 옵션이 올바르게 적용된다', () => {
    render(
      <SuspenseSkeleton type='table' tableOptions={{ rows: 3, columns: 2 }}>
        <AsyncComponent delay={1000} />
      </SuspenseSkeleton>
    );

    // 헤더 + 3행 = 4개의 행이 있는지 확인
    const rows = document.querySelectorAll('.flex.gap-4');
    expect(rows).toHaveLength(4);
  });

  it('이미지 그리드 옵션이 올바르게 적용된다', () => {
    render(
      <SuspenseSkeleton
        type='imageGrid'
        imageGridOptions={{ rows: 2, columns: 4 }}
      >
        <AsyncComponent delay={1000} />
      </SuspenseSkeleton>
    );

    // 2 * 4 = 8개의 이미지 스켈레톤이 있는지 확인
    const images = document.querySelectorAll('.aspect-square');
    expect(images).toHaveLength(8);
  });

  it('리스트 옵션이 올바르게 적용된다', () => {
    render(
      <SuspenseSkeleton
        type='list'
        listOptions={{ items: 3, showAvatar: false }}
      >
        <AsyncComponent delay={1000} />
      </SuspenseSkeleton>
    );

    // 3개의 리스트 아이템이 있는지 확인
    const listItems = document.querySelectorAll('.flex.items-center.gap-3');
    expect(listItems).toHaveLength(3);

    // 아바타가 표시되지 않는지 확인
    const avatars = document.querySelectorAll('.rounded-full');
    expect(avatars).toHaveLength(0);
  });
});

describe('편의 컴포넌트들', () => {
  it('SuspenseCard가 올바르게 작동한다', () => {
    render(
      <SuspenseCard>
        <AsyncComponent delay={1000} />
      </SuspenseCard>
    );

    expect(document.querySelector('.p-4.border')).toBeInTheDocument();
  });

  it('SuspenseAvatar가 올바르게 작동한다', () => {
    render(
      <SuspenseAvatar avatarOptions={{ size: 'MEDIUM' }}>
        <AsyncComponent delay={1000} />
      </SuspenseAvatar>
    );

    expect(document.querySelector('.w-12.h-12')).toBeInTheDocument();
  });

  it('SuspenseText가 올바르게 작동한다', () => {
    render(
      <SuspenseText textOptions={{ lines: 2 }}>
        <AsyncComponent delay={1000} />
      </SuspenseText>
    );

    const textLines = document.querySelectorAll('.space-y-2 > div');
    expect(textLines).toHaveLength(2);
  });

  it('SuspenseTable가 올바르게 작동한다', () => {
    render(
      <SuspenseTable tableOptions={{ rows: 2, columns: 3 }}>
        <AsyncComponent delay={1000} />
      </SuspenseTable>
    );

    const rows = document.querySelectorAll('.flex.gap-4');
    expect(rows).toHaveLength(3); // 헤더 + 2행
  });

  it('SuspenseImageGrid가 올바르게 작동한다', () => {
    render(
      <SuspenseImageGrid imageGridOptions={{ rows: 1, columns: 2 }}>
        <AsyncComponent delay={1000} />
      </SuspenseImageGrid>
    );

    const images = document.querySelectorAll('.aspect-square');
    expect(images).toHaveLength(2);
  });

  it('SuspenseList가 올바르게 작동한다', () => {
    render(
      <SuspenseList listOptions={{ items: 4 }}>
        <AsyncComponent delay={1000} />
      </SuspenseList>
    );

    const listItems = document.querySelectorAll('.flex.items-center.gap-3');
    expect(listItems).toHaveLength(4);
  });
});

describe('비동기 동작', () => {
  it('로딩이 완료되면 실제 콘텐츠가 표시된다', async () => {
    render(
      <SuspenseSkeleton type='custom'>
        <AsyncComponent delay={100} content='완료된 콘텐츠' />
      </SuspenseSkeleton>
    );

    // 초기에는 스켈레톤이 표시됨
    expect(document.querySelector('.animate-pulse')).toBeInTheDocument();

    // 로딩 완료 후 실제 콘텐츠가 표시됨
    await waitFor(
      () => {
        expect(screen.getByTestId('async-content')).toBeInTheDocument();
      },
      { timeout: 1000 }
    );

    expect(screen.getByText('완료된 콘텐츠')).toBeInTheDocument();
  });

  it('여러 개의 비동기 컴포넌트가 독립적으로 작동한다', async () => {
    render(
      <div>
        <SuspenseSkeleton type='text'>
          <AsyncComponent delay={50} content='빠른 로딩' />
        </SuspenseSkeleton>
        <SuspenseSkeleton type='text'>
          <AsyncComponent delay={200} content='느린 로딩' />
        </SuspenseSkeleton>
      </div>
    );

    // 빠른 로딩이 먼저 완료됨
    await waitFor(
      () => {
        expect(screen.getByText('빠른 로딩')).toBeInTheDocument();
      },
      { timeout: 1000 }
    );

    // 느린 로딩도 완료됨
    await waitFor(
      () => {
        expect(screen.getByText('느린 로딩')).toBeInTheDocument();
      },
      { timeout: 1000 }
    );
  });
});

describe('에러 처리', () => {
  it('에러가 발생해도 앱이 크래시되지 않는다', () => {
    const consoleSpy = vi.spyOn(console, 'error').mockImplementation(() => {});

    expect(() => {
      render(
        <SuspenseSkeleton type='custom'>
          <ErrorComponent />
        </SuspenseSkeleton>
      );
    }).not.toThrow();

    consoleSpy.mockRestore();
  });
});
