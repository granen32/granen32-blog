import type { Meta, StoryObj } from '@storybook/nextjs';

import Select, { SelectOption } from './Select';

const meta: Meta<typeof Select> = {
  title: 'UI/Select',
  component: Select,
  parameters: {
    layout: 'centered',
  },
  tags: ['autodocs'],
  argTypes: {
    className: {
      control: 'text',
      description: '추가 CSS 클래스',
    },
    label: {
      control: 'text',
      description: '라벨 텍스트',
    },
    placeholder: {
      control: 'text',
      description: '플레이스홀더 텍스트',
    },
    disabled: {
      control: 'boolean',
      description: '비활성화 상태',
    },
    required: {
      control: 'boolean',
      description: '필수 입력 여부',
    },
    error: {
      control: 'text',
      description: '에러 메시지',
    },
    helperText: {
      control: 'text',
      description: '도움말 텍스트',
    },
  },
};

export default meta;
type Story = StoryObj<typeof meta>;

// 샘플 옵션 데이터
const sampleOptions: SelectOption[] = [
  { value: 'option1', name: '옵션 1', description: '첫 번째 옵션입니다' },
  { value: 'option2', name: '옵션 2', description: '두 번째 옵션입니다' },
  { value: 'option3', name: '옵션 3', description: '세 번째 옵션입니다' },
  { value: 'option4', name: '옵션 4', description: '네 번째 옵션입니다' },
  { value: 'option5', name: '옵션 5', description: '다섯 번째 옵션입니다' },
];

const countryOptions: SelectOption[] = [
  { value: 'kr', name: '대한민국', description: 'South Korea' },
  { value: 'us', name: '미국', description: 'United States' },
  { value: 'jp', name: '일본', description: 'Japan' },
  { value: 'cn', name: '중국', description: 'China' },
  { value: 'gb', name: '영국', description: 'United Kingdom' },
];

const statusOptions: SelectOption[] = [
  { value: 'active', name: '활성', description: '현재 활성 상태' },
  { value: 'inactive', name: '비활성', description: '현재 비활성 상태' },
  {
    value: 'pending',
    name: '대기중',
    description: '승인 대기 중',
    disabled: true,
  },
  { value: 'completed', name: '완료', description: '작업 완료됨' },
];

const userOptions: SelectOption[] = [
  { value: 'tom', name: 'Tom Cook', description: 'Frontend Developer' },
  { value: 'wade', name: 'Wade Cooper', description: 'Backend Developer' },
  { value: 'arlene', name: 'Arlene Mccoy', description: 'UI/UX Designer' },
  { value: 'devon', name: 'Devon Webb', description: 'Product Manager' },
  { value: 'tanya', name: 'Tanya Fox', description: 'Marketing Manager' },
  { value: 'hellen', name: 'Hellen Schmidt', description: 'Data Analyst' },
  { value: 'caroline', name: 'Caroline Schultz', description: 'QA Engineer' },
];

export const Default: Story = {
  args: {
    label: '기본 Select',
    options: sampleOptions,
    placeholder: '옵션을 선택해주세요',
  },
};

export const WithSearch: Story = {
  args: {
    label: '검색 가능한 Select',
    options: userOptions,
    placeholder: '사용자를 검색하여 선택해주세요',
    searchable: true,
    helperText: '이름으로 검색할 수 있습니다',
  },
};

export const WithLabel: Story = {
  args: {
    label: '국가 선택',
    options: countryOptions,
    placeholder: '국가를 선택해주세요',
    required: true,
  },
};

export const WithError: Story = {
  args: {
    label: '상태 선택',
    options: statusOptions,
    placeholder: '상태를 선택해주세요',
    error: '필수 항목입니다',
    required: true,
  },
};

export const WithHelperText: Story = {
  args: {
    label: '담당자 선택',
    options: userOptions,
    placeholder: '담당자를 선택해주세요',
    helperText: '프로젝트 담당자를 선택해주세요',
    searchable: true,
  },
};

export const Disabled: Story = {
  args: {
    label: '비활성화된 Select',
    options: sampleOptions,
    placeholder: '비활성화된 상태',
    disabled: true,
  },
};

export const WithDisabledOptions: Story = {
  args: {
    label: '일부 옵션이 비활성화된 Select',
    options: statusOptions,
    placeholder: '상태를 선택해주세요',
  },
};

export const WithoutLabel: Story = {
  args: {
    options: userOptions,
    placeholder: '라벨 없는 Select',
    searchable: true,
  },
};

export const Controlled: Story = {
  args: {
    label: '제어된 Select',
    options: userOptions,
    value: 'wade',
    placeholder: '제어된 상태',
    searchable: true,
  },
};

export const CustomHeight: Story = {
  args: {
    label: '긴 목록',
    options: [...userOptions, ...countryOptions, ...statusOptions],
    placeholder: '옵션을 선택해주세요',
    searchable: true,
    maxHeight: 150,
    helperText: '최대 높이가 150px로 제한됩니다',
  },
};

export const DarkTheme: Story = {
  args: {
    label: '다크 테마',
    options: userOptions,
    placeholder: '다크 테마 Select',
    searchable: true,
    helperText: '다크 테마에서도 잘 보입니다',
  },
  parameters: {
    backgrounds: {
      default: 'dark',
    },
  },
};
