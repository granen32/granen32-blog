import type { Meta, StoryObj } from '@storybook/nextjs';

import TestComponent from './TestComponent';

const meta: Meta<typeof TestComponent> = {
  title: 'Components/TestComponent',
  component: TestComponent,
  parameters: {
    layout: 'centered',
    docs: {
      description: {
        component:
          '다양한 UI 컴포넌트들을 테스트할 수 있는 통합 테스트 컴포넌트입니다.',
      },
    },
  },
  argTypes: {
    title: {
      control: 'text',
      description: '컴포넌트 제목',
    },
    description: {
      control: 'text',
      description: '컴포넌트 설명',
    },
    initialValue: {
      control: 'text',
      description: '초기 입력값',
    },
    showProgress: {
      control: 'boolean',
      description: '진행률 바 표시 여부',
    },
  },
};

export default meta;
type Story = StoryObj<typeof TestComponent>;

export const Default: Story = {
  args: {
    title: '기본 테스트 컴포넌트',
    description: '다양한 UI 컴포넌트들을 테스트할 수 있는 컴포넌트입니다.',
    initialValue: '',
    showProgress: false,
  },
};

export const WithProgress: Story = {
  args: {
    title: '진행률 바 포함 테스트',
    description: '진행률 바가 포함된 테스트 컴포넌트입니다.',
    initialValue: '테스트 값',
    showProgress: true,
  },
};

export const WithInitialValue: Story = {
  args: {
    title: '초기값이 있는 테스트',
    description: '초기값이 설정된 테스트 컴포넌트입니다.',
    initialValue: 'Hello World!',
    showProgress: false,
  },
};

export const FullFeatured: Story = {
  args: {
    title: '전체 기능 테스트',
    description: '모든 기능이 활성화된 테스트 컴포넌트입니다.',
    initialValue: '완전한 테스트',
    showProgress: true,
  },
};
