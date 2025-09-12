import type { Meta, StoryObj } from '@storybook/nextjs';

import ProgressBar from './ProgressBar';

import { ColorVariant, CommonSize } from '@/constant/ui/common';

const meta: Meta<typeof ProgressBar> = {
  title: 'UI/ProgressBar',
  component: ProgressBar,
  parameters: {
    layout: 'centered',
    docs: {
      description: {
        component: '진행률을 시각적으로 표시하는 프로그레스 바 컴포넌트입니다.',
      },
    },
  },
  argTypes: {
    value: {
      control: { type: 'range', min: 0, max: 100, step: 1 },
      description: '현재 진행률 값',
    },
    max: {
      control: { type: 'number' },
      description: '최대값 (기본값: 100)',
    },
    size: {
      control: { type: 'select' },
      options: Object.values(CommonSize),
      description: '프로그레스 바 크기',
    },
    variant: {
      control: { type: 'select' },
      options: Object.values(ColorVariant),
      description: '색상 변형',
    },
    showLabel: {
      control: { type: 'boolean' },
      description: '라벨 표시 여부',
    },
    showPercentage: {
      control: { type: 'boolean' },
      description: '퍼센트 표시 여부',
    },
    label: {
      control: { type: 'text' },
      description: '커스텀 라벨 텍스트',
    },
    animated: {
      control: { type: 'boolean' },
      description: '애니메이션 효과',
    },
    striped: {
      control: { type: 'boolean' },
      description: '줄무늬 패턴',
    },
  },
  tags: ['autodocs'],
};

export default meta;
type Story = StoryObj<typeof meta>;

// 기본 스토리
export const Default: Story = {
  args: {
    value: 50,
    max: 100,
  },
};

// 다양한 진행률
export const ProgressLevels: Story = {
  render: () => (
    <div className="space-y-4 w-80">
      <ProgressBar value={25} showLabel showPercentage label="25% 진행" />
      <ProgressBar value={50} showLabel showPercentage label="50% 진행" />
      <ProgressBar value={75} showLabel showPercentage label="75% 진행" />
      <ProgressBar value={100} showLabel showPercentage label="완료" />
    </div>
  ),
};

// 다양한 크기
export const Sizes: Story = {
  render: () => (
    <div className="space-y-4 w-80">
      <ProgressBar value={60} size={CommonSize.SMALL} showLabel label="Small" />
      <ProgressBar
        value={60}
        size={CommonSize.MEDIUM}
        showLabel
        label="Medium"
      />
      <ProgressBar value={60} size={CommonSize.LARGE} showLabel label="Large" />
    </div>
  ),
};

// 다양한 색상 변형
export const Variants: Story = {
  render: () => (
    <div className="space-y-4 w-80">
      <ProgressBar
        value={60}
        variant={ColorVariant.PRIMARY}
        showLabel
        label="Primary"
      />
      <ProgressBar
        value={60}
        variant={ColorVariant.SUCCESS}
        showLabel
        label="Success"
      />
      <ProgressBar
        value={60}
        variant={ColorVariant.WARNING}
        showLabel
        label="Warning"
      />
      <ProgressBar
        value={60}
        variant={ColorVariant.ERROR}
        showLabel
        label="Error"
      />
      <ProgressBar
        value={60}
        variant={ColorVariant.INFO}
        showLabel
        label="Info"
      />
      <ProgressBar
        value={60}
        variant={ColorVariant.SECONDARY}
        showLabel
        label="Secondary"
      />
    </div>
  ),
};

// 애니메이션 효과
export const Animated: Story = {
  render: () => (
    <div className="space-y-4 w-80">
      <ProgressBar value={60} animated showLabel label="Animated" />
      <ProgressBar value={60} striped showLabel label="Striped" />
      <ProgressBar
        value={60}
        animated
        striped
        showLabel
        label="Animated + Striped"
      />
    </div>
  ),
};

// 퍼센트 표시
export const WithPercentage: Story = {
  render: () => (
    <div className="space-y-4 w-80">
      <ProgressBar value={30} showPercentage />
      <ProgressBar value={60} showLabel showPercentage label="진행률" />
    </div>
  ),
};

// 커스텀 최대값
export const CustomMax: Story = {
  render: () => (
    <div className="space-y-4 w-80">
      <ProgressBar value={3} max={10} showLabel showPercentage label="3/10" />
      <ProgressBar value={7} max={10} showLabel showPercentage label="7/10" />
      <ProgressBar
        value={150}
        max={200}
        showLabel
        showPercentage
        label="150/200"
      />
    </div>
  ),
};

// 다크 모드 대응
export const DarkMode: Story = {
  parameters: {
    backgrounds: { default: 'dark' },
  },
  render: () => (
    <div className="space-y-4 w-80">
      <ProgressBar value={40} showLabel showPercentage label="다크 모드" />
      <ProgressBar
        value={70}
        variant={ColorVariant.SUCCESS}
        showLabel
        showPercentage
        label="성공"
      />
      <ProgressBar
        value={90}
        variant={ColorVariant.WARNING}
        showLabel
        showPercentage
        label="경고"
      />
    </div>
  ),
};

// 실제 사용 예시
export const RealWorldExample: Story = {
  render: () => (
    <div className="space-y-6 w-96 p-4">
      <div>
        <h3 className="text-lg font-semibold mb-2">파일 업로드</h3>
        <ProgressBar
          value={75}
          variant={ColorVariant.PRIMARY}
          showLabel
          showPercentage
          label="업로드 중..."
        />
      </div>

      <div>
        <h3 className="text-lg font-semibold mb-2">설치 진행률</h3>
        <ProgressBar
          value={45}
          variant={ColorVariant.INFO}
          showLabel
          showPercentage
          label="설치 중..."
        />
      </div>

      <div>
        <h3 className="text-lg font-semibold mb-2">배터리 상태</h3>
        <ProgressBar
          value={20}
          variant={ColorVariant.ERROR}
          showLabel
          showPercentage
          label="배터리 부족"
        />
      </div>

      <div>
        <h3 className="text-lg font-semibold mb-2">작업 완료</h3>
        <ProgressBar
          value={100}
          variant={ColorVariant.SUCCESS}
          showLabel
          showPercentage
          label="완료"
        />
      </div>
    </div>
  ),
};
