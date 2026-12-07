import type { ReactNode } from 'react';
import { SiteHeader } from './SiteHeader';
import { SiteFooter } from './SiteFooter';
import { BottomNav } from './BottomNav';

/** Shell for authenticated/app routes: header + content + footer + mobile bottom nav. */
export function AppShell({ children }: { children: ReactNode }) {
  return (
    <div className="sky-canvas has-bottom-nav flex min-h-dvh flex-col">
      <SiteHeader variant="app" />
      <div className="flex-1">{children}</div>
      <SiteFooter />
      <BottomNav />
    </div>
  );
}
