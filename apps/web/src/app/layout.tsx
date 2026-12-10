import type { Metadata, Viewport } from 'next';
import { Plus_Jakarta_Sans } from 'next/font/google';
import './globals.css';

const jakarta = Plus_Jakarta_Sans({
  subsets: ['latin', 'vietnamese'],
  weight: ['500', '600', '700', '800'],
  variable: '--font-jakarta',
  display: 'swap',
});

export const metadata: Metadata = {
  title: 'EduCulture World — Joyful learning for little explorers',
  description:
    'A safe, ad-free learning app where kids aged 2–7 explore world cultures, stories, music and early skills — with speaking activities guided by early childhood educators.',
  keywords: ['kids learning app', 'world cultures', 'bilingual stories', 'early learning', 'speaking practice'],
  openGraph: {
    title: 'EduCulture World',
    description: 'Explore cultures, stories and early skills — safe, ad-free and joyful.',
    type: 'website',
  },
};

export const viewport: Viewport = {
  width: 'device-width',
  initialScale: 1,
  themeColor: '#1886fb',
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en" className={jakarta.variable} suppressHydrationWarning>
      <body className="min-h-dvh font-sans text-ink antialiased" suppressHydrationWarning>
        {children}
      </body>
    </html>
  );
}
