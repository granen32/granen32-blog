'use client';

import { useState } from 'react';

import { Button } from '@/components/ui/Button';
import {
  Container,
  FlexLayout,
  GridLayout,
  Section,
} from '@/components/ui/Layout';

const LayoutDemo = () => {
  const [selectedLayout, setSelectedLayout] = useState<'flex' | 'grid'>('flex');
  const [flexDirection, setFlexDirection] = useState<'row' | 'column'>('row');
  const [gridCols, setGridCols] = useState<number>(3);
  const [itemsCount, setItemsCount] = useState<number>(6);

  const sampleItems = Array.from({ length: itemsCount }, (_, i) => (
    <div
      key={i}
      className='bg-brand text-white p-4 rounded-lg text-center font-semibold'
    >
      Item {i + 1}
    </div>
  ));

  return (
    <div className='p-8 max-w-7xl mx-auto'>
      <h1 className='text-heading-2xl text-primary mb-8'>
        레이아웃 컴포넌트 데모
      </h1>

      {/* 컨트롤 패널 */}
      <Section variant='card' className='mb-8'>
        <h2 className='text-heading-lg text-primary mb-4'>컨트롤 패널</h2>
        <FlexLayout direction='row' wrap='wrap' gap={4} className='mb-4'>
          <div>
            <label className='block text-body-sm text-primary mb-2'>
              레이아웃 타입
            </label>
            <FlexLayout direction='row' gap={2}>
              <Button
                onClick={() => setSelectedLayout('flex')}
                type={selectedLayout === 'flex' ? 'primary' : 'secondary'}
              >
                Flex
              </Button>
              <Button
                onClick={() => setSelectedLayout('grid')}
                type={selectedLayout === 'grid' ? 'primary' : 'secondary'}
              >
                Grid
              </Button>
            </FlexLayout>
          </div>

          {selectedLayout === 'flex' && (
            <div>
              <label className='block text-body-sm text-primary mb-2'>
                Flex 방향
              </label>
              <FlexLayout direction='row' gap={2}>
                <Button
                  onClick={() => setFlexDirection('row')}
                  type={flexDirection === 'row' ? 'primary' : 'secondary'}
                >
                  Row
                </Button>
                <Button
                  onClick={() => setFlexDirection('column')}
                  type={flexDirection === 'column' ? 'primary' : 'secondary'}
                >
                  Column
                </Button>
              </FlexLayout>
            </div>
          )}

          {selectedLayout === 'grid' && (
            <div>
              <label className='block text-body-sm text-primary mb-2'>
                Grid 열 개수
              </label>
              <FlexLayout direction='row' gap={2}>
                {[1, 2, 3, 4, 5, 6].map(cols => (
                  <Button
                    key={cols}
                    onClick={() => setGridCols(cols)}
                    type={gridCols === cols ? 'primary' : 'secondary'}
                  >
                    {cols}
                  </Button>
                ))}
              </FlexLayout>
            </div>
          )}

          <div>
            <label className='block text-body-sm text-primary mb-2'>
              아이템 개수
            </label>
            <FlexLayout direction='row' gap={2}>
              {[3, 6, 9, 12].map(count => (
                <Button
                  key={count}
                  onClick={() => setItemsCount(count)}
                  type={itemsCount === count ? 'primary' : 'secondary'}
                >
                  {count}
                </Button>
              ))}
            </FlexLayout>
          </div>
        </FlexLayout>
      </Section>

      {/* Flex Layout 예제들 */}
      {selectedLayout === 'flex' && (
        <div className='space-y-8'>
          <Section variant='elevated' shadow='lg'>
            <h2 className='text-heading-lg text-primary mb-4'>
              Flex Layout 예제
            </h2>

            <div className='space-y-6'>
              <div>
                <h3 className='text-heading-md text-primary mb-2'>
                  기본 Flex (Row)
                </h3>
                <FlexLayout
                  direction={flexDirection}
                  justify='start'
                  align='stretch'
                  spacing='md'
                  className='min-h-[100px] border border-border-primary rounded-lg p-4'
                >
                  {sampleItems.slice(0, 4)}
                </FlexLayout>
              </div>

              <div>
                <h3 className='text-heading-md text-primary mb-2'>
                  Justify Center
                </h3>
                <FlexLayout
                  direction={flexDirection}
                  justify='center'
                  align='center'
                  spacing='md'
                  className='min-h-[100px] border border-border-primary rounded-lg p-4'
                >
                  {sampleItems.slice(0, 3)}
                </FlexLayout>
              </div>

              <div>
                <h3 className='text-heading-md text-primary mb-2'>
                  Justify Between
                </h3>
                <FlexLayout
                  direction={flexDirection}
                  justify='between'
                  align='center'
                  spacing='md'
                  className='min-h-[100px] border border-border-primary rounded-lg p-4'
                >
                  {sampleItems.slice(0, 3)}
                </FlexLayout>
              </div>

              <div>
                <h3 className='text-heading-md text-primary mb-2'>Wrap</h3>
                <FlexLayout
                  direction='row'
                  wrap='wrap'
                  justify='start'
                  align='stretch'
                  spacing='md'
                  className='min-h-[100px] border border-border-primary rounded-lg p-4'
                >
                  {sampleItems}
                </FlexLayout>
              </div>
            </div>
          </Section>
        </div>
      )}

      {/* Grid Layout 예제들 */}
      {selectedLayout === 'grid' && (
        <div className='space-y-8'>
          <Section variant='elevated' shadow='lg'>
            <h2 className='text-heading-lg text-primary mb-4'>
              Grid Layout 예제
            </h2>

            <div className='space-y-6'>
              <div>
                <h3 className='text-heading-md text-primary mb-2'>
                  기본 Grid ({gridCols}열)
                </h3>
                <GridLayout
                  cols={gridCols}
                  spacing='md'
                  className='min-h-[200px] border border-border-primary rounded-lg p-4'
                >
                  {sampleItems}
                </GridLayout>
              </div>

              <div>
                <h3 className='text-heading-md text-primary mb-2'>
                  Grid with Rows (2행)
                </h3>
                <GridLayout
                  cols={gridCols}
                  rows={2}
                  spacing='md'
                  className='min-h-[200px] border border-border-primary rounded-lg p-4'
                >
                  {sampleItems}
                </GridLayout>
              </div>

              <div>
                <h3 className='text-heading-md text-primary mb-2'>
                  Grid Areas
                </h3>
                <GridLayout
                  areas="'header header header' 'sidebar main main' 'footer footer footer'"
                  cols={3}
                  rows={3}
                  spacing='md'
                  className='min-h-[300px] border border-border-primary rounded-lg p-4'
                >
                  <div
                    className='bg-info text-white p-4 rounded-lg text-center font-semibold'
                    style={{ gridArea: 'header' }}
                  >
                    Header
                  </div>
                  <div
                    className='bg-warning text-white p-4 rounded-lg text-center font-semibold'
                    style={{ gridArea: 'sidebar' }}
                  >
                    Sidebar
                  </div>
                  <div
                    className='bg-success text-white p-4 rounded-lg text-center font-semibold'
                    style={{ gridArea: 'main' }}
                  >
                    Main Content
                  </div>
                  <div
                    className='bg-danger text-white p-4 rounded-lg text-center font-semibold'
                    style={{ gridArea: 'footer' }}
                  >
                    Footer
                  </div>
                </GridLayout>
              </div>
            </div>
          </Section>
        </div>
      )}

      {/* Section 변형 예제들 */}
      <Section variant='outlined' className='mt-8'>
        <h2 className='text-heading-lg text-primary mb-4'>Section 변형 예제</h2>

        <GridLayout cols={2} gap={4}>
          <Section variant='default' size='sm'>
            <h3 className='text-heading-sm text-primary mb-2'>
              Default Section
            </h3>
            <p className='text-body-sm text-secondary'>
              기본 섹션 스타일입니다.
            </p>
          </Section>

          <Section variant='card' size='sm'>
            <h3 className='text-heading-sm text-primary mb-2'>Card Section</h3>
            <p className='text-body-sm text-secondary'>
              카드 스타일 섹션입니다.
            </p>
          </Section>

          <Section variant='elevated' size='sm' shadow='lg'>
            <h3 className='text-heading-sm text-primary mb-2'>
              Elevated Section
            </h3>
            <p className='text-body-sm text-secondary'>
              그림자가 있는 섹션입니다.
            </p>
          </Section>

          <Section variant='outlined' size='sm'>
            <h3 className='text-heading-sm text-primary mb-2'>
              Outlined Section
            </h3>
            <p className='text-body-sm text-secondary'>
              테두리만 있는 섹션입니다.
            </p>
          </Section>
        </GridLayout>
      </Section>

      {/* Container 예제 */}
      <Section variant='filled' className='mt-8'>
        <h2 className='text-heading-lg text-primary mb-4'>Container 예제</h2>

        <div className='space-y-4'>
          <Container maxWidth='sm' className='bg-info p-4 rounded-lg'>
            <p className='text-body-sm text-white text-center'>
              Small Container (max-width: 640px)
            </p>
          </Container>

          <Container maxWidth='md' className='bg-warning p-4 rounded-lg'>
            <p className='text-body-sm text-white text-center'>
              Medium Container (max-width: 768px)
            </p>
          </Container>

          <Container maxWidth='lg' className='bg-success p-4 rounded-lg'>
            <p className='text-body-sm text-white text-center'>
              Large Container (max-width: 1024px)
            </p>
          </Container>

          <Container maxWidth='xl' className='bg-danger p-4 rounded-lg'>
            <p className='text-body-sm text-white text-center'>
              Extra Large Container (max-width: 1280px)
            </p>
          </Container>
        </div>
      </Section>

      {/* 사용법 가이드 */}
      <Section variant='card' className='mt-8'>
        <h2 className='text-heading-lg text-primary mb-4'>사용법</h2>

        <div className='space-y-4'>
          <div>
            <h3 className='text-heading-sm text-primary mb-2'>FlexLayout</h3>
            <pre className='bg-bg-tertiary p-4 rounded-lg text-body-sm text-primary overflow-x-auto'>
              {`<FlexLayout
  direction="row"        // row | column | row-reverse | column-reverse
  wrap="wrap"           // nowrap | wrap | wrap-reverse
  align="center"        // start | end | center | baseline | stretch
  justify="between"     // start | end | center | between | around | evenly
  items={4}             // 표시할 아이템 개수 제한
  spacing="md"          // none | xs | sm | md | lg | xl
  gap={16}              // 커스텀 gap (숫자: 4px 단위, 문자열: CSS 값)
  padding={8}           // 커스텀 padding
  margin={4}            // 커스텀 margin
>
  {children}
</FlexLayout>`}
            </pre>
          </div>

          <div>
            <h3 className='text-heading-sm text-primary mb-2'>GridLayout</h3>
            <pre className='bg-bg-tertiary p-4 rounded-lg text-body-sm text-primary overflow-x-auto'>
              {`<GridLayout
  cols={3}              // 열 개수 또는 CSS grid-template-columns
  rows={2}              // 행 개수 또는 CSS grid-template-rows
  areas="'a b c'"       // CSS grid-template-areas
  flow="row"            // row | col | dense | row-dense | col-dense
  autoCols="fr"         // auto | min | max | fr
  autoRows="min"        // auto | min | max | fr
  items={6}             // 표시할 아이템 개수 제한
  spacing="md"          // none | xs | sm | md | lg | xl
  gap={16}              // 커스텀 gap
>
  {children}
</GridLayout>`}
            </pre>
          </div>

          <div>
            <h3 className='text-heading-sm text-primary mb-2'>Section</h3>
            <pre className='bg-bg-tertiary p-4 rounded-lg text-body-sm text-primary overflow-x-auto'>
              {`<Section
  variant="card"        // default | card | elevated | outlined | filled
  size="md"             // sm | md | lg | xl
  rounded={true}        // boolean
  shadow="md"           // none | sm | md | lg | xl
  gap={8}               // 커스텀 gap
  padding={16}          // 커스텀 padding
  margin={8}            // 커스텀 margin
>
  {children}
</Section>`}
            </pre>
          </div>
        </div>
      </Section>
    </div>
  );
};

export default LayoutDemo;
