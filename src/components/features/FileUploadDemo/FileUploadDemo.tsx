'use client';

import { useState } from 'react';

import { Button } from '@/components/ui/Button';
import { FileUpload, UploadedFile } from '@/components/ui/FileUpload';
import { Container, FlexLayout, Section } from '@/components/ui/Layout';
import { CommonSize } from '@/constant/ui/common';

const FileUploadDemo = () => {
  const [files, setFiles] = useState<UploadedFile[]>([]);
  const [singleFile, setSingleFile] = useState<UploadedFile[]>([]);
  const [imageFiles, setImageFiles] = useState<UploadedFile[]>([]);
  const [documentFiles, setDocumentFiles] = useState<UploadedFile[]>([]);
  const [errorFiles, setErrorFiles] = useState<UploadedFile[]>([]);

  const handleFilesChange = (newFiles: UploadedFile[]) => {
    setFiles(newFiles);
  };

  const handleSingleFileChange = (newFiles: UploadedFile[]) => {
    setSingleFile(newFiles);
  };

  const handleImageFilesChange = (newFiles: UploadedFile[]) => {
    setImageFiles(newFiles);
  };

  const handleDocumentFilesChange = (newFiles: UploadedFile[]) => {
    setDocumentFiles(newFiles);
  };

  const handleErrorFilesChange = (newFiles: UploadedFile[]) => {
    setErrorFiles(newFiles);
  };

  const handleClearAll = () => {
    setFiles([]);
    setSingleFile([]);
    setImageFiles([]);
    setDocumentFiles([]);
    setErrorFiles([]);
  };

  const formatFileSize = (bytes: number): string => {
    if (bytes === 0) return '0 Bytes';
    const k = 1024;
    const sizes = ['Bytes', 'KB', 'MB', 'GB'];
    const i = Math.floor(Math.log(bytes) / Math.log(k));
    return parseFloat((bytes / Math.pow(k, i)).toFixed(2)) + ' ' + sizes[i];
  };

  const getTotalSize = (fileList: UploadedFile[]): number => {
    return fileList.reduce((total, file) => total + file.size, 0);
  };

  return (
    <Container maxWidth='full' padding={6}>
      <Section variant='default' padding={6}>
        <FlexLayout direction='column' gap={6}>
          {/* 헤더 */}
          <FlexLayout direction='column' gap={4}>
            <h1 className='text-3xl font-bold text-gray-900'>
              FileUpload 컴포넌트 데모
            </h1>
            <p className='text-gray-600'>
              대용량 파일 업로드와 다양한 파일 타입을 지원하는 FileUpload
              컴포넌트를 확인해보세요.
            </p>
          </FlexLayout>

          {/* 컨트롤 패널 */}
          <Section variant='card' padding={4}>
            <FlexLayout direction='column' gap={4}>
              <h2 className='text-xl font-semibold text-gray-900'>
                컨트롤 패널
              </h2>

              <FlexLayout gap={4} wrap='wrap'>
                <Button
                  type='secondary'
                  size={CommonSize.SMALL}
                  onClick={handleClearAll}
                  disabled={
                    files.length === 0 &&
                    singleFile.length === 0 &&
                    imageFiles.length === 0 &&
                    documentFiles.length === 0 &&
                    errorFiles.length === 0
                  }
                >
                  모든 파일 삭제
                </Button>
              </FlexLayout>

              {/* 통계 정보 */}
              <div className='grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4 p-4 bg-gray-50 rounded-lg'>
                <div className='text-center'>
                  <div className='text-2xl font-bold text-blue-600'>
                    {files.length}
                  </div>
                  <div className='text-sm text-gray-600'>전체 파일</div>
                </div>
                <div className='text-center'>
                  <div className='text-2xl font-bold text-green-600'>
                    {imageFiles.length}
                  </div>
                  <div className='text-sm text-gray-600'>이미지 파일</div>
                </div>
                <div className='text-center'>
                  <div className='text-2xl font-bold text-purple-600'>
                    {documentFiles.length}
                  </div>
                  <div className='text-sm text-gray-600'>문서 파일</div>
                </div>
                <div className='text-center'>
                  <div className='text-2xl font-bold text-orange-600'>
                    {formatFileSize(
                      getTotalSize([
                        ...files,
                        ...singleFile,
                        ...imageFiles,
                        ...documentFiles,
                        ...errorFiles,
                      ])
                    )}
                  </div>
                  <div className='text-sm text-gray-600'>총 용량</div>
                </div>
              </div>
            </FlexLayout>
          </Section>

          {/* 기본 파일 업로드 */}
          <Section variant='card' padding={4}>
            <FlexLayout direction='column' gap={4}>
              <h2 className='text-xl font-semibold text-gray-900'>
                기본 파일 업로드
              </h2>
              <p className='text-gray-600'>
                드래그 앤 드롭과 클릭을 통한 다중 파일 업로드가 가능합니다.
              </p>

              <FileUpload
                files={files}
                onChange={handleFilesChange}
                label='파일 선택'
                helperText='여러 파일을 선택하거나 드래그하여 업로드하세요.'
                maxFiles={10}
                maxSize={100 * 1024 * 1024} // 100MB
              />
            </FlexLayout>
          </Section>

          {/* 단일 파일 업로드 */}
          <Section variant='card' padding={4}>
            <FlexLayout direction='column' gap={4}>
              <h2 className='text-xl font-semibold text-gray-900'>
                단일 파일 업로드
              </h2>
              <p className='text-gray-600'>
                하나의 파일만 업로드할 수 있습니다.
              </p>

              <FileUpload
                files={singleFile}
                onChange={handleSingleFileChange}
                label='단일 파일 선택'
                helperText='하나의 파일만 선택할 수 있습니다.'
                multiple={false}
                maxSize={50 * 1024 * 1024} // 50MB
              />
            </FlexLayout>
          </Section>

          {/* 이미지 파일만 */}
          <Section variant='card' padding={4}>
            <FlexLayout direction='column' gap={4}>
              <h2 className='text-xl font-semibold text-gray-900'>
                이미지 파일만
              </h2>
              <p className='text-gray-600'>
                이미지 파일만 업로드할 수 있습니다.
              </p>

              <FileUpload
                files={imageFiles}
                onChange={handleImageFilesChange}
                label='이미지 파일 선택'
                helperText='JPG, PNG, GIF, WebP, SVG 파일만 업로드 가능합니다.'
                acceptedTypes={[
                  'image/jpeg',
                  'image/png',
                  'image/gif',
                  'image/webp',
                  'image/svg+xml',
                ]}
                maxFiles={5}
                maxSize={10 * 1024 * 1024} // 10MB
              />
            </FlexLayout>
          </Section>

          {/* 문서 파일만 */}
          <Section variant='card' padding={4}>
            <FlexLayout direction='column' gap={4}>
              <h2 className='text-xl font-semibold text-gray-900'>
                문서 파일만
              </h2>
              <p className='text-gray-600'>문서 파일만 업로드할 수 있습니다.</p>

              <FileUpload
                files={documentFiles}
                onChange={handleDocumentFilesChange}
                label='문서 파일 선택'
                helperText='PDF, Word, Excel, PowerPoint 파일만 업로드 가능합니다.'
                acceptedTypes={[
                  'application/pdf',
                  'application/msword',
                  'application/vnd.openxmlformats-officedocument.wordprocessingml.document',
                  'application/vnd.ms-excel',
                  'application/vnd.openxmlformats-officedocument.spreadsheetml.sheet',
                  'application/vnd.ms-powerpoint',
                  'application/vnd.openxmlformats-officedocument.presentationml.presentation',
                ]}
                maxFiles={3}
                maxSize={20 * 1024 * 1024} // 20MB
              />
            </FlexLayout>
          </Section>

          {/* 에러 상태 */}
          <Section variant='card' padding={4}>
            <FlexLayout direction='column' gap={4}>
              <h2 className='text-xl font-semibold text-gray-900'>에러 상태</h2>
              <p className='text-gray-600'>
                에러가 발생한 상태를 시뮬레이션합니다.
              </p>

              <FileUpload
                files={errorFiles}
                onChange={handleErrorFilesChange}
                label='에러 상태 파일 업로드'
                error={true}
                errorMessage='파일 업로드 중 오류가 발생했습니다.'
                helperText='이 필드에는 에러가 있습니다.'
              />
            </FlexLayout>
          </Section>

          {/* 비활성화 상태 */}
          <Section variant='card' padding={4}>
            <FlexLayout direction='column' gap={4}>
              <h2 className='text-xl font-semibold text-gray-900'>
                비활성화 상태
              </h2>
              <p className='text-gray-600'>
                파일 업로드가 비활성화된 상태입니다.
              </p>

              <FileUpload
                label='비활성화된 파일 업로드'
                disabled={true}
                helperText='현재 파일 업로드가 비활성화되어 있습니다.'
              />
            </FlexLayout>
          </Section>

          {/* 기능 설명 */}
          <Section variant='card' padding={4}>
            <FlexLayout direction='column' gap={4}>
              <h2 className='text-xl font-semibold text-gray-900'>주요 기능</h2>

              <FlexLayout direction='column' gap={3}>
                <div className='flex items-start gap-3'>
                  <div className='w-2 h-2 bg-blue-500 rounded-full mt-2'></div>
                  <div>
                    <h3 className='font-medium text-gray-900'>
                      드래그 앤 드롭
                    </h3>
                    <p className='text-sm text-gray-600'>
                      파일을 드래그하여 업로드 영역에 드롭할 수 있습니다.
                    </p>
                  </div>
                </div>

                <div className='flex items-start gap-3'>
                  <div className='w-2 h-2 bg-blue-500 rounded-full mt-2'></div>
                  <div>
                    <h3 className='font-medium text-gray-900'>
                      다중 파일 업로드
                    </h3>
                    <p className='text-sm text-gray-600'>
                      여러 파일을 동시에 선택하여 업로드할 수 있습니다.
                    </p>
                  </div>
                </div>

                <div className='flex items-start gap-3'>
                  <div className='w-2 h-2 bg-blue-500 rounded-full mt-2'></div>
                  <div>
                    <h3 className='font-medium text-gray-900'>
                      파일 타입 제한
                    </h3>
                    <p className='text-sm text-gray-600'>
                      허용된 파일 타입만 업로드할 수 있도록 제한할 수 있습니다.
                    </p>
                  </div>
                </div>

                <div className='flex items-start gap-3'>
                  <div className='w-2 h-2 bg-blue-500 rounded-full mt-2'></div>
                  <div>
                    <h3 className='font-medium text-gray-900'>
                      파일 크기 제한
                    </h3>
                    <p className='text-sm text-gray-600'>
                      최대 파일 크기를 설정하여 대용량 파일 업로드를 제한할 수
                      있습니다.
                    </p>
                  </div>
                </div>

                <div className='flex items-start gap-3'>
                  <div className='w-2 h-2 bg-blue-500 rounded-full mt-2'></div>
                  <div>
                    <h3 className='font-medium text-gray-900'>업로드 진행률</h3>
                    <p className='text-sm text-gray-600'>
                      파일 업로드 진행률을 실시간으로 표시합니다.
                    </p>
                  </div>
                </div>

                <div className='flex items-start gap-3'>
                  <div className='w-2 h-2 bg-blue-500 rounded-full mt-2'></div>
                  <div>
                    <h3 className='font-medium text-gray-900'>파일 미리보기</h3>
                    <p className='text-sm text-gray-600'>
                      업로드된 파일의 미리보기와 정보를 표시합니다.
                    </p>
                  </div>
                </div>

                <div className='flex items-start gap-3'>
                  <div className='w-2 h-2 bg-blue-500 rounded-full mt-2'></div>
                  <div>
                    <h3 className='font-medium text-gray-900'>파일 삭제</h3>
                    <p className='text-sm text-gray-600'>
                      업로드된 파일을 개별적으로 삭제할 수 있습니다.
                    </p>
                  </div>
                </div>

                <div className='flex items-start gap-3'>
                  <div className='w-2 h-2 bg-blue-500 rounded-full mt-2'></div>
                  <div>
                    <h3 className='font-medium text-gray-900'>
                      Next.js API 통합
                    </h3>
                    <p className='text-sm text-gray-600'>
                      Next.js 서버 API를 활용하여 안전한 파일 업로드를
                      처리합니다.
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

export default FileUploadDemo;
