'use client';

import { useState } from 'react';

import Avatar from '@/components/ui/Avatar/Avatar';
import AvatarGroup from '@/components/ui/Avatar/AvatarGroup';
import { AvatarSize } from '@/components/ui/Avatar/types';
import { Button } from '@/components/ui/Button';
import { FlexLayout, Section } from '@/components/ui/Layout';
import { CommonSize } from '@/constant/ui/common';

const AvatarDemo = () => {
  const [selectedSize, setSelectedSize] = useState<AvatarSize>(
    CommonSize.MEDIUM as AvatarSize
  );
  const [selectedVariant, setSelectedVariant] = useState<
    'circle' | 'square' | 'rounded'
  >('circle');

  const sampleUsers = [
    { name: 'John Doe', email: 'john@example.com', status: 'online' as const },
    { name: 'Jane Smith', email: 'jane@example.com', status: 'away' as const },
    {
      name: 'Bob Johnson',
      email: 'bob@example.com',
      status: 'offline' as const,
    },
    {
      name: 'Alice Brown',
      email: 'alice@example.com',
      status: 'busy' as const,
    },
    {
      name: 'Charlie Wilson',
      email: 'charlie@example.com',
      status: 'online' as const,
    },
    { name: 'Diana Lee', email: 'diana@example.com', status: 'away' as const },
  ];

  const sizes: AvatarSize[] = [
    CommonSize.SMALL as AvatarSize,
    CommonSize.MEDIUM as AvatarSize,
    CommonSize.LARGE as AvatarSize,
    CommonSize.XLARGE as AvatarSize,
  ];
  const variants = ['circle', 'square', 'rounded'] as const;
  const statuses = ['online', 'offline', 'away', 'busy'] as const;

  return (
    <div className='p-8 max-w-6xl mx-auto'>
      <h1 className='text-heading-2xl text-primary mb-8'>
        Avatar 컴포넌트 데모
      </h1>

      {/* 컨트롤 패널 */}
      <Section variant='card' className='mb-8'>
        <h2 className='text-heading-lg text-primary mb-4'>컨트롤 패널</h2>

        <div className='space-y-4'>
          <div>
            <label className='block text-body-sm text-primary mb-2'>크기</label>
            <FlexLayout direction='row' gap={2}>
              {sizes.map(size => (
                <Button
                  key={size}
                  onClick={() => setSelectedSize(size)}
                  type={selectedSize === size ? 'primary' : 'secondary'}
                >
                  {size}
                </Button>
              ))}
            </FlexLayout>
          </div>

          <div>
            <label className='block text-body-sm text-primary mb-2'>모양</label>
            <FlexLayout direction='row' gap={2}>
              {variants.map(variant => (
                <Button
                  key={variant}
                  onClick={() => setSelectedVariant(variant)}
                  type={selectedVariant === variant ? 'primary' : 'secondary'}
                >
                  {variant}
                </Button>
              ))}
            </FlexLayout>
          </div>
        </div>
      </Section>

      {/* 기본 Avatar 예제 */}
      <Section variant='elevated' shadow='lg' className='mb-8'>
        <h2 className='text-heading-lg text-primary mb-4'>기본 Avatar</h2>

        <div className='space-y-6'>
          <div>
            <h3 className='text-heading-md text-primary mb-2'>이미지 Avatar</h3>
            <FlexLayout direction='row' gap={4} align='center'>
              <Avatar
                src='https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?w=150&h=150&fit=crop&crop=face'
                alt='John Doe'
                size={selectedSize}
                variant={selectedVariant}
                fallback='John Doe'
              />
              <Avatar
                src='https://images.unsplash.com/photo-1494790108755-2616b612b786?w=150&h=150&fit=crop&crop=face'
                alt='Jane Smith'
                size={selectedSize}
                variant={selectedVariant}
                fallback='Jane Smith'
              />
              <Avatar
                src='https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=150&h=150&fit=crop&crop=face'
                alt='Bob Johnson'
                size={selectedSize}
                variant={selectedVariant}
                fallback='Bob Johnson'
              />
            </FlexLayout>
          </div>

          <div>
            <h3 className='text-heading-md text-primary mb-2'>
              폴백 Avatar (이미지 없음)
            </h3>
            <FlexLayout direction='row' gap={4} align='center'>
              <Avatar
                alt='No Image'
                size={selectedSize}
                variant={selectedVariant}
                fallback='John Doe'
              />
              <Avatar
                alt='No Image'
                size={selectedSize}
                variant={selectedVariant}
                fallback='Jane Smith'
              />
              <Avatar
                alt='No Image'
                size={selectedSize}
                variant={selectedVariant}
                fallback='Bob Johnson'
              />
            </FlexLayout>
          </div>

          <div>
            <h3 className='text-heading-md text-primary mb-2'>
              상태 표시 Avatar
            </h3>
            <FlexLayout direction='row' gap={4} align='center'>
              {statuses.map(status => (
                <div key={status} className='flex flex-col items-center gap-2'>
                  <Avatar
                    src='https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?w=150&h=150&fit=crop&crop=face'
                    alt={`User ${status}`}
                    size={selectedSize}
                    variant={selectedVariant}
                    status={status}
                    fallback='User'
                  />
                  <span className='text-body-sm text-secondary capitalize'>
                    {status}
                  </span>
                </div>
              ))}
            </FlexLayout>
          </div>
        </div>
      </Section>

      {/* 크기별 Avatar */}
      <Section variant='outlined' className='mb-8'>
        <h2 className='text-heading-lg text-primary mb-4'>크기별 Avatar</h2>

        <FlexLayout direction='row' gap={6} align='center'>
          {sizes.map(size => (
            <div key={size} className='flex flex-col items-center gap-2'>
              <Avatar
                src='https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?w=150&h=150&fit=crop&crop=face'
                alt={`Avatar ${size}`}
                size={size}
                variant='circle'
                fallback='User'
              />
              <span className='text-body-sm text-secondary'>{size}</span>
            </div>
          ))}
        </FlexLayout>
      </Section>

      {/* 모양별 Avatar */}
      <Section variant='filled' className='mb-8'>
        <h2 className='text-heading-lg text-primary mb-4'>모양별 Avatar</h2>

        <FlexLayout direction='row' gap={6} align='center'>
          {variants.map(variant => (
            <div key={variant} className='flex flex-col items-center gap-2'>
              <Avatar
                src='https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?w=150&h=150&fit=crop&crop=face'
                alt={`Avatar ${variant}`}
                size={CommonSize.LARGE}
                variant={variant}
                fallback='User'
              />
              <span className='text-body-sm text-secondary capitalize'>
                {variant}
              </span>
            </div>
          ))}
        </FlexLayout>
      </Section>

      {/* AvatarGroup 예제 */}
      <Section variant='card' className='mb-8'>
        <h2 className='text-heading-lg text-primary mb-4'>Avatar Group</h2>

        <div className='space-y-6'>
          <div>
            <h3 className='text-heading-md text-primary mb-2'>기본 그룹</h3>
            <AvatarGroup size={CommonSize.MEDIUM} max={5}>
              {sampleUsers.map((user, index) => (
                <Avatar
                  key={index}
                  src={`https://images.unsplash.com/photo-${1472099645785 + index}?w=150&h=150&fit=crop&crop=face`}
                  alt={user.name}
                  size={CommonSize.MEDIUM}
                  variant='circle'
                  fallback={user.name}
                />
              ))}
            </AvatarGroup>
          </div>

          <div>
            <h3 className='text-heading-md text-primary mb-2'>
              상태 표시 그룹
            </h3>
            <AvatarGroup size={CommonSize.LARGE} max={4}>
              {sampleUsers.slice(0, 4).map((user, index) => (
                <Avatar
                  key={index}
                  src={`https://images.unsplash.com/photo-${1472099645785 + index}?w=150&h=150&fit=crop&crop=face`}
                  alt={user.name}
                  size={CommonSize.LARGE}
                  variant='circle'
                  status={user.status}
                  fallback={user.name}
                />
              ))}
            </AvatarGroup>
          </div>

          <div>
            <h3 className='text-heading-md text-primary mb-2'>
              제한된 그룹 (최대 3개)
            </h3>
            <AvatarGroup size={CommonSize.MEDIUM} max={3}>
              {sampleUsers.map((user, index) => (
                <Avatar
                  key={index}
                  src={`https://images.unsplash.com/photo-${1472099645785 + index}?w=150&h=150&fit=crop&crop=face`}
                  alt={user.name}
                  size={CommonSize.MEDIUM}
                  variant='circle'
                  fallback={user.name}
                />
              ))}
            </AvatarGroup>
          </div>
        </div>
      </Section>

      {/* 사용법 가이드 */}
      <Section variant='outlined' className='mb-8'>
        <h2 className='text-heading-lg text-primary mb-4'>사용법</h2>

        <div className='space-y-4'>
          <div>
            <h3 className='text-heading-sm text-primary mb-2'>기본 Avatar</h3>
            <pre className='bg-bg-tertiary p-4 rounded-lg text-body-sm text-primary overflow-x-auto'>
              {`<Avatar
  src="https://example.com/avatar.jpg"
  alt="User Avatar"
  size="MEDIUM"           // SMALL | MEDIUM | LARGE | XLARGE
  variant="circle"        // circle | square | rounded
  status="online"         // online | offline | away | busy
  fallback="John Doe"     // 이미지 없을 때 표시할 이름
  onClick={() => {}}      // 클릭 핸들러
  onError={() => {}}      // 이미지 로드 실패 핸들러
/>`}
            </pre>
          </div>

          <div>
            <h3 className='text-heading-sm text-primary mb-2'>Avatar Group</h3>
            <pre className='bg-bg-tertiary p-4 rounded-lg text-body-sm text-primary overflow-x-auto'>
              {`<AvatarGroup
  max={5}                 // 최대 표시할 Avatar 개수
  size="MEDIUM"           // 모든 Avatar의 크기
  variant="circle"        // 모든 Avatar의 모양
  spacing={-4}            // Avatar 간 간격 (음수로 겹침)
>
  {avatars.map(avatar => (
    <Avatar key={avatar.id} {...avatar} />
  ))}
</AvatarGroup>`}
            </pre>
          </div>
        </div>
      </Section>
    </div>
  );
};

export default AvatarDemo;
