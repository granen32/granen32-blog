import type { Meta, StoryObj } from '@storybook/nextjs';
import { useState } from 'react';

import { Pagination } from './Pagination';

import { CommonSize } from '@/constant/ui/common';

const meta: Meta<typeof Pagination> = {
  title: 'UI/Pagination',
  component: Pagination,
  parameters: {
    layout: 'centered',
  },
  tags: ['autodocs'],
  argTypes: {
    currentPage: {
      control: { type: 'number', min: 1, max: 20 },
      description: '현재 페이지 번호',
    },
    totalPages: {
      control: { type: 'number', min: 1, max: 50 },
      description: '전체 페이지 수',
    },
    pageSize: {
      control: { type: 'number', min: 3, max: 10 },
      description: '한 번에 보여줄 페이지 수',
    },
    showPrevNext: {
      control: 'boolean',
      description: '이전/다음 버튼 표시 여부',
    },
    showFirstLast: {
      control: 'boolean',
      description: '첫 페이지/마지막 페이지 버튼 표시 여부',
    },
    showPageNumbers: {
      control: 'boolean',
      description: '페이지 번호 표시 여부',
    },
    buttonSize: {
      control: 'select',
      options: Object.values(CommonSize),
      description: '버튼 크기',
    },
    disabled: {
      control: 'boolean',
      description: '비활성화 여부',
    },
  },
};

export default meta;
type Story = StoryObj<typeof meta>;

// 기본 Pagination 컴포넌트를 위한 래퍼
const PaginationWrapper = (args: Record<string, unknown>) => {
  const [currentPage, setCurrentPage] = useState(Number(args.currentPage) || 1);

  return (
    <div className='p-4'>
      <Pagination
        {...args}
        currentPage={currentPage}
        totalPages={Number(args.totalPages) || 10}
        onPageChange={setCurrentPage}
      />
      <div className='mt-4 text-center text-sm text-gray-600'>
        현재 페이지: {currentPage} / {Number(args.totalPages)}
      </div>
    </div>
  );
};

export const Default: Story = {
  render: PaginationWrapper,
  args: {
    currentPage: 1,
    totalPages: 10,
    pageSize: 5,
    showPrevNext: true,
    showFirstLast: true,
    showPageNumbers: true,
    buttonSize: CommonSize.MEDIUM,
    disabled: false,
  },
};

export const Small: Story = {
  render: PaginationWrapper,
  args: {
    currentPage: 3,
    totalPages: 15,
    pageSize: 3,
    showPrevNext: true,
    showFirstLast: false,
    showPageNumbers: true,
    buttonSize: CommonSize.SMALL,
    disabled: false,
  },
};

export const Large: Story = {
  render: PaginationWrapper,
  args: {
    currentPage: 5,
    totalPages: 20,
    pageSize: 7,
    showPrevNext: true,
    showFirstLast: true,
    showPageNumbers: true,
    buttonSize: CommonSize.LARGE,
    disabled: false,
  },
};

export const ManyPages: Story = {
  render: PaginationWrapper,
  args: {
    currentPage: 15,
    totalPages: 50,
    pageSize: 5,
    showPrevNext: true,
    showFirstLast: true,
    showPageNumbers: true,
    buttonSize: CommonSize.MEDIUM,
    disabled: false,
  },
};

export const FewPages: Story = {
  render: PaginationWrapper,
  args: {
    currentPage: 2,
    totalPages: 3,
    pageSize: 5,
    showPrevNext: true,
    showFirstLast: false,
    showPageNumbers: true,
    buttonSize: CommonSize.MEDIUM,
    disabled: false,
  },
};

export const OnlyPrevNext: Story = {
  render: PaginationWrapper,
  args: {
    currentPage: 5,
    totalPages: 10,
    pageSize: 5,
    showPrevNext: true,
    showFirstLast: false,
    showPageNumbers: false,
    buttonSize: CommonSize.MEDIUM,
    disabled: false,
  },
};

export const Disabled: Story = {
  render: PaginationWrapper,
  args: {
    currentPage: 3,
    totalPages: 10,
    pageSize: 5,
    showPrevNext: true,
    showFirstLast: true,
    showPageNumbers: true,
    buttonSize: CommonSize.MEDIUM,
    disabled: true,
  },
};

export const SinglePage: Story = {
  render: PaginationWrapper,
  args: {
    currentPage: 1,
    totalPages: 1,
    pageSize: 5,
    showPrevNext: true,
    showFirstLast: true,
    showPageNumbers: true,
    buttonSize: CommonSize.MEDIUM,
    disabled: false,
  },
};

export const FirstPage: Story = {
  render: PaginationWrapper,
  args: {
    currentPage: 1,
    totalPages: 20,
    pageSize: 5,
    showPrevNext: true,
    showFirstLast: true,
    showPageNumbers: true,
    buttonSize: CommonSize.MEDIUM,
    disabled: false,
  },
};

export const LastPage: Story = {
  render: PaginationWrapper,
  args: {
    currentPage: 20,
    totalPages: 20,
    pageSize: 5,
    showPrevNext: true,
    showFirstLast: true,
    showPageNumbers: true,
    buttonSize: CommonSize.MEDIUM,
    disabled: false,
  },
};
