'use client';

import { useState } from 'react';

import TestComponent from '@/components/TestComponent';
import { Button } from '@/components/ui/Button/Button';
import { Section } from '@/components/ui/Layout';

export default function TestPage() {
  const [currentTest, setCurrentTest] = useState('default');

  const testConfigs = {
    default: {
      title: '기본 테스트',
      description: '기본적인 UI 컴포넌트 테스트입니다.',
      initialValue: '',
      showProgress: false,
    },
    withProgress: {
      title: '진행률 바 테스트',
      description: '진행률 바가 포함된 테스트입니다.',
      initialValue: '진행률 테스트',
      showProgress: true,
    },
    fullFeatured: {
      title: '전체 기능 테스트',
      description: '모든 기능이 활성화된 테스트입니다.',
      initialValue: '완전한 테스트',
      showProgress: true,
    },
  };

  return (
    <div className='p-8'>
      <div className='max-w-6xl mx-auto'>
        <div className='mb-8'>
          <h1 className='text-4xl font-bold text-gray-900 mb-4'>
            🧪 테스트 페이지
          </h1>
          <p className='text-lg text-gray-600'>
            다양한 UI 컴포넌트들을 테스트하고 확인할 수 있는 페이지입니다.
          </p>
        </div>

        <div className='grid lg:grid-cols-4 gap-8'>
          {/* 테스트 선택 사이드바 */}
          <div className='lg:col-span-1'>
            <Section className='p-4'>
              <h2 className='text-lg font-semibold text-gray-900 mb-4'>
                테스트 유형
              </h2>
              <div className='space-y-2'>
                {Object.entries(testConfigs).map(([key, config]) => (
                  <Button
                    key={key}
                    onClick={() => setCurrentTest(key)}
                    type={currentTest === key ? 'primary' : 'secondary'}
                    className='w-full justify-start'
                  >
                    {config.title}
                  </Button>
                ))}
              </div>
            </Section>
          </div>

          {/* 테스트 컴포넌트 영역 */}
          <div className='lg:col-span-3'>
            <TestComponent
              {...testConfigs[currentTest as keyof typeof testConfigs]}
            />
          </div>
        </div>

        {/* 추가 정보 */}
        <div className='mt-12 bg-blue-50 border border-blue-200 rounded-lg p-6'>
          <h3 className='text-lg font-semibold text-blue-900 mb-2'>
            테스트 가이드
          </h3>
          <div className='text-blue-800 space-y-2'>
            <p>
              • <strong>기본 테스트:</strong> 입력 필드와 토글 스위치를
              테스트합니다.
            </p>
            <p>
              • <strong>진행률 바 테스트:</strong> 진행률 바 조작 기능을
              포함합니다.
            </p>
            <p>
              • <strong>전체 기능 테스트:</strong> 모든 기능이 활성화된 상태로
              테스트합니다.
            </p>
            <p>
              • 각 컴포넌트의 상태는 하단의 "현재 상태" 섹션에서 확인할 수
              있습니다.
            </p>
          </div>
        </div>
      </div>
    </div>
  );
}
