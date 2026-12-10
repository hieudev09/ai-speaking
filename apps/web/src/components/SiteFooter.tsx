import Link from 'next/link';
import { Logo } from './Logo';

const COLUMNS = [
  {
    title: 'Learning Worlds',
    links: [
      { href: '/courses', label: 'Cultural Stories' },
      { href: '/conversations', label: 'Talk Activities' },
      { href: '/dashboard', label: 'Explore' },
      { href: '/passport', label: 'Passport' },
    ],
  },
  {
    title: 'Family & School',
    links: [
      { href: '/#parents', label: 'Parents Zone' },
      { href: '/pricing', label: 'Plans & Pricing' },
      { href: '/#parents', label: 'Safety Promise' },
      { href: '/register', label: 'For Educators' },
    ],
  },
  {
    title: 'Account',
    links: [
      { href: '/login', label: 'Log in' },
      { href: '/register', label: 'Create account' },
      { href: '/forgot-password', label: 'Reset password' },
    ],
  },
];

export function SiteFooter() {
  return (
    <footer className="mt-16 border-t-[1.5px] border-line bg-white">
      <div className="container-page grid gap-10 py-12 md:grid-cols-[1.4fr_repeat(3,1fr)]">
        <div className="max-w-xs">
          <Logo />
          <p className="mt-4 text-sm font-medium leading-relaxed text-ink-soft">
            Joyful speaking, stories and cultures for little explorers aged 2–7 — safe, ad-free and
            guided by early childhood educators.
          </p>
        </div>
        {COLUMNS.map((col) => (
          <nav key={col.title} aria-label={col.title}>
            <h2 className="mb-3 text-xs font-extrabold uppercase tracking-[0.12em] text-ink">{col.title}</h2>
            <ul className="space-y-1">
              {col.links.map((l) => (
                <li key={l.label}>
                  <Link
                    href={l.href}
                    className="inline-flex min-h-9 items-center text-sm font-semibold text-ink-soft transition-colors hover:text-brand"
                  >
                    {l.label}
                  </Link>
                </li>
              ))}
            </ul>
          </nav>
        ))}
      </div>
      <div className="border-t border-line">
        <div className="container-page flex flex-col items-center justify-between gap-2 py-5 text-xs font-semibold text-ink-soft sm:flex-row">
          <p>© {new Date().getFullYear()} EduCulture World. Made with care for curious kids.</p>
          <p>Ad-free · Child-safe · Privacy first</p>
        </div>
      </div>
    </footer>
  );
}
