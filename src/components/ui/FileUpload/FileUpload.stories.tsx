import type { Meta, StoryObj } from '@storybook/nextjs';

import { FileUpload } from './index';

const meta: Meta<typeof FileUpload> = {
  title: 'UI/FileUpload',
  component: FileUpload,
  parameters: {
    layout: 'padded',
  },
  argTypes: {
    maxFiles: {
      control: { type: 'number', min: 1, max: 20 },
    },
    maxSize: {
      control: { type: 'number', min: 1024, max: 100 * 1024 * 1024 },
    },
    multiple: {
      control: { type: 'boolean' },
    },
    dragAndDrop: {
      control: { type: 'boolean' },
    },
    disabled: {
      control: { type: 'boolean' },
    },
    error: {
      control: { type: 'boolean' },
    },
    required: {
      control: { type: 'boolean' },
    },
    showProgress: {
      control: { type: 'boolean' },
    },
    showPreview: {
      control: { type: 'boolean' },
    },
    allowDelete: {
      control: { type: 'boolean' },
    },
  },
};

export default meta;
type Story = StoryObj<typeof FileUpload>;

// 기본 파일 업로드
export const Default: Story = {
  args: {
    label: '파일 업로드',
    helperText: '파일을 선택하거나 드래그하여 업로드하세요.',
  },
};

// 단일 파일 업로드
export const SingleFile: Story = {
  args: {
    label: '단일 파일 업로드',
    multiple: false,
    helperText: '하나의 파일만 업로드할 수 있습니다.',
  },
};

// 드래그 앤 드롭 비활성화
export const NoDragDrop: Story = {
  args: {
    label: '클릭만 가능',
    dragAndDrop: false,
    helperText: '클릭하여 파일을 선택하세요.',
  },
};

// 파일 크기 제한
export const SmallSizeLimit: Story = {
  args: {
    label: '작은 파일만 허용',
    maxSize: 1024 * 1024, // 1MB
    helperText: '최대 1MB까지 업로드 가능합니다.',
  },
};

// 파일 개수 제한
export const LimitedFiles: Story = {
  args: {
    label: '최대 3개 파일',
    maxFiles: 3,
    helperText: '최대 3개의 파일만 업로드할 수 있습니다.',
  },
};

// 이미지 파일만 허용
export const ImagesOnly: Story = {
  args: {
    label: '이미지 파일만',
    acceptedTypes: [
      'image/jpeg',
      'image/png',
      'image/gif',
      'image/webp',
      'image/svg+xml',
    ],
    helperText: '이미지 파일만 업로드할 수 있습니다.',
  },
};

// 문서 파일만 허용
export const DocumentsOnly: Story = {
  args: {
    label: '문서 파일만',
    acceptedTypes: [
      'application/pdf',
      'application/msword',
      'application/vnd.openxmlformats-officedocument.wordprocessingml.document',
      'application/vnd.ms-excel',
      'application/vnd.openxmlformats-officedocument.spreadsheetml.sheet',
      'application/vnd.ms-powerpoint',
      'application/vnd.openxmlformats-officedocument.presentationml.presentation',
    ],
    helperText: '문서 파일만 업로드할 수 있습니다.',
  },
};

// 에러 상태
export const WithError: Story = {
  args: {
    label: '에러 상태',
    error: true,
    errorMessage: '파일 업로드에 실패했습니다.',
  },
};

// 비활성화 상태
export const Disabled: Story = {
  args: {
    label: '비활성화 상태',
    disabled: true,
    helperText: '현재 파일 업로드가 비활성화되어 있습니다.',
  },
};

// 필수 입력
export const Required: Story = {
  args: {
    label: '필수 파일 업로드',
    required: true,
    helperText: '이 필드는 필수입니다.',
  },
};

// 미리보기 없음
export const NoPreview: Story = {
  args: {
    label: '미리보기 없음',
    showPreview: false,
    helperText: '업로드된 파일 미리보기가 표시되지 않습니다.',
  },
};

// 진행률 표시 없음
export const NoProgress: Story = {
  args: {
    label: '진행률 표시 없음',
    showProgress: false,
    helperText: '업로드 진행률이 표시되지 않습니다.',
  },
};

// 삭제 불가
export const NoDelete: Story = {
  args: {
    label: '삭제 불가',
    allowDelete: false,
    helperText: '업로드된 파일을 삭제할 수 없습니다.',
  },
};

// 업로드된 파일이 있는 상태
export const WithFiles: Story = {
  args: {
    label: '업로드된 파일',
    files: [
      {
        id: '1',
        originalName: 'sample-image.jpg',
        fileName: '1640995200000_sample-image.jpg',
        filePath: '/uploads/sample-image.jpg',
        size: 1024000,
        type: 'image/jpeg',
        uploadedAt: '2024-01-01T00:00:00.000Z',
      },
      {
        id: '2',
        originalName: 'document.pdf',
        fileName: '1640995200001_document.pdf',
        filePath: '/uploads/document.pdf',
        size: 2048000,
        type: 'application/pdf',
        uploadedAt: '2024-01-01T00:00:00.000Z',
      },
    ],
    helperText: '이미 업로드된 파일들이 있습니다.',
  },
};

// 커스텀 폴더
export const CustomFolder: Story = {
  args: {
    label: '커스텀 폴더',
    folder: 'documents',
    helperText: '파일이 documents 폴더에 저장됩니다.',
  },
};

// 큰 크기 제한
export const LargeSizeLimit: Story = {
  args: {
    label: '대용량 파일 업로드',
    maxSize: 500 * 1024 * 1024, // 500MB
    helperText: '최대 500MB까지 업로드 가능합니다.',
  },
};
