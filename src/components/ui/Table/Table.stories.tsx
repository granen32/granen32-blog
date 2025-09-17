import type { Meta, StoryObj } from '@storybook/nextjs';

import { Table, TableColumn } from './index';

const meta: Meta<typeof Table> = {
  title: 'UI/Table',
  component: Table,
  parameters: {
    layout: 'padded',
  },
  tags: ['autodocs'],
  argTypes: {
    size: {
      control: { type: 'select' },
      options: ['sm', 'md', 'lg'],
    },
    variant: {
      control: { type: 'select' },
      options: ['default', 'bordered', 'striped', 'hoverable'],
    },
    loading: {
      control: { type: 'boolean' },
    },
    selectable: {
      control: { type: 'boolean' },
    },
  },
};

export default meta;
type Story = StoryObj<typeof Table>;

// 샘플 데이터
const sampleData = [
  {
    id: 1,
    name: '김철수',
    email: 'kim@example.com',
    age: 28,
    department: '개발팀',
    status: '활성',
    salary: 5000000,
    joinDate: '2022-01-15',
  },
  {
    id: 2,
    name: '이영희',
    email: 'lee@example.com',
    age: 32,
    department: '디자인팀',
    status: '활성',
    salary: 4500000,
    joinDate: '2021-03-20',
  },
  {
    id: 3,
    name: '박민수',
    email: 'park@example.com',
    age: 25,
    department: '마케팅팀',
    status: '비활성',
    salary: 4000000,
    joinDate: '2023-06-10',
  },
  {
    id: 4,
    name: '정수진',
    email: 'jung@example.com',
    age: 29,
    department: '개발팀',
    status: '활성',
    salary: 5500000,
    joinDate: '2020-11-05',
  },
  {
    id: 5,
    name: '최현우',
    email: 'choi@example.com',
    age: 35,
    department: '기획팀',
    status: '활성',
    salary: 6000000,
    joinDate: '2019-08-12',
  },
];

const columns: TableColumn[] = [
  {
    key: 'id',
    label: 'ID',
    width: 80,
    align: 'center',
    sortable: true,
  },
  {
    key: 'name',
    label: '이름',
    width: 120,
    sortable: true,
  },
  {
    key: 'email',
    label: '이메일',
    width: 200,
    sortable: true,
  },
  {
    key: 'age',
    label: '나이',
    width: 80,
    align: 'center',
    sortable: true,
  },
  {
    key: 'department',
    label: '부서',
    width: 120,
    sortable: true,
  },
  {
    key: 'status',
    label: '상태',
    width: 100,
    align: 'center',
    render: value => (
      <span
        className={`px-2 py-1 rounded-full text-xs font-medium ${
          value === '활성'
            ? 'bg-green-100 text-green-800'
            : 'bg-red-100 text-red-800'
        }`}
      >
        {String(value)}
      </span>
    ),
  },
  {
    key: 'salary',
    label: '급여',
    width: 120,
    align: 'right',
    sortable: true,
    render: value => Number(value).toLocaleString() + '원',
  },
  {
    key: 'joinDate',
    label: '입사일',
    width: 120,
    align: 'center',
    sortable: true,
  },
];

export const Default: Story = {
  args: {
    data: sampleData,
    columns,
    size: 'md',
    variant: 'default',
  },
};

export const Bordered: Story = {
  args: {
    data: sampleData,
    columns,
    size: 'md',
    variant: 'bordered',
  },
};

export const Striped: Story = {
  args: {
    data: sampleData,
    columns,
    size: 'md',
    variant: 'striped',
  },
};

export const Hoverable: Story = {
  args: {
    data: sampleData,
    columns,
    size: 'md',
    variant: 'hoverable',
  },
};

export const Small: Story = {
  args: {
    data: sampleData,
    columns,
    size: 'sm',
    variant: 'default',
  },
};

export const Large: Story = {
  args: {
    data: sampleData,
    columns,
    size: 'lg',
    variant: 'default',
  },
};

export const Selectable: Story = {
  args: {
    data: sampleData,
    columns,
    size: 'md',
    variant: 'default',
    selectable: true,
  },
};

export const Loading: Story = {
  args: {
    data: [],
    columns,
    size: 'md',
    variant: 'default',
    loading: true,
  },
};

export const Empty: Story = {
  args: {
    data: [],
    columns,
    size: 'md',
    variant: 'default',
    emptyText: '데이터가 없습니다.',
  },
};

export const WithRowClick: Story = {
  args: {
    data: sampleData,
    columns,
    size: 'md',
    variant: 'default',
    onRowClick: (record, index) => {
      window.alert(`클릭된 행: ${record.name} (인덱스: ${index})`);
    },
  },
};

export const CustomStyling: Story = {
  args: {
    data: sampleData,
    columns,
    size: 'md',
    variant: 'default',
    className: 'shadow-lg',
    headerClassName: 'bg-blue-50',
    bodyClassName: 'bg-white',
    rowClassName: (_record, index) =>
      index % 2 === 0 ? 'bg-gray-50' : 'bg-white',
  },
};
