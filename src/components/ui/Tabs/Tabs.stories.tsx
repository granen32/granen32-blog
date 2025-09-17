import type { Meta, StoryObj } from '@storybook/nextjs';

import { Tabs } from './Tabs';

const meta: Meta<typeof Tabs> = {
  title: 'UI/Tabs',
  component: Tabs,
  parameters: {
    layout: 'centered',
  },
  tags: ['autodocs'],
  argTypes: {
    className: {
      control: 'text',
      description: '추가 CSS 클래스',
    },
  },
};

export default meta;
type Story = StoryObj<typeof meta>;

export const Default: Story = {
  args: {
    steps: [
      { key: 'upload', label: '이미지 업로드' },
      { key: 'edit', label: '편집' },
      { key: 'review', label: '검토' },
      { key: 'export', label: '내보내기' },
    ],
  },
};
