'use client';

const TypographyDemo = () => {
  const headingStyles = [
    { name: 'Heading/4xl', class: 'text-heading-4xl', example: 'Heading/4xl' },
    { name: 'Heading/3xl', class: 'text-heading-3xl', example: 'Heading/3xl' },
    { name: 'Heading/2xl', class: 'text-heading-2xl', example: 'Heading/2xl' },
    { name: 'Heading/xl', class: 'text-heading-xl', example: 'Heading/xl' },
    { name: 'Heading/lg', class: 'text-heading-lg', example: 'Heading/lg' },
    { name: 'Heading/md', class: 'text-heading-md', example: 'Heading/md' },
    { name: 'Heading/sm', class: 'text-heading-sm', example: 'Heading/sm' },
  ];

  const bodyStyles = [
    { name: 'Body/lg', class: 'text-body-lg', example: 'Body/lg' },
    { name: 'Body/md', class: 'text-body-md', example: 'Body/md' },
    { name: 'Body/sm', class: 'text-body-sm', example: 'Body/sm' },
  ];

  return (
    <div className='p-8 space-y-12 bg-bg-primary min-h-screen'>
      <h1 className='text-heading-2xl text-primary mb-8'>
        타이포그래피 스케일
      </h1>

      {/* Heading Styles */}
      <div className='space-y-8'>
        <h2 className='text-heading-lg text-primary border-b border-primary pb-2'>
          Heading Styles
        </h2>
        <div className='space-y-6'>
          {headingStyles.map(style => (
            <div key={style.name} className='space-y-2'>
              <div className='flex items-center gap-4'>
                <span className='text-body-md text-secondary w-32'>
                  {style.name}
                </span>
                <div className={`${style.class} text-primary`}>
                  {style.example}
                </div>
              </div>
              <div className='text-body-sm text-tertiary'>{style.class}</div>
            </div>
          ))}
        </div>
      </div>

      {/* Body Text Styles */}
      <div className='space-y-8'>
        <h2 className='text-heading-lg text-primary border-b border-primary pb-2'>
          Body Text Styles
        </h2>
        <div className='space-y-6'>
          {bodyStyles.map(style => (
            <div key={style.name} className='space-y-2'>
              <div className='flex items-center gap-4'>
                <span className='text-body-md text-secondary w-32'>
                  {style.name}
                </span>
                <div className={`${style.class} text-primary`}>
                  {style.example}
                </div>
              </div>
              <div className='text-body-sm text-tertiary'>{style.class}</div>
            </div>
          ))}
        </div>
      </div>

      {/* Usage Examples */}
      <div className='space-y-8'>
        <h2 className='text-heading-lg text-primary border-b border-primary pb-2'>
          사용 예시
        </h2>
        <div className='space-y-6'>
          <div className='p-6 bg-bg-secondary rounded-lg'>
            <h3 className='text-heading-md text-primary mb-4'>제목 예시</h3>
            <p className='text-body-lg text-secondary mb-4'>
              이것은 본문 텍스트의 예시입니다. 사용자가 읽기 편한 크기와
              간격으로 설정되어 있습니다.
            </p>
            <p className='text-body-md text-tertiary'>
              작은 텍스트나 부가 정보를 표시할 때 사용합니다.
            </p>
          </div>

          <div className='p-6 bg-bg-info rounded-lg'>
            <h3 className='text-heading-sm text-primary mb-3'>정보 카드</h3>
            <p className='text-body-md text-secondary'>
              정보를 전달하는 카드 형태의 컴포넌트에서 사용할 수 있는
              타이포그래피입니다.
            </p>
          </div>
        </div>
      </div>
    </div>
  );
};

export default TypographyDemo;
