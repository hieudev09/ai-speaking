'use client';

import { useEffect, useState } from 'react';
import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { authStorage } from '@/lib/auth';
import { Icon, type IconName } from './Icon';
import { Logo } from './Logo';
import { NotificationBell } from './NotificationBell';

export interface NavItem {
  href: string;
  label: string;
  icon: IconName;
  /** Route prefixes that mark this item as active */
  match: string[];
}

/** Primary information architecture shared by desktop top-nav and mobile bottom-nav. */
export const APP_NAV: NavItem[] = [
  { href: '/dashboard', label: 'Explore', icon: 'explore', match: ['/dashboard'] },
  { href: '/courses', label: 'Stories', icon: 'stories', match: ['/courses'] },
  { href: '/conversations', label: 'Activities', icon: 'activities', match: ['/conversations'] },
  { href: '/passport', label: 'Passport', icon: 'passport', match: ['/passport'] },
  { href: '/pricing', label: 'Parents', icon: 'parents', match: ['/pricing'] },
];

const MARKETING_NAV = [
  { href: '/#cultures', label: 'World Cultures' },
  { href: '/#pathways', label: 'Learning Pathways' },
  { href: '/#stories', label: 'Cultural Stories' },
  { href: '/#parents', label: 'Parents Zone' },
  { href: '/pricing', label: 'Plans' },
];

function isActive(pathname: string, item: NavItem) {
  return item.match.some((m) => pathname === m || pathname.startsWith(`${m}/`));
}

export function SiteHeader({ variant = 'app' }: { variant?: 'app' | 'marketing' }) {
  const pathname = usePathname();
  const [open, setOpen] = useState(false);
  const [initial, setInitial] = useState<string | null>(null);

  useEffect(() => {
    const user = authStorage.getUser();
    const name = user?.profile?.firstName || user?.email;
    setInitial(name ? name.charAt(0).toUpperCase() : null);
  }, [pathname]);

  useEffect(() => setOpen(false), [pathname]);

  return (
    <header className="sticky top-0 z-40 border-b-[1.5px] border-line bg-white/85 backdrop-blur-xl">
      <div className="container-page flex h-16 items-center justify-between gap-3 lg:h-[72px]">
        <Logo />

        {variant === 'app' ? (
          <nav aria-label="Primary" className="hidden items-center gap-1 lg:flex">
            {APP_NAV.map((item) => {
              const active = isActive(pathname, item);
              return (
                <Link
                  key={item.href}
                  href={item.href}
                  aria-current={active ? 'page' : undefined}
                  className={`flex min-h-11 items-center gap-2 rounded-full px-4 text-sm font-bold transition-colors ${
                    active ? 'bg-brand text-white shadow-[0_3px_0_var(--color-brand-deep)]' : 'text-ink-soft hover:bg-sky-soft hover:text-brand'
                  }`}
                >
                  <Icon name={item.icon} size={18} />
                  {item.label}
                </Link>
              );
            })}
          </nav>
        ) : (
          <nav aria-label="Primary" className="hidden items-center gap-1 xl:flex">
            {MARKETING_NAV.map((item) => (
              <Link
                key={item.href}
                href={item.href}
                className="flex min-h-11 items-center rounded-full px-4 text-sm font-bold text-ink-soft transition-colors hover:bg-sky-soft hover:text-brand"
              >
                {item.label}
              </Link>
            ))}
          </nav>
        )}

        <div className="flex items-center gap-2 sm:gap-3">
          {variant === 'app' ? (
            <>
              <span className="badge badge-sun hidden !normal-case !tracking-normal px-3 py-1.5 text-xs sm:inline-flex">
                Ages 2–7
              </span>
              <NotificationBell />
              <Link
                href={initial ? '/passport' : '/login'}
                className="flex h-11 w-11 items-center justify-center rounded-full bg-brand text-base font-extrabold text-white shadow-[0_3px_0_var(--color-brand-deep)]"
                aria-label={initial ? 'Open my passport' : 'Log in'}
              >
                {initial ?? <Icon name="user" size={20} />}
              </Link>
            </>
          ) : (
            <>
              <Link href="/login" className="btn btn-ghost btn-sm hidden sm:inline-flex">
                Log in
              </Link>
              <Link href="/register" className="btn btn-primary btn-sm">
                Start free
              </Link>
              <button
                type="button"
                className="flex h-11 w-11 items-center justify-center rounded-full border-2 border-line text-ink xl:hidden"
                aria-label={open ? 'Close menu' : 'Open menu'}
                aria-expanded={open}
                onClick={() => setOpen((v) => !v)}
              >
                <Icon name={open ? 'close' : 'menu'} size={20} />
              </button>
            </>
          )}
        </div>
      </div>

      {variant === 'marketing' && open && (
        <nav aria-label="Mobile" className="animate-pop border-t border-line bg-white px-4 py-3 xl:hidden">
          <ul className="mx-auto grid max-w-lg gap-1">
            {MARKETING_NAV.map((item) => (
              <li key={item.href}>
                <Link
                  href={item.href}
                  className="flex min-h-12 items-center rounded-2xl px-4 text-base font-bold text-ink hover:bg-sky-soft"
                >
                  {item.label}
                </Link>
              </li>
            ))}
            <li>
              <Link href="/login" className="flex min-h-12 items-center rounded-2xl px-4 text-base font-bold text-brand hover:bg-sky-soft sm:hidden">
                Log in
              </Link>
            </li>
          </ul>
        </nav>
      )}
    </header>
  );
}
