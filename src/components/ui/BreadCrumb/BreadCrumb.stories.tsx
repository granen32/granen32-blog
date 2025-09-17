import type { Meta, StoryObj } from '@storybook/nextjs';

import { BreadCrumb } from './BreadCrumb';

const meta: Meta<typeof BreadCrumb> = {
  title: 'UI/BreadCrumb',
  component: BreadCrumb,
  parameters: {
    layout: 'centered',
  },
  tags: ['autodocs'],
  argTypes: {
    className: {
      control: 'text',
      description: '추가 CSS 클래스',
    },
    segmentMap: { admin: '관리자', members: '회원', settings: '설정' },
  },
};

export default meta;
type Story = StoryObj<typeof meta>;

export const Default: Story = {
  args: {
    pathnameOverride: '/events/vip/detail',
  },
};
