import type { Meta, StoryObj } from '@storybook/nextjs';

import Avatar from './Avatar';
import { AvatarSize } from './types';

const meta: Meta<typeof Avatar> = {
  title: 'UI/Avatar',
  component: Avatar,
  parameters: {
    layout: 'centered',
  },
  tags: ['autodocs'],
  argTypes: {
    size: {
      control: { type: 'select' },
      options: ['SMALL', 'MEDIUM', 'LARGE', 'XLARGE'] as AvatarSize[],
    },
    variant: {
      control: { type: 'select' },
      options: ['circle', 'square', 'rounded'],
    },
    status: {
      control: { type: 'select' },
      options: ['online', 'offline', 'away', 'busy'],
    },
  },
};

export default meta;
type Story = StoryObj<typeof meta>;

export const Default: Story = {
  args: {
    src: 'https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?w=150&h=150&fit=crop&crop=face',
    alt: 'User Avatar',
    size: 'MEDIUM',
    variant: 'circle',
    fallback: 'John Doe',
  },
};

export const WithImage: Story = {
  args: {
    src: 'https://images.unsplash.com/photo-1494790108755-2616b612b786?w=150&h=150&fit=crop&crop=face',
    alt: 'Jane Smith',
    size: 'LARGE',
    variant: 'circle',
    fallback: 'Jane Smith',
  },
};

export const WithFallback: Story = {
  args: {
    alt: 'No Image',
    size: 'MEDIUM',
    variant: 'circle',
    fallback: 'John Doe',
  },
};

export const Square: Story = {
  args: {
    src: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=150&h=150&fit=crop&crop=face',
    alt: 'Square Avatar',
    size: 'MEDIUM',
    variant: 'square',
    fallback: 'User',
  },
};

export const Rounded: Story = {
  args: {
    src: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=150&h=150&fit=crop&crop=face',
    alt: 'Rounded Avatar',
    size: 'MEDIUM',
    variant: 'rounded',
    fallback: 'User',
  },
};

export const Online: Story = {
  args: {
    src: 'https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?w=150&h=150&fit=crop&crop=face',
    alt: 'Online User',
    size: 'MEDIUM',
    variant: 'circle',
    status: 'online',
    fallback: 'User',
  },
};

export const Away: Story = {
  args: {
    src: 'https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?w=150&h=150&fit=crop&crop=face',
    alt: 'Away User',
    size: 'MEDIUM',
    variant: 'circle',
    status: 'away',
    fallback: 'User',
  },
};

export const Busy: Story = {
  args: {
    src: 'https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?w=150&h=150&fit=crop&crop=face',
    alt: 'Busy User',
    size: 'MEDIUM',
    variant: 'circle',
    status: 'busy',
    fallback: 'User',
  },
};

export const Offline: Story = {
  args: {
    src: 'https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?w=150&h=150&fit=crop&crop=face',
    alt: 'Offline User',
    size: 'MEDIUM',
    variant: 'circle',
    status: 'offline',
    fallback: 'User',
  },
};

export const AllSizes: Story = {
  render: () => (
    <div className='flex items-center gap-4'>
      <div className='flex flex-col items-center gap-2'>
        <Avatar
          src='https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?w=150&h=150&fit=crop&crop=face'
          alt='Small Avatar'
          size='SMALL'
          variant='circle'
          fallback='User'
        />
        <span className='text-xs text-secondary'>SMALL</span>
      </div>
      <div className='flex flex-col items-center gap-2'>
        <Avatar
          src='https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?w=150&h=150&fit=crop&crop=face'
          alt='Medium Avatar'
          size='MEDIUM'
          variant='circle'
          fallback='User'
        />
        <span className='text-xs text-secondary'>MEDIUM</span>
      </div>
      <div className='flex flex-col items-center gap-2'>
        <Avatar
          src='https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?w=150&h=150&fit=crop&crop=face'
          alt='Large Avatar'
          size='LARGE'
          variant='circle'
          fallback='User'
        />
        <span className='text-xs text-secondary'>LARGE</span>
      </div>
      <div className='flex flex-col items-center gap-2'>
        <Avatar
          src='https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?w=150&h=150&fit=crop&crop=face'
          alt='XLarge Avatar'
          size='XLARGE'
          variant='circle'
          fallback='User'
        />
        <span className='text-xs text-secondary'>XLARGE</span>
      </div>
    </div>
  ),
};

export const AllVariants: Story = {
  render: () => (
    <div className='flex items-center gap-4'>
      <div className='flex flex-col items-center gap-2'>
        <Avatar
          src='https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?w=150&h=150&fit=crop&crop=face'
          alt='Circle Avatar'
          size='LARGE'
          variant='circle'
          fallback='User'
        />
        <span className='text-xs text-secondary'>Circle</span>
      </div>
      <div className='flex flex-col items-center gap-2'>
        <Avatar
          src='https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?w=150&h=150&fit=crop&crop=face'
          alt='Square Avatar'
          size='LARGE'
          variant='square'
          fallback='User'
        />
        <span className='text-xs text-secondary'>Square</span>
      </div>
      <div className='flex flex-col items-center gap-2'>
        <Avatar
          src='https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?w=150&h=150&fit=crop&crop=face'
          alt='Rounded Avatar'
          size='LARGE'
          variant='rounded'
          fallback='User'
        />
        <span className='text-xs text-secondary'>Rounded</span>
      </div>
    </div>
  ),
};

export const AllStatuses: Story = {
  render: () => (
    <div className='flex items-center gap-4'>
      <div className='flex flex-col items-center gap-2'>
        <Avatar
          src='https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?w=150&h=150&fit=crop&crop=face'
          alt='Online User'
          size='LARGE'
          variant='circle'
          status='online'
          fallback='User'
        />
        <span className='text-xs text-secondary'>Online</span>
      </div>
      <div className='flex flex-col items-center gap-2'>
        <Avatar
          src='https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?w=150&h=150&fit=crop&crop=face'
          alt='Away User'
          size='LARGE'
          variant='circle'
          status='away'
          fallback='User'
        />
        <span className='text-xs text-secondary'>Away</span>
      </div>
      <div className='flex flex-col items-center gap-2'>
        <Avatar
          src='https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?w=150&h=150&fit=crop&crop=face'
          alt='Busy User'
          size='LARGE'
          variant='circle'
          status='busy'
          fallback='User'
        />
        <span className='text-xs text-secondary'>Busy</span>
      </div>
      <div className='flex flex-col items-center gap-2'>
        <Avatar
          src='https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?w=150&h=150&fit=crop&crop=face'
          alt='Offline User'
          size='LARGE'
          variant='circle'
          status='offline'
          fallback='User'
        />
        <span className='text-xs text-secondary'>Offline</span>
      </div>
    </div>
  ),
};
