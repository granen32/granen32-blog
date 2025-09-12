'use client';

import { useState } from 'react';

import { ProgressBar } from '@/components/ui/ProgressBar';
import { ColorVariant, CommonSize } from '@/constant/ui/common';

const ProgressBarExample = () => {
  const [progress, setProgress] = useState(0);
  const [isLoading, setIsLoading] = useState(false);

  // 자동 진행률 시뮬레이션
  const simulateProgress = () => {
    setIsLoading(true);
    setProgress(0);

    const interval = setInterval(() => {
      setProgress(prev => {
        if (prev >= 100) {
          clearInterval(interval);
          setIsLoading(false);
          return 100;
        }
        return prev + Math.random() * 10;
      });
    }, 200);
  };

  // 수동 진행률 조절
  const handleProgressChange = (value: number) => {
    setProgress(Math.max(0, Math.min(100, value)));
  };

  return (
    <div className="p-6 max-w-4xl mx-auto space-y-8">
      <div className="text-center">
        <h1 className="text-3xl font-bold text-primary  mb-2">
          ProgressBar 컴포넌트 예제
        </h1>
        <p className="text-primary ">
          다양한 ProgressBar 사용 예시를 확인해보세요
        </p>
      </div>

      {/* 기본 사용법 */}
      <section className="space-y-4">
        <h2 className="text-xl font-semibold text-primary ">기본 사용법</h2>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          <div className="p-4 border border-gray-200  rounded-lg">
            <h3 className="text-sm font-medium text-primary  mb-2">
              기본 ProgressBar
            </h3>
            <ProgressBar value={progress} />
          </div>
          <div className="p-4 border border-gray-200  rounded-lg">
            <h3 className="text-sm font-medium text-primary  mb-2">
              라벨과 퍼센트 표시
            </h3>
            <ProgressBar
              value={progress}
              showLabel
              showPercentage
              label="진행률"
            />
          </div>
        </div>
      </section>

      {/* 크기별 예제 */}
      <section className="space-y-4">
        <h2 className="text-xl font-semibold text-primary ">다양한 크기</h2>
        <div className="space-y-4 p-4 border border-gray-200  rounded-lg">
          <ProgressBar
            value={60}
            size={CommonSize.SMALL}
            showLabel
            label="Small (h-2)"
          />
          <ProgressBar
            value={60}
            size={CommonSize.MEDIUM}
            showLabel
            label="Medium (h-3)"
          />
          <ProgressBar
            value={60}
            size={CommonSize.LARGE}
            showLabel
            label="Large (h-4)"
          />
        </div>
      </section>

      {/* 색상 변형 예제 */}
      <section className="space-y-4">
        <h2 className="text-xl font-semibold text-primary ">색상 변형</h2>
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
          <ProgressBar
            value={75}
            variant={ColorVariant.PRIMARY}
            showLabel
            showPercentage
            label="Primary"
          />
          <ProgressBar
            value={75}
            variant={ColorVariant.SUCCESS}
            showLabel
            showPercentage
            label="Success"
          />
          <ProgressBar
            value={75}
            variant={ColorVariant.WARNING}
            showLabel
            showPercentage
            label="Warning"
          />
          <ProgressBar
            value={75}
            variant={ColorVariant.ERROR}
            showLabel
            showPercentage
            label="Error"
          />
          <ProgressBar
            value={75}
            variant={ColorVariant.INFO}
            showLabel
            showPercentage
            label="Info"
          />
          <ProgressBar
            value={75}
            variant={ColorVariant.SECONDARY}
            showLabel
            showPercentage
            label="Secondary"
          />
        </div>
      </section>

      {/* 애니메이션 및 효과 */}
      <section className="space-y-4">
        <h2 className="text-xl font-semibold text-primary ">
          애니메이션 및 효과
        </h2>
        <div className="space-y-4 p-4 border border-gray-200  rounded-lg">
          <ProgressBar value={60} animated showLabel label="애니메이션 효과" />
          <ProgressBar value={60} striped showLabel label="줄무늬 패턴" />
          <ProgressBar
            value={60}
            animated
            striped
            showLabel
            label="애니메이션 + 줄무늬"
          />
        </div>
      </section>

      {/* 인터랙티브 예제 */}
      <section className="space-y-4">
        <h2 className="text-xl font-semibold text-primary ">인터랙티브 예제</h2>
        <div className="p-4 border border-gray-200  rounded-lg space-y-4">
          <div className="flex flex-wrap gap-2">
            <button
              onClick={simulateProgress}
              disabled={isLoading}
              className="px-4 py-2 bg-blue-600 text-primary rounded-md hover:bg-blue-700 disabled:opacity-50 disabled:cursor-not-allowed"
            >
              {isLoading ? '진행 중...' : '자동 진행 시뮬레이션'}
            </button>
            <button
              onClick={() => setProgress(0)}
              className="px-4 py-2 bg-gray-600 text-primary rounded-md hover:bg-gray-700"
            >
              리셋
            </button>
          </div>

          <div className="space-y-2">
            <label className="block text-sm font-medium text-primary ">
              진행률: {Math.round(progress)}%
            </label>
            <input
              type="range"
              min="0"
              max="100"
              value={progress}
              onChange={e => handleProgressChange(Number(e.target.value))}
              className="w-full h-2 bg-gray-200 rounded-lg appearance-none cursor-pointer "
            />
          </div>

          <ProgressBar
            value={progress}
            showLabel
            showPercentage
            label="수동 조절"
          />
        </div>
      </section>

      {/* 실제 사용 시나리오 */}
      <section className="space-y-4">
        <h2 className="text-xl font-semibold text-primary ">
          실제 사용 시나리오
        </h2>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          <div className="p-4 border border-gray-200  rounded-lg">
            <h3 className="text-sm font-medium text-primary  mb-2">
              파일 업로드
            </h3>
            <ProgressBar
              value={85}
              variant={ColorVariant.PRIMARY}
              showLabel
              showPercentage
              label="업로드 중..."
            />
          </div>

          <div className="p-4 border border-gray-200  rounded-lg">
            <h3 className="text-sm font-medium text-primary  mb-2">
              설치 진행률
            </h3>
            <ProgressBar
              value={45}
              variant={ColorVariant.INFO}
              showLabel
              showPercentage
              label="설치 중..."
            />
          </div>

          <div className="p-4 border border-gray-200  rounded-lg">
            <h3 className="text-sm font-medium text-primary  mb-2">
              배터리 상태
            </h3>
            <ProgressBar
              value={20}
              variant={ColorVariant.ERROR}
              showLabel
              showPercentage
              label="배터리 부족"
            />
          </div>

          <div className="p-4 border border-gray-200  rounded-lg">
            <h3 className="text-sm font-medium text-primary  mb-2">
              작업 완료
            </h3>
            <ProgressBar
              value={100}
              variant={ColorVariant.SUCCESS}
              showLabel
              showPercentage
              label="완료"
            />
          </div>
        </div>
      </section>

      {/* 커스텀 최대값 예제 */}
      <section className="space-y-4">
        <h2 className="text-xl font-semibold text-primary ">커스텀 최대값</h2>
        <div className="space-y-4 p-4 border border-gray-200  rounded-lg">
          <ProgressBar
            value={3}
            max={10}
            showLabel
            showPercentage
            label="3/10 완료"
          />
          <ProgressBar
            value={7}
            max={10}
            showLabel
            showPercentage
            label="7/10 완료"
          />
          <ProgressBar
            value={150}
            max={200}
            showLabel
            showPercentage
            label="150/200 완료"
          />
        </div>
      </section>
    </div>
  );
};

export default ProgressBarExample;
