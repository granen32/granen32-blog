'use client';

const SpacingDemo = () => {
  const spacingValues = [
    { value: '0', px: '0px' },
    { value: '2', px: '2px' },
    { value: '4', px: '4px' },
    { value: '6', px: '6px' },
    { value: '8', px: '8px' },
    { value: '10', px: '10px' },
    { value: '12', px: '12px' },
    { value: '16', px: '16px' },
    { value: '20', px: '20px' },
    { value: '24', px: '24px' },
    { value: '28', px: '28px' },
    { value: '32', px: '32px' },
    { value: '40', px: '40px' },
    { value: '48', px: '48px' },
    { value: '56', px: '56px' },
    { value: '64', px: '64px' },
    { value: '72', px: '72px' },
    { value: '80', px: '80px' },
    { value: '96', px: '96px' },
    { value: '120', px: '120px' },
    { value: '192', px: '192px' },
    { value: '224', px: '224px' },
    { value: '256', px: '256px' },
  ];

  return (
    <div className='p-8 space-y-12 bg-bg-primary min-h-screen'>
      <h1 className='text-heading-2xl text-primary mb-8'>
        공간간격 (Spacing) 시스템
      </h1>

      {/* Spacing Scale */}
      <div className='space-y-8'>
        <h2 className='text-heading-lg text-primary border-b border-primary pb-2'>
          Spacing Scale
        </h2>
        <div className='space-y-4'>
          {spacingValues.map(spacing => (
            <div key={spacing.value} className='flex items-center gap-8'>
              <div className='w-16 text-body-md text-secondary'>
                {spacing.px}
              </div>
              <div className='flex-1'>
                <div
                  className='h-4 bg-primary rounded-sm'
                  style={{ width: spacing.px }}
                />
              </div>
              <div className='w-20 text-body-sm text-tertiary'>
                p-{spacing.value}
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* Usage Examples */}
      <div className='space-y-8'>
        <h2 className='text-heading-lg text-primary border-b border-primary pb-2'>
          사용 예시
        </h2>

        {/* Padding Examples */}
        <div className='space-y-6'>
          <h3 className='text-heading-md text-primary'>Padding 예시</h3>
          <div className='grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4'>
            <div className='p-4 bg-bg-secondary rounded-lg'>
              <div className='text-body-sm text-secondary'>p-4 (16px)</div>
            </div>
            <div className='p-8 bg-bg-secondary rounded-lg'>
              <div className='text-body-sm text-secondary'>p-8 (32px)</div>
            </div>
            <div className='p-12 bg-bg-secondary rounded-lg'>
              <div className='text-body-sm text-secondary'>p-12 (48px)</div>
            </div>
          </div>
        </div>

        {/* Margin Examples */}
        <div className='space-y-6'>
          <h3 className='text-heading-md text-primary'>Margin 예시</h3>
          <div className='space-y-4'>
            <div className='bg-bg-info p-4 rounded-lg'>
              <div className='text-body-sm text-secondary'>기본 요소</div>
            </div>
            <div className='bg-bg-warning p-4 rounded-lg mt-8'>
              <div className='text-body-sm text-secondary'>
                mt-8 (32px margin-top)
              </div>
            </div>
            <div className='bg-bg-success p-4 rounded-lg mt-16'>
              <div className='text-body-sm text-secondary'>
                mt-16 (64px margin-top)
              </div>
            </div>
          </div>
        </div>

        {/* Gap Examples */}
        <div className='space-y-6'>
          <h3 className='text-heading-md text-primary'>Gap 예시</h3>
          <div className='grid grid-cols-3 gap-4'>
            <div className='bg-bg-info p-4 rounded-lg text-center text-body-sm text-secondary'>
              gap-4
            </div>
            <div className='bg-bg-warning p-4 rounded-lg text-center text-body-sm text-secondary'>
              gap-4
            </div>
            <div className='bg-bg-success p-4 rounded-lg text-center text-body-sm text-secondary'>
              gap-4
            </div>
          </div>
          <div className='grid grid-cols-3 gap-8'>
            <div className='bg-bg-info p-4 rounded-lg text-center text-body-sm text-secondary'>
              gap-8
            </div>
            <div className='bg-bg-warning p-4 rounded-lg text-center text-body-sm text-secondary'>
              gap-8
            </div>
            <div className='bg-bg-success p-4 rounded-lg text-center text-body-sm text-secondary'>
              gap-8
            </div>
          </div>
        </div>

        {/* Space Between Examples */}
        <div className='space-y-6'>
          <h3 className='text-heading-md text-primary'>Space Between 예시</h3>
          <div className='space-y-4'>
            <div className='bg-bg-secondary p-4 rounded-lg text-body-sm text-secondary'>
              space-y-4 (16px 간격)
            </div>
            <div className='bg-bg-secondary p-4 rounded-lg text-body-sm text-secondary'>
              space-y-4 (16px 간격)
            </div>
            <div className='bg-bg-secondary p-4 rounded-lg text-body-sm text-secondary'>
              space-y-4 (16px 간격)
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default SpacingDemo;
