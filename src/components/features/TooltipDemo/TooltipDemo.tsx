'use client';

import { useState } from 'react';

import { Button } from '@/components/ui/Button';
import { Input } from '@/components/ui/Input';
import { Tooltip } from '@/components/ui/Tooltip';

const TooltipDemo = () => {
  const [customContent, setCustomContent] = useState('Custom tooltip content');
  const [delay, setDelay] = useState(0);
  const [offset, setOffset] = useState(8);

  return (
    <div className='min-h-screen bg-gray-50 p-8'>
      <div className='max-w-6xl mx-auto'>
        <h1 className='text-3xl font-bold text-gray-900 mb-8'>
          Tooltip 컴포넌트 데모
        </h1>

        {/* 기본 사용법 */}
        <section className='mb-12'>
          <h2 className='text-2xl font-semibold text-gray-800 mb-6'>
            기본 사용법
          </h2>
          <div className='flex gap-4 items-center'>
            <Tooltip content='기본 툴팁입니다'>
              <Button>기본 툴팁</Button>
            </Tooltip>

            <Tooltip content='위쪽 툴팁' placement='top'>
              <Button>위쪽</Button>
            </Tooltip>

            <Tooltip content='아래쪽 툴팁' placement='bottom'>
              <Button>아래쪽</Button>
            </Tooltip>

            <Tooltip content='왼쪽 툴팁' placement='left'>
              <Button>왼쪽</Button>
            </Tooltip>

            <Tooltip content='오른쪽 툴팁' placement='right'>
              <Button>오른쪽</Button>
            </Tooltip>
          </div>
        </section>

        {/* 트리거 타입 */}
        <section className='mb-12'>
          <h2 className='text-2xl font-semibold text-gray-800 mb-6'>
            트리거 타입
          </h2>
          <div className='flex gap-4 items-center'>
            <Tooltip content='마우스를 올려보세요' trigger='hover'>
              <Button>Hover</Button>
            </Tooltip>

            <Tooltip content='클릭해보세요' trigger='click'>
              <Button>Click</Button>
            </Tooltip>

            <Tooltip content='포커스해보세요' trigger='focus'>
              <Button>Focus</Button>
            </Tooltip>
          </div>
        </section>

        {/* 화살표 옵션 */}
        <section className='mb-12'>
          <h2 className='text-2xl font-semibold text-gray-800 mb-6'>
            화살표 옵션
          </h2>
          <div className='flex gap-4 items-center'>
            <Tooltip content='화살표 있음' arrow={true}>
              <Button>화살표 있음</Button>
            </Tooltip>

            <Tooltip content='화살표 없음' arrow={false}>
              <Button>화살표 없음</Button>
            </Tooltip>
          </div>
        </section>

        {/* 지연 시간 */}
        <section className='mb-12'>
          <h2 className='text-2xl font-semibold text-gray-800 mb-6'>
            지연 시간
          </h2>
          <div className='flex gap-4 items-center mb-4'>
            <Tooltip content='즉시 표시' delay={0}>
              <Button>즉시</Button>
            </Tooltip>

            <Tooltip content='500ms 지연' delay={500}>
              <Button>500ms</Button>
            </Tooltip>

            <Tooltip content='1000ms 지연' delay={1000}>
              <Button>1000ms</Button>
            </Tooltip>
          </div>
          <div className='text-sm text-gray-600'>
            지연 시간: {delay}ms
            <input
              type='range'
              min='0'
              max='2000'
              step='100'
              value={delay}
              onChange={e => setDelay(Number(e.target.value))}
              className='ml-2'
            />
          </div>
        </section>

        {/* 커스텀 컨텐츠 */}
        <section className='mb-12'>
          <h2 className='text-2xl font-semibold text-gray-800 mb-6'>
            커스텀 컨텐츠
          </h2>
          <div className='flex gap-4 items-center mb-4'>
            <Tooltip
              content={
                <div className='text-center'>
                  <div className='font-semibold text-white'>커스텀 툴팁</div>
                  <div className='text-xs text-gray-300'>
                    여러 줄로 구성된 툴팁입니다
                  </div>
                </div>
              }
            >
              <Button>커스텀 컨텐츠</Button>
            </Tooltip>

            <Tooltip
              content={
                <div className='flex items-center gap-2'>
                  <span className='w-2 h-2 bg-green-400 rounded-full'></span>
                  <span>상태 표시</span>
                </div>
              }
            >
              <Button>상태 표시</Button>
            </Tooltip>
          </div>

          <div className='mb-4'>
            <label className='block text-sm font-medium text-gray-700 mb-2'>
              커스텀 컨텐츠:
            </label>
            <Input
              value={customContent}
              onChange={e => setCustomContent(e.target.value)}
              className='w-64'
            />
          </div>

          <Tooltip content={customContent}>
            <Button>동적 컨텐츠</Button>
          </Tooltip>
        </section>

        {/* 오프셋 조정 */}
        <section className='mb-12'>
          <h2 className='text-2xl font-semibold text-gray-800 mb-6'>
            오프셋 조정
          </h2>
          <div className='flex gap-4 items-center mb-4'>
            <Tooltip content='오프셋 0px' offset={0}>
              <Button>0px</Button>
            </Tooltip>

            <Tooltip content='오프셋 16px' offset={16}>
              <Button>16px</Button>
            </Tooltip>

            <Tooltip content='오프셋 32px' offset={32}>
              <Button>32px</Button>
            </Tooltip>
          </div>
          <div className='text-sm text-gray-600'>
            오프셋: {offset}px
            <input
              type='range'
              min='0'
              max='50'
              step='2'
              value={offset}
              onChange={e => setOffset(Number(e.target.value))}
              className='ml-2'
            />
          </div>
        </section>

        {/* 비활성화 */}
        <section className='mb-12'>
          <h2 className='text-2xl font-semibold text-gray-800 mb-6'>
            비활성화
          </h2>
          <div className='flex gap-4 items-center'>
            <Tooltip content='이 툴팁은 비활성화되었습니다' disabled={true}>
              <Button>비활성화된 툴팁</Button>
            </Tooltip>

            <Tooltip content='이 툴팁은 활성화되었습니다' disabled={false}>
              <Button>활성화된 툴팁</Button>
            </Tooltip>
          </div>
        </section>

        {/* 실제 사용 예시 */}
        <section className='mb-12'>
          <h2 className='text-2xl font-semibold text-gray-800 mb-6'>
            실제 사용 예시
          </h2>
          <div className='bg-white p-6 rounded-lg shadow-sm border'>
            <div className='space-y-4'>
              <div className='flex items-center gap-2'>
                <label className='text-sm font-medium text-gray-700'>
                  이메일:
                </label>
                <Tooltip content='올바른 이메일 형식을 입력해주세요 (예: user@example.com)'>
                  <Input placeholder='이메일을 입력하세요' className='w-64' />
                </Tooltip>
              </div>

              <div className='flex items-center gap-2'>
                <label className='text-sm font-medium text-gray-700'>
                  비밀번호:
                </label>
                <Tooltip content='8자 이상, 영문, 숫자, 특수문자 포함'>
                  <Input
                    type='password'
                    placeholder='비밀번호를 입력하세요'
                    className='w-64'
                  />
                </Tooltip>
              </div>

              <div className='flex items-center gap-2'>
                <Button>저장</Button>
                <Tooltip content='변경사항을 저장합니다'>
                  <Button type='secondary'>취소</Button>
                </Tooltip>
              </div>
            </div>
          </div>
        </section>

        {/* 코드 예시 */}
        <section className='mb-12'>
          <h2 className='text-2xl font-semibold text-gray-800 mb-6'>사용법</h2>
          <div className='bg-gray-900 text-gray-100 p-6 rounded-lg overflow-x-auto'>
            <pre className='text-sm'>
              {`import { Tooltip } from '@/components/ui/Tooltip';
import { Button } from '@/components/ui/Button';

// 기본 사용법
<Tooltip content="툴팁 내용">
  <Button>버튼</Button>
</Tooltip>

// 위치 지정
<Tooltip content="위쪽 툴팁" placement="top">
  <Button>위쪽</Button>
</Tooltip>

// 트리거 타입
<Tooltip content="클릭 툴팁" trigger="click">
  <Button>클릭</Button>
</Tooltip>

// 커스텀 컨텐츠
<Tooltip
  content={
    <div>
      <div className="font-semibold">제목</div>
      <div className="text-sm">설명</div>
    </div>
  }
>
  <Button>커스텀</Button>
</Tooltip>

// 옵션들
<Tooltip
  content="툴팁"
  placement="bottom"
  trigger="hover"
  delay={500}
  arrow={true}
  offset={8}
  disabled={false}
>
  <Button>옵션들</Button>
</Tooltip>`}
            </pre>
          </div>
        </section>
      </div>
    </div>
  );
};

export default TooltipDemo;
