import Link from 'next/link';
import { Icon } from './Icon';

export function Logo({ compact = false }: { compact?: boolean }) {
  return (
    <Link href="/" className="flex items-center gap-2.5" aria-label="EduCulture World home">
      <span className="flex h-10 w-10 items-center justify-center rounded-2xl bg-brand text-white shadow-[0_3px_0_var(--color-brand-deep)]">
        <Icon name="globe" size={22} strokeWidth={2.2} />
      </span>
      {!compact && (
        <span className="text-lg font-extrabold leading-none tracking-tight text-ink">
          Edu<span className="text-brand">Culture</span>
          <span className="block text-[10px] font-extrabold uppercase tracking-[0.18em] text-ink-soft">World</span>
        </span>
      )}
    </Link>
  );
}
