'use client';

import Link from 'next/link';
import { useSearchParams } from 'next/navigation';
import { Suspense } from 'react';
import { Icon } from '@/components/Icon';

function SuccessContent() {
  const searchParams = useSearchParams();
  const isMock = searchParams.get('mock') === 'true';

  return (
    <main className="container-page flex min-h-[70dvh] items-center justify-center py-12">
      <div className="card-cloud animate-pop max-w-lg p-8 text-center shadow-[var(--shadow-float)] sm:p-10">
        <div className="animate-float mx-auto mb-6 flex h-20 w-20 items-center justify-center rounded-full bg-sun text-ink shadow-[0_4px_0_var(--color-sun-deep)]">
          <Icon name="trophy" size={38} />
        </div>
        <span className="badge badge-mint">Payment successful</span>
        <h1 className="text-headline mt-4 text-ink">
          Welcome to <span className="text-brand">EduCulture Premium!</span>
        </h1>
        <p className="mt-3 font-medium leading-relaxed text-ink-soft">
          Your family now has unlimited talking activities, every cultural story and detailed progress
          reports.
        </p>

        {isMock && (
          <div className="mt-4 rounded-2xl bg-sky-soft p-3 text-sm font-semibold text-brand-deep">
            <strong>Sandbox mode:</strong> payment was automatically simulated for testing.
          </div>
        )}

        <div className="mt-8 flex flex-col items-center justify-center gap-3 sm:flex-row">
          <Link href="/dashboard" className="btn btn-primary btn-lg w-full sm:w-auto">Go to Explore</Link>
          <Link href="/conversations" className="btn btn-soft btn-lg w-full sm:w-auto">Start talking</Link>
        </div>
      </div>
    </main>
  );
}

export default function PricingSuccessPage() {
  return (
    <Suspense fallback={<div className="flex min-h-[70dvh] items-center justify-center font-bold text-ink-soft">Loading...</div>}>
      <SuccessContent />
    </Suspense>
  );
}
