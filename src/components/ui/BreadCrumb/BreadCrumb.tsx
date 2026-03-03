'use client';
import React from 'react';
import Link from 'next/link';
import { usePathname } from 'next/navigation';

import { cn } from '@/utils/cn'; // if not available, replace cn with simple join

export type BreadCrumbItem = {
  /** 화면에 보일 라벨 */
  label: React.ReactNode;
  /** 링크 경로 (마지막 항목은 보통 생략) */
  href?: string;
  /** 현재 페이지 여부 */
  current?: boolean;
};

export interface BreadCrumbProps {
  /** 명시적으로 아이템을 넘기고 싶을 때 사용 (넘기면 pathname 파싱은 생략) */
  items?: BreadCrumbItem[];
  /** 기본은 현재 경로(usePathname). 외부에서 특정 경로를 기준으로 생성하고 싶을 때 */
  pathnameOverride?: string;
  /** 각 세그먼트 → 라벨 매핑 (프론트에서 들고 있는 route data를 여기에 주입) */
  segmentMap?: Record<string, React.ReactNode>;
  /** 세그먼트 라벨 커스터마이저 (segment, index, allSegments) */
  segmentLabelResolver?: (
    segment: string,
    index: number,
    allSegments: string[]
  ) => React.ReactNode;
  /** 제외할 세그먼트 (ex: ["api", "_next"]) */
  exclude?: (seg: string, idx: number) => boolean;
  /** 루트(홈) 표시 여부 (기본 true) */
  showRoot?: boolean;
  /** 루트 라벨 (기본: Home) */
  rootLabel?: React.ReactNode;
  /** 구분자 커스텀 (기본 "/") */
  separator?: React.ReactNode;
  /** 래퍼 클래스 */
  className?: string;
}

/** 기본 라벨 포매터: "vip-seat" → "Vip seat" */
const humanize = (raw: string) => {
  try {
    const d = decodeURIComponent(raw);
    return d
      .replace(/[-_]+/g, ' ')
      .replace(/\s+/g, ' ')
      .trim()
      .replace(/\b\w/g, c => c.toUpperCase());
  } catch {
    return raw;
  }
};

/** 세그먼트가 동적 파라미터([id], [slug])처럼 보이는지 */
const isDynamic = (seg: string) => /^(\[.*\])$/.test(seg);

export function BreadCrumb({
  items,
  pathnameOverride,
  segmentMap,
  segmentLabelResolver,
  exclude,
  showRoot = true,
  rootLabel = 'Home',
  separator = '/',
  className,
}: BreadCrumbProps) {
  const pathnameFromHook = usePathname();
  const pathname = pathnameOverride ?? pathnameFromHook ?? '/';

  // items가 명시되면 그대로 사용
  const computed: BreadCrumbItem[] = React.useMemo(() => {
    if (items && items.length) return items;

    // 쿼리/해시 제거
    const base = pathname?.split('?')[0]?.split('#')[0];
    const parts = base?.split('/').filter(Boolean);

    const filtered = parts?.filter((seg, idx) =>
      exclude ? !exclude(seg, idx) : true
    );

    const acc: BreadCrumbItem[] = [];
    let href = '';

    if (showRoot) {
      acc.push({
        label: rootLabel,
        href: '/',
        current: filtered?.length === 0,
      });
    }

    filtered?.forEach((seg, i) => {
      href += `/${seg}`;
      const isLast = i === filtered.length - 1;

      const mapped = segmentMap?.[seg];
      const label =
        mapped ??
        segmentLabelResolver?.(seg, i, filtered) ??
        (isDynamic(seg) ? seg.replace(/\[|\]/g, '') : humanize(seg));

      const item: BreadCrumbItem = {
        label,
        current: isLast,
      };
      if (!isLast) item.href = href;

      acc.push(item);
    });

    return acc;
  }, [
    items,
    pathname,
    segmentMap,
    segmentLabelResolver,
    exclude,
    showRoot,
    rootLabel,
  ]);

  if (!computed.length) return null;

  return (
    <nav aria-label='Breadcrumb' className={cn('text-sm', className)}>
      <ol className='flex flex-wrap items-center gap-2 text-secondary'>
        {computed.map((c, idx) => (
          <li key={idx} className='flex items-center'>
            {idx > 0 && (
              <span className='mx-2 select-none text-tertiary'>
                {separator}
              </span>
            )}
            {c.current || !c.href ? (
              <span aria-current='page' className='font-medium text-primary'>
                {c.label}
              </span>
            ) : (
              <Link
                href={c.href}
                className='underline-offset-2 transition-colors hover:text-primary hover:underline'
              >
                {c.label}
              </Link>
            )}
          </li>
        ))}
      </ol>
    </nav>
  );
}
