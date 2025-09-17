import type { Meta, StoryObj } from '@storybook/nextjs';

import FlexLayout from './FlexLayout';

const meta: Meta<typeof FlexLayout> = {
  title: 'UI/Layout/FlexLayout',
  component: FlexLayout,
  parameters: {
    layout: 'padded',
  },
  tags: ['autodocs'],
  argTypes: {
    direction: {
      control: { type: 'select' },
      options: ['row', 'column', 'row-reverse', 'column-reverse'],
    },
    wrap: {
      control: { type: 'select' },
      options: ['nowrap', 'wrap', 'wrap-reverse'],
    },
    align: {
      control: { type: 'select' },
      options: ['start', 'end', 'center', 'baseline', 'stretch'],
    },
    justify: {
      control: { type: 'select' },
      options: ['start', 'end', 'center', 'between', 'around', 'evenly'],
    },
    spacing: {
      control: { type: 'select' },
      options: ['none', 'xs', 'sm', 'md', 'lg', 'xl'],
    },
  },
};

export default meta;
type Story = StoryObj<typeof meta>;

const SampleItem = ({
  children,
  color = 'bg-brand',
}: {
  children: React.ReactNode;
  color?: string;
}) => (
  <div
    className={`${color} text-white p-4 rounded-lg text-center font-semibold min-w-[80px]`}
  >
    {children}
  </div>
);

export const Default: Story = {
  args: {
    direction: 'row',
    wrap: 'nowrap',
    align: 'stretch',
    justify: 'start',
    spacing: 'md',
    children: (
      <>
        <SampleItem>Item 1</SampleItem>
        <SampleItem>Item 2</SampleItem>
        <SampleItem>Item 3</SampleItem>
      </>
    ),
  },
};

export const Row: Story = {
  args: {
    direction: 'row',
    justify: 'start',
    align: 'center',
    spacing: 'md',
    children: (
      <>
        <SampleItem>Item 1</SampleItem>
        <SampleItem>Item 2</SampleItem>
        <SampleItem>Item 3</SampleItem>
      </>
    ),
  },
};

export const Column: Story = {
  args: {
    direction: 'column',
    justify: 'start',
    align: 'center',
    spacing: 'md',
    children: (
      <>
        <SampleItem>Item 1</SampleItem>
        <SampleItem>Item 2</SampleItem>
        <SampleItem>Item 3</SampleItem>
      </>
    ),
  },
};

export const JustifyCenter: Story = {
  args: {
    direction: 'row',
    justify: 'center',
    align: 'center',
    spacing: 'md',
    children: (
      <>
        <SampleItem>Item 1</SampleItem>
        <SampleItem>Item 2</SampleItem>
        <SampleItem>Item 3</SampleItem>
      </>
    ),
  },
};

export const JustifyBetween: Story = {
  args: {
    direction: 'row',
    justify: 'between',
    align: 'center',
    spacing: 'md',
    children: (
      <>
        <SampleItem>Item 1</SampleItem>
        <SampleItem>Item 2</SampleItem>
        <SampleItem>Item 3</SampleItem>
      </>
    ),
  },
};

export const Wrap: Story = {
  args: {
    direction: 'row',
    wrap: 'wrap',
    justify: 'start',
    align: 'stretch',
    spacing: 'md',
    children: (
      <>
        <SampleItem>Item 1</SampleItem>
        <SampleItem>Item 2</SampleItem>
        <SampleItem>Item 3</SampleItem>
        <SampleItem>Item 4</SampleItem>
        <SampleItem>Item 5</SampleItem>
        <SampleItem>Item 6</SampleItem>
      </>
    ),
  },
};

export const WithItemsLimit: Story = {
  args: {
    direction: 'row',
    justify: 'start',
    align: 'center',
    spacing: 'md',
    items: 3,
    children: (
      <>
        <SampleItem>Item 1</SampleItem>
        <SampleItem>Item 2</SampleItem>
        <SampleItem>Item 3</SampleItem>
        <SampleItem>Item 4</SampleItem>
        <SampleItem>Item 5</SampleItem>
        <SampleItem>Item 6</SampleItem>
      </>
    ),
  },
};

export const CustomSpacing: Story = {
  args: {
    direction: 'row',
    justify: 'start',
    align: 'center',
    gap: 32, // 8rem
    children: (
      <>
        <SampleItem>Item 1</SampleItem>
        <SampleItem>Item 2</SampleItem>
        <SampleItem>Item 3</SampleItem>
      </>
    ),
  },
};

export const DifferentAlignments: Story = {
  render: () => (
    <div className='space-y-4'>
      <div>
        <h3 className='text-body-md font-semibold mb-2'>Start</h3>
        <FlexLayout
          direction='row'
          align='start'
          justify='start'
          spacing='md'
          className='h-20 border border-border-primary rounded p-2'
        >
          <SampleItem>Item 1</SampleItem>
          <SampleItem>Item 2</SampleItem>
          <SampleItem>Item 3</SampleItem>
        </FlexLayout>
      </div>

      <div>
        <h3 className='text-body-md font-semibold mb-2'>Center</h3>
        <FlexLayout
          direction='row'
          align='center'
          justify='start'
          spacing='md'
          className='h-20 border border-border-primary rounded p-2'
        >
          <SampleItem>Item 1</SampleItem>
          <SampleItem>Item 2</SampleItem>
          <SampleItem>Item 3</SampleItem>
        </FlexLayout>
      </div>

      <div>
        <h3 className='text-body-md font-semibold mb-2'>End</h3>
        <FlexLayout
          direction='row'
          align='end'
          justify='start'
          spacing='md'
          className='h-20 border border-border-primary rounded p-2'
        >
          <SampleItem>Item 1</SampleItem>
          <SampleItem>Item 2</SampleItem>
          <SampleItem>Item 3</SampleItem>
        </FlexLayout>
      </div>
    </div>
  ),
};
