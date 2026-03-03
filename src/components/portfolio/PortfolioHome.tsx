import Link from 'next/link';

import Sidebar from '@/components/Sidebar';
import { Avatar, AvatarGroup } from '@/components/ui/Avatar';
import { BreadCrumb } from '@/components/ui/BreadCrumb/BreadCrumb';
import { Container, Section } from '@/components/ui/Layout';
import { defaultLocale, type Locale } from '@/i18n/config';
import { getLocalizedPath } from '@/utils/locale';

type PortfolioHomeProps = {
  locale?: Locale;
};

const content = {
  ko: {
    breadcrumbRoot: '홈',
    breadcrumbCurrent: '포트폴리오',
    kicker: 'PORTFOLIO · BLOG · DESIGN SYSTEM',
    title:
      '회사 서비스에서 떼어온 흔적은 지우고, 개인 작업으로 다시 정리한 인터페이스 아카이브.',
    summary:
      'photobook-frontend-user-dev에서 재사용 가치가 있는 공통 규칙만 추려와서, 개인 블로그와 포트폴리오에서 바로 쓸 수 있게 다시 구성했습니다. 색과 타이포, 카드 밀도, 인터랙션은 전부 개인 톤으로 재설계했습니다.',
    primaryCta: '글 보러 가기',
    secondaryCta: '작업 소개 보기',
    statLabelA: 'Shared primitives',
    statValueA: '12+',
    statCopyA: '버튼, 레이아웃, 아바타, 폼, 피드백 계층을 블로그용으로 재정리',
    statLabelB: 'Design tone',
    statValueB: 'Editorial',
    statCopyB:
      '제품 화면이 아니라 개인 기록과 작업 소개에 맞는 온도감으로 전환',
    statLabelC: 'Build focus',
    statValueC: 'Reuse first',
    statCopyC: '새 페이지를 만들 때마다 다시 짜지 않도록 공통 규칙 먼저 고정',
    featureTitle: '옮긴 것과 다시 만든 것',
    featureLead:
      '회사 프로젝트 냄새가 나는 영역은 제거하고, 블로그와 포트폴리오에 필요한 공통 레이어만 남겼습니다.',
    features: [
      {
        title: 'Semantic tokens',
        copy: '직접 컬러 값을 박아 넣던 부분을 `bg`, `text`, `border` 의미 토큰으로 정리해서 페이지 성격이 바뀌어도 컴포넌트를 그대로 쓸 수 있게 만들었습니다.',
      },
      {
        title: 'Reusable sections',
        copy: '레이아웃 카드, 섹션 간격, 그림자 밀도를 재설정해서 랜딩 페이지와 포스트 템플릿이 같은 기반을 쓰도록 맞췄습니다.',
      },
      {
        title: 'Personal visual tone',
        copy: '퍼플 중심 SaaS UI 느낌 대신 종이 질감에 가까운 배경, 세리프 헤드라인, 어두운 잉크 계열 포인트로 톤을 분리했습니다.',
      },
    ],
    systemTitle: '현재 포트폴리오에 남긴 공통 요소',
    systemLead:
      '필요한 부분만 가져왔고, 이름보다 쓰임새가 먼저 보이도록 재편집했습니다.',
    systemItems: [
      'Button, Section, Container, Breadcrumb 같은 기본 골격',
      'Avatar, Language Switcher, Tabs처럼 컨텍스트를 바꾸기 쉬운 UI',
      'Toast, Pagination, Form 계열처럼 블로그 관리 화면에서도 다시 쓸 가능성이 높은 컴포넌트',
    ],
    stackTitle: '주로 다루는 스택',
    stackLead: '콘텐츠와 인터페이스 사이를 같이 만질 때 편한 조합입니다.',
    stackItems: [
      ['Next.js', '콘텐츠 구조와 앱 라우팅을 한 흐름으로 가져갑니다.'],
      [
        'TypeScript',
        '재사용 컴포넌트와 페이지 조합이 커질수록 타입으로 정리합니다.',
      ],
      [
        'Tailwind CSS',
        '토큰 기반으로 빠르게 스타일을 맞추되, 페이지별 개성은 남깁니다.',
      ],
      ['Storybook', '공통 컴포넌트가 늘어날 때 시각적 기준점을 분리합니다.'],
    ] as const,
    orbitTitle: '이 디자인 시스템이 노리는 사용감',
    orbitCopy:
      '대시보드 제품처럼 정교하지만, 말투는 더 느슨하고 개인 작업물답게 보이도록 만드는 것. 기록용 블로그와 포트폴리오 소개 페이지가 같은 기반 위에서 자연스럽게 이어지도록 두었습니다.',
    noteTitle: 'Working orbit',
    noteCopy:
      '읽는 화면, 정리하는 화면, 소개하는 화면이 한 사람의 작업실처럼 이어지게 구성합니다.',
  },
  en: {
    breadcrumbRoot: 'Home',
    breadcrumbCurrent: 'Portfolio',
    kicker: 'PORTFOLIO · BLOG · DESIGN SYSTEM',
    title:
      'A personal interface archive rebuilt from reusable pieces, not a leftover company product shell.',
    summary:
      'I pulled only the reusable rules from photobook-frontend-user-dev and rebuilt them for a personal blog and portfolio. The color system, typography, card density, and interaction tone were all re-authored for an individual project.',
    primaryCta: 'Read the blog',
    secondaryCta: 'See the work',
    statLabelA: 'Shared primitives',
    statValueA: '12+',
    statCopyA:
      'Buttons, layout, avatars, forms, and feedback layers reorganized for a blog-first setup',
    statLabelB: 'Design tone',
    statValueB: 'Editorial',
    statCopyB:
      'Shifted from a product dashboard feel to a calmer portfolio surface',
    statLabelC: 'Build focus',
    statValueC: 'Reuse first',
    statCopyC: 'Lock common rules before building another page from scratch',
    featureTitle: 'What was moved and what was rewritten',
    featureLead:
      'Anything that looked like company product UI was stripped out. The reusable layer stayed.',
    features: [
      {
        title: 'Semantic tokens',
        copy: 'Hard-coded product colors were replaced with semantic `bg`, `text`, and `border` tokens so the same components can serve different page moods.',
      },
      {
        title: 'Reusable sections',
        copy: 'Card rhythm, spacing, and elevation were reset so landing pages and post templates can sit on the same foundation.',
      },
      {
        title: 'Personal visual tone',
        copy: 'The old purple SaaS accent was replaced with paper-toned surfaces, serif headlines, and darker ink accents.',
      },
    ],
    systemTitle: 'Shared pieces kept for the portfolio',
    systemLead:
      'Only the useful layer stayed, and it was reframed around usage instead of product naming.',
    systemItems: [
      'Core structure like Button, Section, Container, and Breadcrumb',
      'Flexible UI like Avatar, Language Switcher, and Tabs',
      'Feedback and admin-friendly pieces like Toast, Pagination, and form controls',
    ],
    stackTitle: 'Preferred stack',
    stackLead:
      'This is the combination I reach for when content and UI need to evolve together.',
    stackItems: [
      ['Next.js', 'Content structure and app routing stay in one system.'],
      [
        'TypeScript',
        'Shared components stay easier to scale when page combinations grow.',
      ],
      [
        'Tailwind CSS',
        'Semantic tokens stay fast while each page still keeps a distinct mood.',
      ],
      [
        'Storybook',
        'Useful when the component surface grows and visual decisions need a stable reference.',
      ],
    ] as const,
    orbitTitle: 'What this design system is aiming for',
    orbitCopy:
      'Precise enough to feel engineered, loose enough to still read as an individual maker space. The blog and portfolio sit on the same base without looking templated.',
    noteTitle: 'Working orbit',
    noteCopy:
      'Reading, documenting, and presenting should feel like parts of the same studio rather than separate products.',
  },
} as const;

const stackSeeds = [
  { label: 'NX', name: 'Next.js' },
  { label: 'TS', name: 'TypeScript' },
  { label: 'TW', name: 'Tailwind' },
] as const;

export default function PortfolioHome({
  locale = defaultLocale,
}: PortfolioHomeProps) {
  const copy = content[locale] ?? content[defaultLocale];
  const blogHref = getLocalizedPath('/blog', locale);
  const aboutHref = getLocalizedPath('/about', locale);

  return (
    <div className='min-h-screen bg-bg-primary text-primary'>
      <Sidebar />
      <main className='lg:ml-80'>
        <Container
          maxWidth='7xl'
          className='px-5 pb-16 pt-8 sm:px-8 lg:px-12 lg:pt-12'
        >
          <div className='mb-8'>
            <BreadCrumb
              items={[
                {
                  label: copy.breadcrumbRoot,
                  href: getLocalizedPath('/', locale),
                },
                { label: copy.breadcrumbCurrent, current: true },
              ]}
              className='text-secondary'
            />
          </div>

          <Section
            variant='elevated'
            size='xl'
            className='overflow-hidden rounded-[2rem] border border-border-primary bg-[radial-gradient(circle_at_top_left,rgba(183,126,74,0.18),transparent_28%),linear-gradient(135deg,rgba(248,243,235,0.96),rgba(255,253,248,0.9))] p-6 shadow-soft sm:p-8 lg:p-12'
            shadow='none'
          >
            <div className='grid gap-10 lg:grid-cols-[minmax(0,1fr)_20rem] lg:items-start'>
              <div>
                <p className='mb-4 text-[0.72rem] font-semibold uppercase tracking-[0.32em] text-brand'>
                  {copy.kicker}
                </p>
                <h1 className='max-w-4xl font-display text-display-hero leading-[0.92] text-primary'>
                  {copy.title}
                </h1>
                <p className='mt-6 max-w-2xl text-base leading-7 text-secondary sm:text-lg'>
                  {copy.summary}
                </p>
                <div className='mt-8 flex flex-wrap gap-3'>
                  <Link
                    href={blogHref}
                    className='inline-flex min-h-12 items-center justify-center rounded-full border border-brand bg-brand px-6 py-3 text-sm font-semibold text-inverse transition duration-200 hover:-translate-y-0.5 hover:bg-brand-strong'
                  >
                    {copy.primaryCta}
                  </Link>
                  <Link
                    href={aboutHref}
                    className='inline-flex min-h-12 items-center justify-center rounded-full border border-border-strong bg-bg-panel px-6 py-3 text-sm font-semibold text-primary transition duration-200 hover:-translate-y-0.5 hover:border-brand hover:text-brand'
                  >
                    {copy.secondaryCta}
                  </Link>
                </div>
              </div>

              <Section
                variant='card'
                className='rounded-[1.75rem] border border-border-primary bg-bg-panel p-5'
                shadow='none'
              >
                <p className='text-xs uppercase tracking-[0.26em] text-tertiary'>
                  {copy.noteTitle}
                </p>
                <p className='mt-4 text-sm leading-6 text-secondary'>
                  {copy.noteCopy}
                </p>
                <div className='mt-6'>
                  <AvatarGroup className='mb-4'>
                    {stackSeeds.map(seed => (
                      <Avatar
                        key={seed.label}
                        fallback={seed.label}
                        alt={seed.name}
                        className='ring-4 ring-[rgba(255,250,242,0.85)]'
                      />
                    ))}
                  </AvatarGroup>
                  <div className='space-y-3'>
                    {stackSeeds.map(seed => (
                      <div
                        key={seed.label}
                        className='flex items-center justify-between border-b border-border-primary pb-3 text-sm text-secondary last:border-b-0 last:pb-0'
                      >
                        <span>{seed.name}</span>
                        <span className='rounded-full bg-bg-muted px-3 py-1 text-[0.72rem] font-semibold uppercase tracking-[0.18em] text-brand'>
                          {seed.label}
                        </span>
                      </div>
                    ))}
                  </div>
                </div>
              </Section>
            </div>
          </Section>

          <div className='mt-8 grid gap-4 lg:grid-cols-3'>
            {[
              [copy.statLabelA, copy.statValueA, copy.statCopyA],
              [copy.statLabelB, copy.statValueB, copy.statCopyB],
              [copy.statLabelC, copy.statValueC, copy.statCopyC],
            ].map(([label, value, body]) => (
              <Section
                key={label}
                variant='card'
                className='rounded-[1.5rem] bg-bg-panel'
                shadow='none'
              >
                <p className='text-xs uppercase tracking-[0.24em] text-tertiary'>
                  {label}
                </p>
                <p className='mt-4 font-display text-display-title text-primary'>
                  {value}
                </p>
                <p className='mt-3 text-sm leading-6 text-secondary'>{body}</p>
              </Section>
            ))}
          </div>

          <div className='mt-16 grid gap-6 xl:grid-cols-[minmax(0,1.15fr)_minmax(0,0.85fr)]'>
            <Section
              variant='default'
              className='rounded-[2rem] border border-border-primary bg-bg-panel'
              shadow='none'
            >
              <p className='text-xs uppercase tracking-[0.28em] text-brand'>
                {copy.featureTitle}
              </p>
              <p className='mt-4 max-w-2xl text-base leading-7 text-secondary'>
                {copy.featureLead}
              </p>
              <div className='mt-8 grid gap-4 md:grid-cols-3'>
                {copy.features.map(feature => (
                  <div
                    key={feature.title}
                    className='rounded-[1.4rem] border border-border-primary bg-bg-muted p-5'
                  >
                    <h2 className='font-display text-display-card text-primary'>
                      {feature.title}
                    </h2>
                    <p className='mt-3 text-sm leading-6 text-secondary'>
                      {feature.copy}
                    </p>
                  </div>
                ))}
              </div>
            </Section>

            <Section
              variant='filled'
              className='rounded-[2rem] border border-border-primary bg-[linear-gradient(180deg,rgba(241,233,219,0.84),rgba(255,251,244,0.96))]'
              shadow='none'
            >
              <p className='text-xs uppercase tracking-[0.28em] text-brand'>
                {copy.systemTitle}
              </p>
              <p className='mt-4 text-sm leading-6 text-secondary'>
                {copy.systemLead}
              </p>
              <div className='mt-6 space-y-3'>
                {copy.systemItems.map(item => (
                  <div
                    key={item}
                    className='rounded-[1.25rem] border border-border-primary bg-bg-panel px-4 py-4 text-sm leading-6 text-primary'
                  >
                    {item}
                  </div>
                ))}
              </div>
            </Section>
          </div>

          <div className='mt-16 grid gap-6 lg:grid-cols-[minmax(0,1fr)_22rem]'>
            <Section
              variant='outlined'
              className='rounded-[2rem] border border-border-primary bg-transparent'
              shadow='none'
            >
              <p className='text-xs uppercase tracking-[0.28em] text-brand'>
                {copy.stackTitle}
              </p>
              <p className='mt-4 text-base leading-7 text-secondary'>
                {copy.stackLead}
              </p>
              <div className='mt-8 grid gap-4 md:grid-cols-2'>
                {copy.stackItems.map(([label, body]) => (
                  <div
                    key={label}
                    className='rounded-[1.5rem] border border-border-primary bg-bg-panel p-5'
                  >
                    <h3 className='text-sm font-semibold uppercase tracking-[0.18em] text-brand'>
                      {label}
                    </h3>
                    <p className='mt-3 text-sm leading-6 text-secondary'>
                      {body}
                    </p>
                  </div>
                ))}
              </div>
            </Section>

            <Section
              variant='card'
              className='rounded-[2rem] bg-[linear-gradient(160deg,rgba(48,61,56,0.94),rgba(23,28,27,0.98))] text-inverse'
              shadow='none'
            >
              <p className='text-xs uppercase tracking-[0.28em] text-[rgba(223,199,160,0.86)]'>
                {copy.orbitTitle}
              </p>
              <p className='mt-5 font-display text-display-card leading-tight text-white'>
                {copy.orbitCopy}
              </p>
            </Section>
          </div>
        </Container>
      </main>
    </div>
  );
}
