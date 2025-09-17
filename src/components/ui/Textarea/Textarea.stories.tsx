import type { Meta, StoryObj } from '@storybook/nextjs';
import { useState } from 'react';

import { Textarea } from './Textarea';

const meta: Meta<typeof Textarea> = {
  title: 'UI/Textarea',
  component: Textarea,
  parameters: {
    layout: 'centered',
  },
  tags: ['autodocs'],
  argTypes: {
    className: {
      control: 'text',
      description: '추가 CSS 클래스',
    },
    rows: {
      control: { type: 'number', min: 1, max: 20 },
      description: '최소 행 수',
    },
    maxRows: {
      control: { type: 'number', min: 1, max: 20 },
      description: '최대 행 수 (autoResize가 true일 때)',
    },
    minLength: {
      control: { type: 'number', min: 0 },
      description: '최소 길이',
    },
    maxLength: {
      control: { type: 'number', min: 1 },
      description: '최대 길이',
    },
    autoResize: {
      control: 'boolean',
      description: '자동 리사이즈 여부',
    },
    disabled: {
      control: 'boolean',
      description: '비활성화 여부',
    },
    readOnly: {
      control: 'boolean',
      description: '읽기 전용 여부',
    },
    required: {
      control: 'boolean',
      description: '필수 입력 여부',
    },
  },
};

export default meta;
type Story = StoryObj<typeof meta>;

// 기본 Textarea 컴포넌트를 위한 래퍼
const TextareaWrapper = (args: Record<string, unknown>) => {
  const [value, setValue] = useState((args.value as string) || '');

  return (
    <div className='w-96'>
      <Textarea
        {...args}
        value={value}
        onChange={e => setValue(e.target.value)}
      />
    </div>
  );
};

export const Default: Story = {
  render: TextareaWrapper,
  args: {
    placeholder: '텍스트를 입력하세요...',
  },
};

export const WithLabel: Story = {
  render: TextareaWrapper,
  args: {
    label: '메시지',
    placeholder: '메시지를 입력하세요...',
  },
};

export const Required: Story = {
  render: TextareaWrapper,
  args: {
    label: '필수 입력',
    placeholder: '필수 입력 필드입니다...',
    required: true,
  },
};

export const WithHelperText: Story = {
  render: TextareaWrapper,
  args: {
    label: '도움말이 있는 텍스트 영역',
    placeholder: '도움말을 확인하세요...',
    helperText: '이 필드는 선택사항입니다.',
  },
};

export const WithError: Story = {
  render: TextareaWrapper,
  args: {
    label: '에러가 있는 텍스트 영역',
    placeholder: '에러가 발생했습니다...',
    error: '이 필드는 필수입니다.',
    value: '',
  },
};

export const Disabled: Story = {
  render: TextareaWrapper,
  args: {
    label: '비활성화된 텍스트 영역',
    placeholder: '비활성화된 상태입니다...',
    disabled: true,
    value: '비활성화된 텍스트',
  },
};

export const ReadOnly: Story = {
  render: TextareaWrapper,
  args: {
    label: '읽기 전용 텍스트 영역',
    readOnly: true,
    value: '읽기 전용 텍스트입니다. 수정할 수 없습니다.',
  },
};

export const WithMaxLength: Story = {
  render: TextareaWrapper,
  args: {
    label: '최대 길이 제한',
    placeholder: '최대 100자까지 입력 가능합니다...',
    maxLength: 100,
    helperText: '최대 100자까지 입력 가능합니다.',
  },
};

export const AutoResize: Story = {
  render: TextareaWrapper,
  args: {
    label: '자동 리사이즈',
    placeholder: '텍스트를 입력하면 자동으로 높이가 조정됩니다...',
    autoResize: true,
    rows: 2,
    maxRows: 8,
  },
};

export const LargeRows: Story = {
  render: TextareaWrapper,
  args: {
    label: '큰 텍스트 영역',
    placeholder: '여러 줄의 텍스트를 입력하세요...',
    rows: 8,
  },
};

export const SmallRows: Story = {
  render: TextareaWrapper,
  args: {
    label: '작은 텍스트 영역',
    placeholder: '짧은 텍스트를 입력하세요...',
    rows: 2,
  },
};

export const WithMinMaxLength: Story = {
  render: TextareaWrapper,
  args: {
    label: '최소/최대 길이 제한',
    placeholder: '최소 10자, 최대 200자까지 입력 가능합니다...',
    minLength: 10,
    maxLength: 200,
    helperText: '최소 10자, 최대 200자까지 입력 가능합니다.',
  },
};

const ControlledComponent = () => {
  const [value, setValue] = useState('제어된 텍스트 영역입니다.');

  return (
    <div className='w-96 space-y-4'>
      <Textarea
        label='제어된 텍스트 영역'
        value={value}
        onChange={e => setValue(e.target.value)}
        placeholder='텍스트를 입력하세요...'
      />
      <div className='text-sm text-gray-600'>현재 값: {value}</div>
      <button
        onClick={() => setValue('')}
        className='px-4 py-2 bg-blue-500 text-white rounded hover:bg-blue-600'
      >
        초기화
      </button>
    </div>
  );
};

export const Controlled: Story = {
  render: () => <ControlledComponent />,
};
