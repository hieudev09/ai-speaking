import type { ReactNode } from 'react';
import Image from 'next/image';
import { Logo } from '@/components/Logo';

/** Auth group layout — split screen on desktop, single card on phones/tablets. */
export default function AuthLayout({ children }: { children: ReactNode }) {
  return (
    <div className="sky-canvas grid min-h-dvh lg:grid-cols-[1fr_1.1fr]">
      <aside className="relative hidden overflow-hidden lg:block" aria-hidden="true">
        <Image
          src="/assets/educulture/hero-explorer.jpg"
          alt=""
          fill
          priority
          sizes="50vw"
          className="object-cover"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-brand-deep/70 via-transparent to-transparent" />
        <div className="absolute inset-x-10 bottom-10 text-white">
          <p className="text-3xl font-extrabold leading-tight">Every day is a new adventure around the world.</p>
          <p className="mt-2 font-medium text-white/90">Safe, ad-free learning for curious kids aged 2–7.</p>
        </div>
      </aside>
      <div className="flex flex-col items-center justify-center px-4 py-8 sm:px-8">
        <div className="mb-6">
          <Logo />
        </div>
        <div className="animate-pop w-full max-w-md">{children}</div>
      </div>
    </div>
  );
}
