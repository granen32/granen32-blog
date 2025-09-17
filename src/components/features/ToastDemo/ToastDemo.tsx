'use client';

import React from 'react';

import { Button } from '@/components/ui/Button';
import { useToastActions } from '@/components/ui/Toast';

const ToastDemo: React.FC = () => {
  const {
    showSuccess,
    showError,
    showWarning,
    showInfo,
    showToast,
    clearAllToasts,
  } = useToastActions();

  const handleSuccess = () => {
    showSuccess('작업이 성공적으로 완료되었습니다!', '성공');
  };

  const handleError = () => {
    showError('오류가 발생했습니다. 다시 시도해주세요.', '오류');
  };

  const handleWarning = () => {
    showWarning('주의가 필요한 상황입니다.', '경고');
  };

  const handleInfo = () => {
    showInfo('새로운 정보가 있습니다.', '정보');
  };

  const handleCustom = () => {
    showToast('커스텀 토스트 메시지입니다.', {
      type: 'default',
      title: '커스텀',
      duration: 3000,
    });
  };

  const handleLongMessage = () => {
    showInfo(
      '이것은 매우 긴 메시지입니다. 토스트가 어떻게 긴 텍스트를 처리하는지 확인할 수 있습니다. 텍스트가 길어도 레이아웃이 깨지지 않고 적절히 표시됩니다.',
      '긴 메시지'
    );
  };

  const handleNoIcon = () => {
    showToast('아이콘 없는 토스트입니다.', {
      type: 'info',
      title: '아이콘 없음',
      showIcon: false,
    });
  };

  const handleNoCloseButton = () => {
    showToast('닫기 버튼 없는 토스트입니다.', {
      type: 'warning',
      title: '닫기 버튼 없음',
      showCloseButton: false,
      duration: 10000,
    });
  };

  return (
    <div className='p-8 max-w-4xl mx-auto'>
      <h1 className='text-heading-2xl text-primary mb-8'>Toast UI 데모</h1>

      <div className='space-y-6'>
        <section>
          <h2 className='text-heading-lg text-primary mb-4'>
            기본 토스트 타입
          </h2>
          <div className='flex flex-wrap gap-4'>
            <Button onClick={handleSuccess} type='primary'>
              성공 토스트
            </Button>
            <Button onClick={handleError} type='secondary'>
              오류 토스트
            </Button>
            <Button onClick={handleWarning} type='secondary'>
              경고 토스트
            </Button>
            <Button onClick={handleInfo} type='secondary'>
              정보 토스트
            </Button>
          </div>
        </section>

        <section>
          <h2 className='text-heading-lg text-primary mb-4'>커스텀 옵션</h2>
          <div className='flex flex-wrap gap-4'>
            <Button onClick={handleCustom} type='secondary'>
              커스텀 토스트
            </Button>
            <Button onClick={handleLongMessage} type='secondary'>
              긴 메시지
            </Button>
            <Button onClick={handleNoIcon} type='secondary'>
              아이콘 없음
            </Button>
            <Button onClick={handleNoCloseButton} type='secondary'>
              닫기 버튼 없음
            </Button>
          </div>
        </section>

        <section>
          <h2 className='text-heading-lg text-primary mb-4'>토스트 관리</h2>
          <div className='flex flex-wrap gap-4'>
            <Button onClick={clearAllToasts} type='secondary'>
              모든 토스트 지우기
            </Button>
          </div>
        </section>

        <section>
          <h2 className='text-heading-lg text-primary mb-4'>사용법</h2>
          <div className='bg-bg-secondary p-6 rounded-lg'>
            <pre className='text-body-sm text-primary overflow-x-auto'>
              {`import { useToastActions } from '@/components/ui/Toast';

const { showSuccess, showError, showWarning, showInfo } = useToastActions();

// 기본 사용법
showSuccess('성공 메시지', '제목', 5000);
showError('오류 메시지', '제목', 5000);
showWarning('경고 메시지', '제목', 5000);
showInfo('정보 메시지', '제목', 5000);

// 커스텀 옵션
showToast('메시지', {
  type: 'success',
  title: '제목',
  duration: 3000,
  showIcon: true,
  showCloseButton: true,
});`}
            </pre>
          </div>
        </section>
      </div>
    </div>
  );
};

export default ToastDemo;
