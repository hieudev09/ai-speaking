'use client';

import { useEffect, useState } from 'react';
import Link from 'next/link';
import type { UserAchievementDto, UserStreakDto } from '@ai-platform/types';
import { getUserStreak, getUserAchievements } from '@/lib/gamification';
import { Icon } from '@/components/Icon';

const FALLBACK: UserAchievementDto[] = [
  { id: 'first-conv', achievementId: 'first-conv', title: 'First Hello', description: 'Complete your first talking activity', iconUrl: null, unlockedAt: new Date().toISOString(), isUnlocked: true, progress: 100 },
  { id: 'streak-7', achievementId: 'streak-7', title: '7-Day Explorer', description: 'Play seven days in a row', iconUrl: null, unlockedAt: '', isUnlocked: false, progress: 28 },
  { id: 'streak-30', achievementId: 'streak-30', title: '30-Day Voyager', description: 'Play thirty days in a row', iconUrl: null, unlockedAt: '', isUnlocked: false, progress: 10 },
  { id: 'conv-100', achievementId: 'conv-100', title: 'Chatty Buddy', description: 'Finish 100 talking activities', iconUrl: null, unlockedAt: '', isUnlocked: false, progress: 15 },
  { id: 'min-1000', achievementId: 'min-1000', title: 'Story Champion', description: 'Enjoy 1000 minutes of stories and speaking', iconUrl: null, unlockedAt: '', isUnlocked: false, progress: 5 },
];

export default function PassportPage() {
  const [streak, setStreak] = useState<UserStreakDto | null>(null);
  const [achievements, setAchievements] = useState<UserAchievementDto[]>([]);

  useEffect(() => {
    getUserStreak().then(setStreak).catch(() => setStreak(null));
    getUserAchievements().then(setAchievements).catch(() => setAchievements([]));
  }, []);

  const list = achievements.length > 0 ? achievements : FALLBACK;
  const unlocked = list.filter((a) => a.isUnlocked).length;

  return (
    <main className="container-page py-6 sm:py-10">
      <header className="flex flex-col gap-4 sm:flex-row sm:items-end sm:justify-between">
        <div>
          <span className="badge badge-sky"><Icon name="passport" size={12} /> My Passport</span>
          <h1 className="text-headline mt-2 text-ink">Stamps &amp; adventures</h1>
          <p className="mt-1 font-medium text-ink-soft">
            {unlocked} of {list.length} stamps collected. Keep exploring to fill your passport!
          </p>
        </div>
        <div className="flex gap-3">
          <div className="card-cloud flex items-center gap-3 px-4 py-3">
            <span className="flex h-10 w-10 items-center justify-center rounded-full bg-[#ffdbd0] text-coral-deep"><Icon name="flame" size={20} /></span>
            <div>
              <p className="text-xl font-extrabold leading-none text-ink">{streak?.currentStreak ?? 0}</p>
              <p className="text-xs font-bold text-ink-soft">day streak</p>
            </div>
          </div>
          <div className="card-cloud flex items-center gap-3 px-4 py-3">
            <span className="flex h-10 w-10 items-center justify-center rounded-full bg-sun-soft text-[#6a4800]"><Icon name="trophy" size={20} /></span>
            <div>
              <p className="text-xl font-extrabold leading-none text-ink">{streak?.longestStreak ?? 0}</p>
              <p className="text-xs font-bold text-ink-soft">best streak</p>
            </div>
          </div>
        </div>
      </header>

      <ul className="mt-8 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
        {list.map((a) => (
          <li key={a.id} className={`card-cloud flex items-start gap-4 p-5 ${a.isUnlocked ? '' : 'bg-ice'}`}>
            <span
              className={`flex h-14 w-14 shrink-0 items-center justify-center rounded-2xl ${
                a.isUnlocked ? 'bg-sun text-ink shadow-[0_3px_0_var(--color-sun-deep)]' : 'bg-sky-soft text-ink-soft/70'
              }`}
            >
              <Icon name={a.isUnlocked ? 'star' : 'lock'} size={26} />
            </span>
            <div className="min-w-0 flex-1">
              <div className="flex items-center justify-between gap-2">
                <h2 className="truncate font-extrabold text-ink">{a.title}</h2>
                {a.isUnlocked && <span className="badge badge-mint">Collected</span>}
              </div>
              <p className="mt-0.5 text-sm font-medium text-ink-soft">{a.description}</p>
              {!a.isUnlocked && (
                <div className="mt-3">
                  <div className="progress-track !h-3" role="progressbar" aria-valuenow={a.progress ?? 0} aria-valuemin={0} aria-valuemax={100} aria-label={`${a.title} progress`}>
                    <div className="progress-fill" style={{ width: `${a.progress ?? 0}%` }} />
                  </div>
                  <p className="mt-1 text-right text-xs font-bold text-ink-soft">{a.progress ?? 0}%</p>
                </div>
              )}
            </div>
          </li>
        ))}
      </ul>

      <div className="mt-10 flex flex-wrap justify-center gap-3">
        <Link href="/conversations" className="btn btn-primary btn-lg">
          <Icon name="mic" size={18} /> Earn a new stamp
        </Link>
        <Link href="/account" className="btn btn-soft btn-lg">
          <Icon name="user" size={18} /> Edit account
        </Link>
      </div>
    </main>
  );
}
