'use client';

import { useRef, useState } from 'react';

import { Select, SelectOption } from '@/components/ui/Select';

const SelectExample = () => {
  const selectRef = useRef<HTMLDivElement>(null);
  const [selectedValue, setSelectedValue] = useState<string | number>('');
  const [selectedOption, setSelectedOption] = useState<SelectOption | null>(
    null
  );

  // 샘플 옵션 데이터
  const countryOptions: SelectOption[] = [
    { value: 'kr', name: '대한민국' },
    { value: 'us', name: '미국' },
    { value: 'jp', name: '일본' },
    { value: 'cn', name: '중국' },
    { value: 'gb', name: '영국' },
  ];

  const statusOptions: SelectOption[] = [
    { value: 'active', name: '활성' },
    { value: 'inactive', name: '비활성' },
    { value: 'pending', name: '대기중', disabled: true },
    { value: 'completed', name: '완료' },
  ];

  // 사용자 옵션 데이터
  const userOptions: SelectOption[] = [
    { value: 'tom', name: 'Tom Cook', description: 'Frontend Developer' },
    { value: 'wade', name: 'Wade Cooper', description: 'Backend Developer' },
    { value: 'arlene', name: 'Arlene Mccoy', description: 'UI/UX Designer' },
    { value: 'devon', name: 'Devon Webb', description: 'Product Manager' },
    { value: 'tanya', name: 'Tanya Fox', description: 'Marketing Manager' },
    { value: 'hellen', name: 'Hellen Schmidt', description: 'Data Analyst' },
    { value: 'caroline', name: 'Caroline Schultz', description: 'QA Engineer' },
  ];

  // 섹션별 개별 이벤트 핸들러
  const handleCountryChange = (
    value: string | number,
    option: SelectOption
  ) => {
    setSelectedValue(value);
    setSelectedOption(option);
    console.log('[기본 Select] 선택된 값:', value, '옵션:', option);
  };

  const handleStatusRequiredChange = (
    value: string | number,
    option: SelectOption
  ) => {
    console.log('[필수 Select] 선택된 값:', value, '옵션:', option);
  };

  const handleCategoryErrorChange = (
    value: string | number,
    option: SelectOption
  ) => {
    console.log('[에러 Select] 선택된 값:', value, '옵션:', option);
  };

  const handleControlledChange = (
    value: string | number,
    option: SelectOption
  ) => {
    setSelectedValue(value);
    setSelectedOption(option);
    console.log('[제어된 Select] 선택된 값:', value, '옵션:', option);
  };

  const handleSearchableChange = (
    value: string | number,
    option: SelectOption
  ) => {
    console.log('[검색 Select] 선택된 값:', value, '옵션:', option);
  };

  const handleWithDescChange = (
    value: string | number,
    option: SelectOption
  ) => {
    console.log('[설명 Select] 선택된 값:', value, '옵션:', option);
  };

  const handleFocus = () => {
    selectRef.current?.focus();
  };
  return (
    <div className="min-h-screen bg-black  py-8">
      <div className="max-w-2xl mx-auto px-4">
        <h1 className="text-3xl font-bold text-black  mb-8">
          Select 컴포넌트 테스트
        </h1>

        <div className="space-y-8">
          {/* 기본 Select */}
          <div className="bg-white  p-6 rounded-lg shadow">
            <h2 className="text-xl font-semibold text-black  mb-4">
              기본 Select
            </h2>
            <Select
              ref={selectRef}
              label="국가 선택"
              options={countryOptions}
              placeholder="국가를 선택해주세요"
              onChange={handleCountryChange}
              helperText="원하는 국가를 선택해주세요"
            />
            <button
              onClick={handleFocus}
              className="mt-4 px-4 py-2 bg-blue-500 text-black rounded hover:bg-blue-600"
            >
              Select에 포커스
            </button>
          </div>

          {/* 필수 입력 Select */}
          <div className="bg-white  p-6 rounded-lg shadow">
            <h2 className="text-xl font-semibold text-black  mb-4">
              필수 입력 Select
            </h2>
            <Select
              label="상태 선택"
              options={statusOptions}
              placeholder="상태를 선택해주세요"
              required
              onChange={handleStatusRequiredChange}
              helperText="현재 상태를 선택해주세요"
            />
          </div>

          {/* 에러 상태 Select */}
          <div className="bg-white  p-6 rounded-lg shadow">
            <h2 className="text-xl font-semibold text-black  mb-4">
              에러 상태 Select
            </h2>
            <Select
              label="카테고리 선택"
              options={countryOptions}
              placeholder="카테고리를 선택해주세요"
              error="필수 항목입니다"
              required
              onChange={handleCategoryErrorChange}
            />
          </div>

          {/* 비활성화된 Select */}
          <div className="bg-white  p-6 rounded-lg shadow">
            <h2 className="text-xl font-semibold text-black  mb-4">
              비활성화된 Select
            </h2>
            <Select
              label="비활성화된 Select"
              options={countryOptions}
              placeholder="비활성화된 상태"
              disabled
            />
          </div>

          {/* 제어된 Select */}
          <div className="bg-white  p-6 rounded-lg shadow">
            <h2 className="text-xl font-semibold text-black  mb-4">
              제어된 Select
            </h2>
            <Select
              label="제어된 Select"
              options={countryOptions}
              value={selectedValue}
              onChange={handleControlledChange}
              placeholder="값이 제어되는 Select"
            />
          </div>

          {/* 검색 가능한 Select */}
          <div className="bg-white  p-6 rounded-lg shadow">
            <h2 className="text-xl font-semibold text-black  mb-4">
              검색 가능한 Select
            </h2>
            <Select
              label="사용자 검색"
              options={userOptions}
              placeholder="사용자를 검색하여 선택해주세요"
              searchable
              onChange={handleSearchableChange}
              helperText="이름으로 검색할 수 있습니다"
            />
          </div>

          {/* 설명이 있는 Select */}
          <div className="bg-white  p-6 rounded-lg shadow">
            <h2 className="text-xl font-semibold text-black  mb-4">
              설명이 있는 Select
            </h2>
            <Select
              label="담당자 선택"
              options={userOptions}
              placeholder="담당자를 선택해주세요"
              helperText="프로젝트 담당자를 선택해주세요"
              searchable
              onChange={handleWithDescChange}
            />
          </div>
        </div>
        {selectedOption && (
          <div className="mt-4 p-4 bg-gray-100  rounded">
            <p className="text-sm text-black ">
              선택된 값: <span className="font-medium">{selectedValue}</span>
            </p>
            <p className="text-sm text-black ">
              선택된 옵션:{' '}
              <span className="font-medium">{selectedOption.name}</span>
            </p>
          </div>
        )}
      </div>
    </div>
  );
};

export default SelectExample;
