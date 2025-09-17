import type { Meta, StoryObj } from '@storybook/nextjs';

import Section from './Section';

const meta: Meta<typeof Section> = {
  title: 'UI/Layout/Section',
  component: Section,
  parameters: {
    layout: 'padded',
  },
  tags: ['autodocs'],
  argTypes: {
    variant: {
      control: { type: 'select' },
      options: ['default', 'card', 'elevated', 'outlined', 'filled'],
    },
    size: {
      control: { type: 'select' },
      options: ['sm', 'md', 'lg', 'xl'],
    },
    rounded: {
      control: { type: 'boolean' },
    },
    shadow: {
      control: { type: 'select' },
      options: ['none', 'sm', 'md', 'lg', 'xl'],
    },
  },
};

export default meta;
type Story = StoryObj<typeof meta>;

export const Default: Story = {
  args: {
    variant: 'default',
    size: 'md',
    rounded: true,
    shadow: 'md',
    children: (
      <div>
        <h3 className='text-heading-sm text-primary mb-2'>Default Section</h3>
        <p className='text-body-sm text-secondary'>기본 섹션 스타일입니다.</p>
      </div>
    ),
  },
};

export const Card: Story = {
  args: {
    variant: 'card',
    size: 'md',
    rounded: true,
    shadow: 'sm',
    children: (
      <div>
        <h3 className='text-heading-sm text-primary mb-2'>Card Section</h3>
        <p className='text-body-sm text-secondary'>카드 스타일 섹션입니다.</p>
      </div>
    ),
  },
};

export const Elevated: Story = {
  args: {
    variant: 'elevated',
    size: 'md',
    rounded: true,
    shadow: 'lg',
    children: (
      <div>
        <h3 className='text-heading-sm text-primary mb-2'>Elevated Section</h3>
        <p className='text-body-sm text-secondary'>그림자가 있는 섹션입니다.</p>
      </div>
    ),
  },
};

export const Outlined: Story = {
  args: {
    variant: 'outlined',
    size: 'md',
    rounded: true,
    shadow: 'none',
    children: (
      <div>
        <h3 className='text-heading-sm text-primary mb-2'>Outlined Section</h3>
        <p className='text-body-sm text-secondary'>테두리만 있는 섹션입니다.</p>
      </div>
    ),
  },
};

export const Filled: Story = {
  args: {
    variant: 'filled',
    size: 'md',
    rounded: true,
    shadow: 'sm',
    children: (
      <div>
        <h3 className='text-heading-sm text-primary mb-2'>Filled Section</h3>
        <p className='text-body-sm text-secondary'>배경이 채워진 섹션입니다.</p>
      </div>
    ),
  },
};

export const Small: Story = {
  args: {
    variant: 'default',
    size: 'sm',
    rounded: true,
    shadow: 'md',
    children: (
      <div>
        <h3 className='text-heading-sm text-primary mb-2'>Small Section</h3>
        <p className='text-body-sm text-secondary'>작은 크기의 섹션입니다.</p>
      </div>
    ),
  },
};

export const Large: Story = {
  args: {
    variant: 'default',
    size: 'lg',
    rounded: true,
    shadow: 'md',
    children: (
      <div>
        <h3 className='text-heading-sm text-primary mb-2'>Large Section</h3>
        <p className='text-body-sm text-secondary'>큰 크기의 섹션입니다.</p>
      </div>
    ),
  },
};

export const NoRounded: Story = {
  args: {
    variant: 'default',
    size: 'md',
    rounded: false,
    shadow: 'md',
    children: (
      <div>
        <h3 className='text-heading-sm text-primary mb-2'>
          No Rounded Section
        </h3>
        <p className='text-body-sm text-secondary'>
          모서리가 둥글지 않은 섹션입니다.
        </p>
      </div>
    ),
  },
};

export const AllVariants: Story = {
  render: () => (
    <div className='space-y-4'>
      <div>
        <h3 className='text-body-md font-semibold mb-2'>Default</h3>
        <Section variant='default' size='sm'>
          <p className='text-body-sm text-secondary'>기본 섹션 스타일</p>
        </Section>
      </div>

      <div>
        <h3 className='text-body-md font-semibold mb-2'>Card</h3>
        <Section variant='card' size='sm'>
          <p className='text-body-sm text-secondary'>카드 스타일 섹션</p>
        </Section>
      </div>

      <div>
        <h3 className='text-body-md font-semibold mb-2'>Elevated</h3>
        <Section variant='elevated' size='sm' shadow='lg'>
          <p className='text-body-sm text-secondary'>그림자가 있는 섹션</p>
        </Section>
      </div>

      <div>
        <h3 className='text-body-md font-semibold mb-2'>Outlined</h3>
        <Section variant='outlined' size='sm'>
          <p className='text-body-sm text-secondary'>테두리만 있는 섹션</p>
        </Section>
      </div>

      <div>
        <h3 className='text-body-md font-semibold mb-2'>Filled</h3>
        <Section variant='filled' size='sm'>
          <p className='text-body-sm text-secondary'>배경이 채워진 섹션</p>
        </Section>
      </div>
    </div>
  ),
};
