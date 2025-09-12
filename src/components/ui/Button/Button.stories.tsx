import type { Meta, StoryObj } from '@storybook/nextjs';

import { Button } from './Button';

import ArrowLeft from '@/assets/svg/btn_arrow_left.svg';

const meta: Meta<typeof Button> = {
  title: 'UI/Button',
  component: Button,
  parameters: {
    layout: 'centered',
  },
  tags: ['autodocs'],
  argTypes: {
    className: {
      control: 'text',
      description: '추가 CSS 클래스',
    },
    children: {
      control: 'text',
      description: '컴포넌트 내용',
    },
  },
};

export default meta;
type Story = StoryObj<typeof meta>;

export const Default: Story = {
  args: {
    children: 'Button 컴포넌트',
    leftIcon: <ArrowLeft />,
  },
};
