'use client';

import { useState } from 'react';

import { Button } from '@/components/ui/Button';
import { Container, FlexLayout, Section } from '@/components/ui/Layout';
import { Table, TableColumn } from '@/components/ui/Table';
import { CommonSize } from '@/constant/ui/common';

// 샘플 데이터 타입
interface UserData {
  id: number;
  name: string;
  email: string;
  age: number;
  department: string;
  status: '활성' | '비활성';
  salary: number;
  joinDate: string;
  lastLogin: string;
  [key: string]: unknown;
}

// 샘플 데이터
const sampleData: UserData[] = [
  {
    id: 1,
    name: '김철수',
    email: 'kim@example.com',
    age: 28,
    department: '개발팀',
    status: '활성',
    salary: 5000000,
    joinDate: '2022-01-15',
    lastLogin: '2024-01-15 09:30',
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
    lastLogin: '2024-01-14 14:20',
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
    lastLogin: '2024-01-10 16:45',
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
    lastLogin: '2024-01-15 08:15',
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
    lastLogin: '2024-01-15 10:30',
  },
  {
    id: 6,
    name: '한지은',
    email: 'han@example.com',
    age: 27,
    department: '디자인팀',
    status: '활성',
    salary: 4200000,
    joinDate: '2022-09-01',
    lastLogin: '2024-01-15 11:20',
  },
  {
    id: 7,
    name: '윤태호',
    email: 'yoon@example.com',
    age: 31,
    department: '개발팀',
    status: '비활성',
    salary: 5200000,
    joinDate: '2021-12-03',
    lastLogin: '2024-01-08 17:10',
  },
  {
    id: 8,
    name: '송미영',
    email: 'song@example.com',
    age: 26,
    department: '마케팅팀',
    status: '활성',
    salary: 3800000,
    joinDate: '2023-02-14',
    lastLogin: '2024-01-15 13:45',
  },
];

const TableDemo = () => {
  const [selectedRows, setSelectedRows] = useState<UserData[]>([]);
  const [currentVariant, setCurrentVariant] = useState<
    'default' | 'bordered' | 'striped' | 'hoverable'
  >('default');
  const [currentSize, setCurrentSize] = useState<'sm' | 'md' | 'lg'>('md');
  const [isLoading, setIsLoading] = useState(false);

  // 컬럼 정의
  const columns: TableColumn<UserData>[] = [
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
      render: (value: unknown) => (
        <span
          className={`px-2 py-1 rounded-full text-xs font-medium ${
            value === '활성'
              ? 'bg-green-100 text-green-800'
              : 'bg-red-100 text-red-800'
          }`}
        >
          {value as string}
        </span>
      ),
    },
    {
      key: 'salary',
      label: '급여',
      width: 120,
      align: 'right',
      sortable: true,
      render: (value: unknown) => (value as number).toLocaleString() + '원',
    },
    {
      key: 'joinDate',
      label: '입사일',
      width: 120,
      align: 'center',
      sortable: true,
    },
    {
      key: 'lastLogin',
      label: '마지막 로그인',
      width: 150,
      align: 'center',
      sortable: true,
    },
  ];

  const handleRowClick = (record: UserData, index: number) => {
    console.log('클릭된 행:', record, '인덱스:', index);
  };

  const handleSelectionChange = (selectedRows: UserData[]) => {
    setSelectedRows(selectedRows);
    console.log('선택된 행들:', selectedRows);
  };

  const handleSortChange = (
    column: TableColumn<UserData>,
    direction: 'asc' | 'desc'
  ) => {
    console.log('정렬 변경:', column.key, direction);
  };

  const handleLoadingToggle = () => {
    setIsLoading(true);
    setTimeout(() => {
      setIsLoading(false);
    }, 2000);
  };

  const handleClearSelection = () => {
    setSelectedRows([]);
  };

  return (
    <Container maxWidth='full' padding={6}>
      <Section variant='default' padding={6}>
        <FlexLayout direction='column' gap={6}>
          {/* 헤더 */}
          <FlexLayout direction='column' gap={4}>
            <h1 className='text-3xl font-bold text-gray-900'>
              Table 컴포넌트 데모
            </h1>
            <p className='text-gray-600'>
              다양한 스타일과 기능을 가진 테이블 컴포넌트를 확인해보세요.
            </p>
          </FlexLayout>

          {/* 컨트롤 패널 */}
          <Section variant='card' padding={4}>
            <FlexLayout direction='column' gap={4}>
              <h2 className='text-xl font-semibold text-gray-900'>
                컨트롤 패널
              </h2>

              <FlexLayout gap={4} wrap='wrap'>
                <div className='flex flex-col gap-2'>
                  <label className='text-sm font-medium text-gray-700'>
                    스타일 변형
                  </label>
                  <select
                    value={currentVariant}
                    onChange={e =>
                      setCurrentVariant(
                        e.target.value as
                          | 'default'
                          | 'bordered'
                          | 'striped'
                          | 'hoverable'
                      )
                    }
                    className='px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500'
                  >
                    <option value='default'>기본</option>
                    <option value='bordered'>테두리</option>
                    <option value='striped'>줄무늬</option>
                    <option value='hoverable'>호버 효과</option>
                  </select>
                </div>

                <div className='flex flex-col gap-2'>
                  <label className='text-sm font-medium text-gray-700'>
                    크기
                  </label>
                  <select
                    value={currentSize}
                    onChange={e =>
                      setCurrentSize(e.target.value as 'sm' | 'md' | 'lg')
                    }
                    className='px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500'
                  >
                    <option value='sm'>작음</option>
                    <option value='md'>보통</option>
                    <option value='lg'>큼</option>
                  </select>
                </div>

                <div className='flex items-end gap-2'>
                  <Button
                    type='secondary'
                    size={CommonSize.SMALL}
                    onClick={handleLoadingToggle}
                    disabled={isLoading}
                  >
                    {isLoading ? '로딩 중...' : '로딩 시뮬레이션'}
                  </Button>

                  <Button
                    type='secondary'
                    size={CommonSize.SMALL}
                    onClick={handleClearSelection}
                    disabled={selectedRows.length === 0}
                  >
                    선택 해제
                  </Button>
                </div>
              </FlexLayout>

              {selectedRows.length > 0 && (
                <div className='p-3 bg-blue-50 rounded-md'>
                  <p className='text-sm text-blue-800'>
                    선택된 행: {selectedRows.length}개
                    {selectedRows.map((row, index) => (
                      <span key={row.id} className='ml-2'>
                        {row.name}
                        {index < selectedRows.length - 1 && ', '}
                      </span>
                    ))}
                  </p>
                </div>
              )}
            </FlexLayout>
          </Section>

          {/* 테이블 */}
          <Section variant='default' padding={0}>
            <Table
              data={sampleData}
              columns={columns}
              size={currentSize}
              variant={currentVariant}
              loading={isLoading}
              selectable={true}
              selectedRows={selectedRows}
              onRowClick={handleRowClick}
              onSelectionChange={handleSelectionChange}
              onSortChange={handleSortChange}
              emptyText='데이터가 없습니다.'
            />
          </Section>

          {/* 기능 설명 */}
          <Section variant='card' padding={4}>
            <FlexLayout direction='column' gap={4}>
              <h2 className='text-xl font-semibold text-gray-900'>주요 기능</h2>

              <FlexLayout direction='column' gap={3}>
                <div className='flex items-start gap-3'>
                  <div className='w-2 h-2 bg-blue-500 rounded-full mt-2'></div>
                  <div>
                    <h3 className='font-medium text-gray-900'>정렬 기능</h3>
                    <p className='text-sm text-gray-600'>
                      컬럼 헤더를 클릭하여 오름차순/내림차순 정렬이 가능합니다.
                    </p>
                  </div>
                </div>

                <div className='flex items-start gap-3'>
                  <div className='w-2 h-2 bg-blue-500 rounded-full mt-2'></div>
                  <div>
                    <h3 className='font-medium text-gray-900'>행 선택</h3>
                    <p className='text-sm text-gray-600'>
                      체크박스를 통해 여러 행을 선택할 수 있습니다.
                    </p>
                  </div>
                </div>

                <div className='flex items-start gap-3'>
                  <div className='w-2 h-2 bg-blue-500 rounded-full mt-2'></div>
                  <div>
                    <h3 className='font-medium text-gray-900'>행 클릭</h3>
                    <p className='text-sm text-gray-600'>
                      행을 클릭하면 콘솔에 해당 행의 정보가 출력됩니다.
                    </p>
                  </div>
                </div>

                <div className='flex items-start gap-3'>
                  <div className='w-2 h-2 bg-blue-500 rounded-full mt-2'></div>
                  <div>
                    <h3 className='font-medium text-gray-900'>커스텀 렌더링</h3>
                    <p className='text-sm text-gray-600'>
                      상태 컬럼은 색상이 있는 배지로, 급여는 천 단위 구분자와
                      함께 표시됩니다.
                    </p>
                  </div>
                </div>

                <div className='flex items-start gap-3'>
                  <div className='w-2 h-2 bg-blue-500 rounded-full mt-2'></div>
                  <div>
                    <h3 className='font-medium text-gray-900'>반응형 디자인</h3>
                    <p className='text-sm text-gray-600'>
                      기존 레이아웃 컴포넌트(Container, Section)를 활용하여
                      반응형으로 구현되었습니다.
                    </p>
                  </div>
                </div>
              </FlexLayout>
            </FlexLayout>
          </Section>
        </FlexLayout>
      </Section>
    </Container>
  );
};

export default TableDemo;
