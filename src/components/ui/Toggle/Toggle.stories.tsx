// @ts-ignore
import type { Meta, StoryObj } from '@storybook/nextjs';

import { Toggle } from './index';

import { ColorVariant, CommonSize } from '@/constant/ui/common';

const meta: Meta<typeof Toggle> = {
  title: 'UI/Toggle',
  component: Toggle,
  parameters: {
    layout: 'centered',
  },
  tags: ['autodocs'],
  argTypes: {
    size: {
      control: { type: 'select' },
      options: [CommonSize.SMALL, CommonSize.MEDIUM, CommonSize.LARGE],
    },
    variant: {
      control: { type: 'select' },
      options: [
        ColorVariant.PRIMARY,
        ColorVariant.SUCCESS,
        ColorVariant.WARNING,
        ColorVariant.ERROR,
      ],
    },
    disabled: {
      control: { type: 'boolean' },
    },
    checked: {
      control: { type: 'boolean' },
    },
  },
};

export default meta;
type Story = StoryObj<typeof meta>;

export const Default: Story = {
  args: {
    label: '알림 받기',
    helperText: '이메일 알림을 받으려면 활성화하세요',
  },
};

export const Checked: Story = {
  args: {
    checked: true,
    label: '알림 받기',
  },
};

export const Disabled: Story = {
  args: {
    disabled: true,
    label: '비활성화된 토글',
  },
};

export const Sizes: Story = {
  render: () => (
    <div className='flex flex-col gap-4'>
      <Toggle size={CommonSize.SMALL} label='Small' />
      <Toggle size={CommonSize.MEDIUM} label='Medium' />
      <Toggle size={CommonSize.LARGE} label='Large' />
    </div>
  ),
};

export const Variants: Story = {
  render: () => (
    <div className='flex flex-col gap-4'>
      <Toggle variant={ColorVariant.PRIMARY} label='Default' checked />
      <Toggle variant={ColorVariant.SUCCESS} label='Success' checked />
      <Toggle variant={ColorVariant.WARNING} label='Warning' checked />
      <Toggle variant={ColorVariant.ERROR} label='Danger' checked />
    </div>
  ),
};

export const WithoutLabel: Story = {
  args: {
    checked: true,
  },
};
