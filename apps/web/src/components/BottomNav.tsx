'use client';

import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { APP_NAV } from './SiteHeader';
import { Icon } from './Icon';

/** Mobile/tablet bottom navigation (hidden on lg+, where the top nav takes over). */
export function BottomNav() {
  const pathname = usePathname();
  return (
    <nav
      aria-label="Primary"
      className="fixed inset-x-0 bottom-0 z-40 border-t-[1.5px] border-line bg-white/95 backdrop-blur-xl lg:hidden"
      style={{ paddingBottom: 'env(safe-area-inset-bottom)' }}
    >
      <ul className="mx-auto flex max-w-xl items-stretch justify-around px-2 pt-1.5 pb-1.5">
        {APP_NAV.map((item) => {
          const active = item.match.some((m) => pathname === m || pathname.startsWith(`${m}/`));
          return (
            <li key={item.href} className="flex-1">
              <Link
                href={item.href}
                aria-current={active ? 'page' : undefined}
                className="group flex min-h-14 flex-col items-center justify-center gap-0.5 rounded-2xl text-[11px] font-bold transition-colors"
              >
                <span
                  className={`flex h-8 w-14 items-center justify-center rounded-full transition-colors ${
                    active ? 'bg-brand text-white' : 'text-ink-soft group-hover:bg-sky-soft group-hover:text-brand'
                  }`}
                >
                  <Icon name={item.icon} size={20} />
                </span>
                <span className={active ? 'text-brand' : 'text-ink-soft'}>{item.label}</span>
              </Link>
            </li>
          );
        })}
      </ul>
    </nav>
  );
}
