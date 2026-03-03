'use client';

import Link from 'next/link';
import { usePathname } from 'next/navigation';

import { LanguageSwitcher } from '@/components/ui/LanguageSwitcher';
import { defaultLocale } from '@/i18n/config';
import {
  extractLocaleFromPath,
  getLocalizedPath,
  removeLocaleFromPath,
} from '@/utils/locale';

export default function Sidebar() {
  const pathname = usePathname();
  const activeLocale = extractLocaleFromPath(pathname) ?? defaultLocale;
  const normalizedPath = removeLocaleFromPath(pathname);
  const labels =
    activeLocale === 'ko'
      ? {
          home: '홈',
          blog: '블로그',
          craft: '작업',
          about: '소개',
          admin: '관리',
        }
      : {
          home: 'Home',
          blog: 'Blog',
          craft: 'Work',
          about: 'About',
          admin: 'Admin',
        };

  const menuItems = [
    { id: 'home', path: '/', index: '01', title: labels.home },
    { id: 'blog', path: '/blog', index: '02', title: labels.blog },
    { id: 'craft', path: '/craft', index: '03', title: labels.craft },
    { id: 'about', path: '/about', index: '04', title: labels.about },
    { id: 'admin', path: '/admin', index: '05', title: labels.admin },
  ];

  return (
    <aside className='border-b border-border-primary bg-[rgba(255,250,242,0.85)] backdrop-blur-xl lg:fixed lg:inset-y-0 lg:left-0 lg:w-80 lg:border-b-0 lg:border-r'>
      <div className='flex h-full flex-col px-5 py-5 sm:px-6 lg:px-8 lg:py-8'>
        <div className='flex items-start justify-between gap-4 lg:block'>
          <div>
            <Link href={getLocalizedPath('/', activeLocale)} className='block'>
              <p className='text-[0.72rem] font-semibold uppercase tracking-[0.32em] text-brand'>
                Studio Log
              </p>
              <h1 className='mt-3 font-display text-4xl leading-none text-primary'>
                Granen
                <span className='block text-secondary'>Archive</span>
              </h1>
            </Link>
            <p className='mt-4 max-w-[15rem] text-sm leading-6 text-secondary'>
              Product thinking, frontend craft, and notes reorganized for a
              personal portfolio.
            </p>
          </div>

          <LanguageSwitcher className='shrink-0 lg:hidden' />
        </div>

        <nav className='mt-8 grid grid-cols-2 gap-2 sm:grid-cols-3 lg:grid-cols-1'>
          {menuItems.map(item => {
            const href = getLocalizedPath(item.path, activeLocale);
            const isActive = normalizedPath === item.path;
            return (
              <Link
                key={item.id}
                href={href}
                className={`group rounded-[1.25rem] border px-4 py-3 transition duration-200 ${
                  isActive
                    ? 'border-border-strong bg-bg-secondary text-primary shadow-soft'
                    : 'border-border-primary bg-bg-panel text-secondary hover:-translate-y-0.5 hover:border-border-strong hover:bg-bg-panel'
                }`}
              >
                <div className='flex items-center justify-between gap-3'>
                  <span className='text-xs font-semibold uppercase tracking-[0.24em] text-tertiary'>
                    {item.index}
                  </span>
                  <span className='font-medium text-primary'>{item.title}</span>
                </div>
              </Link>
            );
          })}
        </nav>

        <div className='mt-8 hidden lg:block'>
          <LanguageSwitcher />
        </div>

        <div className='mt-8 rounded-[1.5rem] border border-border-primary bg-bg-muted p-4'>
          <p className='text-xs uppercase tracking-[0.24em] text-brand'>
            Design note
          </p>
          <p className='mt-3 text-sm leading-6 text-secondary'>
            Shared components were kept. Product branding and company-heavy UI
            signals were removed.
          </p>
        </div>

        <div className='mt-auto pt-8 text-sm text-tertiary'>
          <p>© 2026 Studio Log</p>
          <p className='mt-1'>
            Built with Next.js and a smaller design system.
          </p>
        </div>
      </div>
    </aside>
  );
}
