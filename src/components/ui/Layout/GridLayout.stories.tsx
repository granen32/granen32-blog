import type { Meta, StoryObj } from '@storybook/nextjs';

import GridLayout from './GridLayout';

const meta: Meta<typeof GridLayout> = {
  title: 'UI/Layout/GridLayout',
  component: GridLayout,
  parameters: {
    layout: 'padded',
  },
  tags: ['autodocs'],
  argTypes: {
    cols: {
      control: { type: 'number' },
    },
    rows: {
      control: { type: 'number' },
    },
    flow: {
      control: { type: 'select' },
      options: ['row', 'col', 'dense', 'row-dense', 'col-dense'],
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
    className={`${color} text-white p-4 rounded-lg text-center font-semibold`}
  >
    {children}
  </div>
);

export const Default: Story = {
  args: {
    cols: 3,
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

export const TwoColumns: Story = {
  args: {
    cols: 2,
    spacing: 'md',
    children: (
      <>
        <SampleItem>Item 1</SampleItem>
        <SampleItem>Item 2</SampleItem>
        <SampleItem>Item 3</SampleItem>
        <SampleItem>Item 4</SampleItem>
      </>
    ),
  },
};

export const FourColumns: Story = {
  args: {
    cols: 4,
    spacing: 'md',
    children: (
      <>
        <SampleItem>Item 1</SampleItem>
        <SampleItem>Item 2</SampleItem>
        <SampleItem>Item 3</SampleItem>
        <SampleItem>Item 4</SampleItem>
        <SampleItem>Item 5</SampleItem>
        <SampleItem>Item 6</SampleItem>
        <SampleItem>Item 7</SampleItem>
        <SampleItem>Item 8</SampleItem>
      </>
    ),
  },
};

export const WithRows: Story = {
  args: {
    cols: 3,
    rows: 2,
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

export const GridAreas: Story = {
  args: {
    areas: "'header header header' 'sidebar main main' 'footer footer footer'",
    cols: 3,
    rows: 3,
    spacing: 'md',
    children: (
      <>
        <div
          className='bg-info text-white p-4 rounded-lg text-center font-semibold'
          style={{ gridArea: 'header' }}
        >
          Header
        </div>
        <div
          className='bg-warning text-white p-4 rounded-lg text-center font-semibold'
          style={{ gridArea: 'sidebar' }}
        >
          Sidebar
        </div>
        <div
          className='bg-success text-white p-4 rounded-lg text-center font-semibold'
          style={{ gridArea: 'main' }}
        >
          Main Content
        </div>
        <div
          className='bg-danger text-white p-4 rounded-lg text-center font-semibold'
          style={{ gridArea: 'footer' }}
        >
          Footer
        </div>
      </>
    ),
  },
};

export const WithItemsLimit: Story = {
  args: {
    cols: 3,
    spacing: 'md',
    items: 4,
    children: (
      <>
        <SampleItem>Item 1</SampleItem>
        <SampleItem>Item 2</SampleItem>
        <SampleItem>Item 3</SampleItem>
        <SampleItem>Item 4</SampleItem>
        <SampleItem>Item 5</SampleItem>
        <SampleItem>Item 6</SampleItem>
        <SampleItem>Item 7</SampleItem>
        <SampleItem>Item 8</SampleItem>
      </>
    ),
  },
};

export const CustomSpacing: Story = {
  args: {
    cols: 3,
    gap: 32, // 8rem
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

export const DifferentSpacings: Story = {
  render: () => (
    <div className='space-y-4'>
      <div>
        <h3 className='text-body-md font-semibold mb-2'>No Spacing</h3>
        <GridLayout
          cols={3}
          spacing='none'
          className='border border-border-primary rounded p-2'
        >
          <SampleItem>Item 1</SampleItem>
          <SampleItem>Item 2</SampleItem>
          <SampleItem>Item 3</SampleItem>
        </GridLayout>
      </div>

      <div>
        <h3 className='text-body-md font-semibold mb-2'>Small Spacing</h3>
        <GridLayout
          cols={3}
          spacing='sm'
          className='border border-border-primary rounded p-2'
        >
          <SampleItem>Item 1</SampleItem>
          <SampleItem>Item 2</SampleItem>
          <SampleItem>Item 3</SampleItem>
        </GridLayout>
      </div>

      <div>
        <h3 className='text-body-md font-semibold mb-2'>Large Spacing</h3>
        <GridLayout
          cols={3}
          spacing='lg'
          className='border border-border-primary rounded p-2'
        >
          <SampleItem>Item 1</SampleItem>
          <SampleItem>Item 2</SampleItem>
          <SampleItem>Item 3</SampleItem>
        </GridLayout>
      </div>
    </div>
  ),
};
