import type { Meta, StoryObj } from '@storybook/nextjs';

import { useToastActions } from '../../../hooks/useToastActions';
import { Button } from '../Button';

import Toast from './Toast';
import { ToastProvider } from './ToastProvider';

const meta: Meta<typeof Toast> = {
  title: 'UI/Toast',
  component: Toast,
  parameters: {
    layout: 'centered',
  },
  tags: ['autodocs'],
  argTypes: {
    type: {
      control: { type: 'select' },
      options: ['success', 'error', 'warning', 'info', 'default'],
    },
    showCloseButton: {
      control: { type: 'boolean' },
    },
    showIcon: {
      control: { type: 'boolean' },
    },
    duration: {
      control: { type: 'number' },
    },
  },
};

export default meta;
type Story = StoryObj<typeof meta>;

// Toast Provider로 감싸는 래퍼 컴포넌트
const ToastWrapper = ({ children }: { children: React.ReactNode }) => (
  <ToastProvider position='top-right' maxToasts={5}>
    {children}
  </ToastProvider>
);

// Toast 액션을 사용하는 데모 컴포넌트
const ToastDemo = () => {
  const { showSuccess, showError, showWarning, showInfo, showToast } =
    useToastActions();

  return (
    <div className='space-y-4'>
      <div className='flex flex-wrap gap-2'>
        <Button
          onClick={() => showSuccess('성공 메시지입니다!', '성공')}
          type='primary'
        >
          성공 토스트
        </Button>
        <Button
          onClick={() => showError('오류가 발생했습니다.', '오류')}
          type='secondary'
        >
          오류 토스트
        </Button>
        <Button
          onClick={() => showWarning('주의가 필요합니다.', '경고')}
          type='secondary'
        >
          경고 토스트
        </Button>
        <Button
          onClick={() => showInfo('새로운 정보가 있습니다.', '정보')}
          type='secondary'
        >
          정보 토스트
        </Button>
        <Button
          onClick={() =>
            showToast('기본 토스트입니다.', { type: 'default', title: '기본' })
          }
          type='secondary'
        >
          기본 토스트
        </Button>
      </div>
    </div>
  );
};

export const Default: Story = {
  render: () => (
    <ToastWrapper>
      <ToastDemo />
    </ToastWrapper>
  ),
};

export const Success: Story = {
  render: () => (
    <Toast
      id='success-toast'
      type='success'
      title='성공'
      message='작업이 성공적으로 완료되었습니다!'
      showCloseButton={true}
      showIcon={true}
    />
  ),
};

export const Error: Story = {
  render: () => (
    <Toast
      id='error-toast'
      type='error'
      title='오류'
      message='오류가 발생했습니다. 다시 시도해주세요.'
      showCloseButton={true}
      showIcon={true}
    />
  ),
};

export const Warning: Story = {
  render: () => (
    <Toast
      id='warning-toast'
      type='warning'
      title='경고'
      message='주의가 필요한 상황입니다.'
      showCloseButton={true}
      showIcon={true}
    />
  ),
};

export const Info: Story = {
  render: () => (
    <Toast
      id='info-toast'
      type='info'
      title='정보'
      message='새로운 정보가 있습니다.'
      showCloseButton={true}
      showIcon={true}
    />
  ),
};

export const WithoutIcon: Story = {
  render: () => (
    <Toast
      id='no-icon-toast'
      type='info'
      title='아이콘 없음'
      message='아이콘이 없는 토스트입니다.'
      showCloseButton={true}
      showIcon={false}
    />
  ),
};

export const WithoutCloseButton: Story = {
  render: () => (
    <Toast
      id='no-close-toast'
      type='warning'
      title='닫기 버튼 없음'
      message='닫기 버튼이 없는 토스트입니다. 자동으로 사라집니다.'
      showCloseButton={false}
      showIcon={true}
      duration={5000}
    />
  ),
};

export const LongMessage: Story = {
  render: () => (
    <Toast
      id='long-message-toast'
      type='info'
      title='긴 메시지'
      message='이것은 매우 긴 메시지입니다. 토스트가 어떻게 긴 텍스트를 처리하는지 확인할 수 있습니다. 텍스트가 길어도 레이아웃이 깨지지 않고 적절히 표시됩니다.'
      showCloseButton={true}
      showIcon={true}
    />
  ),
};

export const CustomDuration: Story = {
  render: () => (
    <Toast
      id='custom-duration-toast'
      type='success'
      title='커스텀 지속시간'
      message='이 토스트는 3초 후에 자동으로 사라집니다.'
      showCloseButton={true}
      showIcon={true}
      duration={3000}
    />
  ),
};
