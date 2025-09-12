import type { Meta, StoryObj } from '@storybook/nextjs';

import { CheckBox } from './CheckBox';

const meta: Meta<typeof CheckBox> = {
  title: 'UI/CheckBox',
  component: CheckBox,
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
  },
};

export const Single: Story = {
  args: {
    options: [{ label: '옵션 A', value: 'a' }],
  },
};
