'use client';
import { useState } from 'react';

import { Toggle } from '@/components/ui/Toggle';
import { ColorVariant, CommonSize } from '@/constant/ui/common';

const ToggleTest = () => {
  const [notifications, setNotifications] = useState(true);
  const [darkMode, setDarkMode] = useState(false);
  const [autoSave, setAutoSave] = useState(false);
  return (
    <div className="min-h-screen bg-black  p-8">
      <div className="max-w-2xl mx-auto">
        <h1 className="text-3xl font-bold   mb-8">토글 스위치 테스트</h1>

        <div className="space-y-6">
          <div className="p-6 rounded-lg shadow">
            <h2 className="text-xl font-semibold   mb-4">기본 토글들</h2>

            <div className="space-y-4">
              <Toggle
                label="알림 받기"
                checked={notifications}
                onChange={setNotifications}
                helperText="이메일과 푸시 알림을 받으려면 활성화하세요"
              />

              <Toggle
                label="다크 모드"
                checked={darkMode}
                onChange={setDarkMode}
                variant={ColorVariant.SUCCESS}
                helperText="어두운 테마로 전환합니다"
              />

              <Toggle
                label="자동 저장"
                checked={autoSave}
                onChange={setAutoSave}
                variant={ColorVariant.WARNING}
                helperText="작업 내용을 자동으로 저장합니다"
              />
            </div>
          </div>

          <div className="p-6 rounded-lg shadow">
            <h2 className="text-xl font-semibold text-primary  mb-4">
              다양한 크기
            </h2>

            <div className="space-y-4">
              <Toggle size={CommonSize.SMALL} label="Small" />
              <Toggle size={CommonSize.MEDIUM} label="Medium" />
              <Toggle size={CommonSize.LARGE} label="Large" />
            </div>
          </div>

          <div className="p-6 rounded-lg shadow">
            <h2 className="text-xl font-semibold text-primary  mb-4">
              다양한 변형
            </h2>

            <div className="space-y-4">
              <Toggle variant={ColorVariant.PRIMARY} label="Default" checked />
              <Toggle variant={ColorVariant.SUCCESS} label="Success" checked />
              <Toggle variant={ColorVariant.WARNING} label="Warning" checked />
              <Toggle variant={ColorVariant.ERROR} label="Danger" checked />
            </div>
          </div>

          <div className="p-6 rounded-lg shadow">
            <h2 className="text-xl font-semibold text-primary  mb-4">
              비활성화된 토글
            </h2>

            <div className="space-y-4">
              <Toggle disabled label="비활성화된 토글" />
              <Toggle disabled checked label="비활성화된 토글 (체크됨)" />
            </div>
          </div>

          <div className="bg-white  p-6 rounded-lg shadow">
            <h2 className="text-xl font-semibold text-primary  mb-4">
              현재 상태
            </h2>

            <div className="text-sm text-primary  space-y-2">
              <p>알림 받기: {notifications ? '활성화' : '비활성화'}</p>
              <p>다크 모드: {darkMode ? '활성화' : '비활성화'}</p>
              <p>자동 저장: {autoSave ? '활성화' : '비활성화'}</p>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default ToggleTest;
