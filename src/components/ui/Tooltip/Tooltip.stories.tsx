import type { Meta, StoryObj } from '@storybook/nextjs';

import { Button } from '../Button';

import { Tooltip } from './index';

const meta: Meta<typeof Tooltip> = {
  title: 'UI/Tooltip',
  component: Tooltip,
  parameters: {
    layout: 'centered',
  },
  tags: ['autodocs'],
  argTypes: {
    placement: {
      control: { type: 'select' },
      options: ['top', 'bottom', 'left', 'right'],
    },
    trigger: {
      control: { type: 'select' },
      options: ['hover', 'click', 'focus'],
    },
    disabled: {
      control: { type: 'boolean' },
    },
    delay: {
      control: { type: 'number', min: 0, max: 1000, step: 100 },
    },
    arrow: {
      control: { type: 'boolean' },
    },
    offset: {
      control: { type: 'number', min: 0, max: 20, step: 1 },
    },
  },
};

export default meta;
type Story = StoryObj<typeof meta>;

export const Default: Story = {
  args: {
    content: 'This is a tooltip',
    placement: 'top',
    trigger: 'hover',
    disabled: false,
    delay: 0,
    arrow: true,
    offset: 8,
  },
  render: args => (
    <Tooltip {...args}>
      <Button>Hover me</Button>
    </Tooltip>
  ),
};

export const AllPlacements: Story = {
  render: () => (
    <div className='flex flex-col items-center gap-8 p-8'>
      <div className='flex gap-4'>
        <Tooltip content='Top tooltip' placement='top'>
          <Button>Top</Button>
        </Tooltip>
        <Tooltip content='Bottom tooltip' placement='bottom'>
          <Button>Bottom</Button>
        </Tooltip>
        <Tooltip content='Left tooltip' placement='left'>
          <Button>Left</Button>
        </Tooltip>
        <Tooltip content='Right tooltip' placement='right'>
          <Button>Right</Button>
        </Tooltip>
      </div>
    </div>
  ),
};

export const ClickTrigger: Story = {
  args: {
    content: 'Click to toggle tooltip',
    trigger: 'click',
    placement: 'top',
  },
  render: args => (
    <Tooltip {...args}>
      <Button>Click me</Button>
    </Tooltip>
  ),
};

export const FocusTrigger: Story = {
  args: {
    content: 'Focus to show tooltip',
    trigger: 'focus',
    placement: 'top',
  },
  render: args => (
    <Tooltip {...args}>
      <Button>Focus me</Button>
    </Tooltip>
  ),
};

export const WithDelay: Story = {
  args: {
    content: 'This tooltip has a delay',
    delay: 500,
    placement: 'top',
  },
  render: args => (
    <Tooltip {...args}>
      <Button>Hover with delay</Button>
    </Tooltip>
  ),
};

export const WithoutArrow: Story = {
  args: {
    content: 'Tooltip without arrow',
    arrow: false,
    placement: 'top',
  },
  render: args => (
    <Tooltip {...args}>
      <Button>No arrow</Button>
    </Tooltip>
  ),
};

export const CustomContent: Story = {
  args: {
    content: (
      <div className='text-center'>
        <div className='font-semibold'>Custom Content</div>
        <div className='text-xs text-gray-300'>
          This is a custom tooltip with multiple lines
        </div>
      </div>
    ),
    placement: 'top',
    className: 'max-w-xs',
  },
  render: args => (
    <Tooltip {...args}>
      <Button>Custom content</Button>
    </Tooltip>
  ),
};

export const Disabled: Story = {
  args: {
    content: 'This tooltip is disabled',
    disabled: true,
    placement: 'top',
  },
  render: args => (
    <Tooltip {...args}>
      <Button>Disabled tooltip</Button>
    </Tooltip>
  ),
};

export const LongText: Story = {
  args: {
    content:
      'This is a very long tooltip text that should wrap to multiple lines and demonstrate how the tooltip handles longer content.',
    placement: 'top',
    className: 'max-w-xs',
  },
  render: args => (
    <Tooltip {...args}>
      <Button>Long text</Button>
    </Tooltip>
  ),
};
