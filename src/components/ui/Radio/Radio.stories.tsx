import type { Meta, StoryObj } from '@storybook/nextjs';

import { Radio } from './Radio';

const meta: Meta<typeof Radio> = {
  title: 'UI/Radio',
  component: Radio,
  parameters: {
    layout: 'centered',
  },
  tags: ['autodocs'],
  argTypes: {
    className: {
      control: 'text',
      description: '추가 CSS 클래스',
    },
    options: [
      { label: '옵션 A', value: 'a' },
      { label: '옵션 B', value: 'b' },
      { label: '옵션 C', value: 'c', disabled: true },
    ],
  },
};

export default meta;
type Story = StoryObj<typeof meta>;

export const Default: Story = {
  args: {
    options: [
      { label: '옵션 A', value: 'a' },
      { label: '옵션 B', value: 'b' },
      { label: '옵션 C', value: 'c', disabled: true },
    ],
    defaultValue: 'b',
  },
};

export const Single: Story = {
  args: {
    options: [{ label: '옵션 A', value: 'a' }],
  },
};
