'use client';

import Link from 'next/link';
import { Icon } from '@/components/Icon';

export default function PricingCancelPage() {
  return (
    <main className="container-page flex min-h-[70dvh] items-center justify-center py-12">
      <div className="card-cloud animate-pop max-w-md p-8 text-center sm:p-10">
        <div className="mx-auto mb-6 flex h-16 w-16 items-center justify-center rounded-full bg-sky-soft text-brand">
          <Icon name="heart" size={30} />
        </div>
        <h1 className="mb-2 text-2xl font-extrabold text-ink">Checkout cancelled</h1>
        <p className="mb-8 font-medium leading-relaxed text-ink-soft">
          No charges were made. You can keep exploring with your Free plan or review our plans any time.
        </p>
        <div className="flex flex-col items-center justify-center gap-3 sm:flex-row">
          <Link href="/pricing" className="btn btn-primary w-full sm:w-auto">Review plans</Link>
          <Link href="/conversations" className="btn btn-soft w-full sm:w-auto">Play free</Link>
        </div>
      </div>
    </main>
  );
}
