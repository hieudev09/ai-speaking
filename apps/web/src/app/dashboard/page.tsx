'use client';

import { useState, useEffect } from 'react';
import Image from 'next/image';
import Link from 'next/link';
import type {
  UserStreakDto,
  UserAchievementDto,
  QuotaStatusDto,
  UserRecommendationsDto,
  UserSubscriptionDto,
} from '@ai-platform/types';
import { getUserStreak, getUserAchievements } from '../../lib/gamification';
import { getQuotaStatus, getCurrentSubscription } from '../../lib/subscriptions';
import { getUserRecommendations } from '../../lib/recommendations';
import { authStorage } from '../../lib/auth';
import { Icon, type IconName } from '../../components/Icon';

const PATHWAYS: { title: string; sub: string; count: string; icon: IconName; tone: string; href: string }[] = [
  { title: 'World Tour', sub: 'Countries & Landmarks', count: '18 Lands', icon: 'globe', tone: 'bg-sun-soft text-[#6a4800]', href: '/courses' },
  { title: 'Language Garden', sub: '100+ First Words', count: '4 Languages', icon: 'translate', tone: 'bg-sky-soft text-brand-deep', href: '/conversations' },
  { title: 'Rhythm & Music', sub: 'Indigenous Instruments', count: '12 Tunes', icon: 'music', tone: 'bg-[#ffdbd0] text-coral-deep', href: '/courses' },
  { title: 'Math & Logic', sub: 'Early Shapes & Numbers', count: '24 Games', icon: 'puzzle', tone: 'bg-mint-soft text-[#1f6b24]', href: '/courses' },
];

const ACTIVITY_ART = [
  '/assets/educulture/activity-origami.jpg',
  '/assets/educulture/activity-nile.jpg',
  '/assets/educulture/activity-nordic.jpg',
];

const TAGS = ['For You', 'World Cultures', 'Learning Games', 'Songs'];

export default function DashboardPage() {
  const [streak, setStreak] = useState<UserStreakDto | null>(null);
  const [achievements, setAchievements] = useState<UserAchievementDto[]>([]);
  const [quota, setQuota] = useState<QuotaStatusDto | null>(null);
  const [subscription, setSubscription] = useState<UserSubscriptionDto | null>(null);
  const [recommendations, setRecommendations] = useState<UserRecommendationsDto | null>(null);
  const [loading, setLoading] = useState(true);
  const [name, setName] = useState('Explorer');
  const [tag, setTag] = useState(TAGS[0]);

  useEffect(() => {
    const user = authStorage.getUser();
    if (user?.profile?.firstName) setName(user.profile.firstName);

    async function loadDashboardData() {
      try {
        const [streakRes, achRes, quotaRes, subRes, recRes] = await Promise.all([
          getUserStreak().catch(() => ({
            currentStreak: 1,
            longestStreak: 3,
            lastActivityDate: null,
            isActiveToday: false,
            streakStatus: 'pending' as const,
          })),
          getUserAchievements().catch(() => []),
          getQuotaStatus().catch(() => ({
            usedToday: 2,
            limit: 10,
            remaining: 8,
            isUnlimited: false,
            canProceed: true,
            planName: 'Free',
          })),
          getCurrentSubscription().catch(() => null),
          getUserRecommendations().catch(() => ({
            weakestSkill: 'pronunciation',
            averageScore: 68,
            recommendations: [
              {
                id: 'starter-1',
                title: 'Origami Animal Folding',
                description: 'Fold playful cranes and practise the words “fold”, “wing” and “paper”.',
                type: 'pronunciation_drill' as const,
                targetSkill: 'pronunciation' as const,
                actionUrl: '/courses/english-basics/lessons/1',
                level: 'Beginner',
                reason: 'Short sounds are great for tiny mouths — try saying each word out loud!',
              },
              {
                id: 'starter-2',
                title: 'Nile River Boat Journey',
                description: 'Chat with a friendly buddy while counting hippos along the river.',
                type: 'conversation' as const,
                targetSkill: 'fluency' as const,
                actionUrl: '/conversations',
                level: 'Beginner',
                reason: 'Talking about what you see builds confident, happy speaking.',
              },
            ],
          })),
        ]);

        setStreak(streakRes);
        setAchievements(achRes);
        setQuota(quotaRes);
        setSubscription(subRes);
        setRecommendations(recRes);
      } catch (err) {
        console.error('Failed to load dashboard data', err);
      } finally {
        setLoading(false);
      }
    }

    loadDashboardData();
  }, []);

  const limit = quota?.limit ?? 10;
  const used = quota?.usedToday ?? 2;
  const pct = quota?.isUnlimited ? 100 : Math.min(100, (used / limit) * 100);
  const unlocked = achievements.filter((a) => a.isUnlocked).length;
  const points = (streak?.currentStreak ?? 0) * 40 + unlocked * 20;

  return (
    <main className="container-page py-6 sm:py-8 lg:py-10" aria-busy={loading}>
      <h1 className="sr-only">Explore</h1>

      {/* Welcome row */}
      <section className="flex items-center justify-between gap-3">
        <div className="flex min-w-0 items-center gap-3">
          <span className="flex h-12 w-12 shrink-0 items-center justify-center rounded-full bg-sun text-ink shadow-[0_3px_0_var(--color-sun-deep)] sm:h-14 sm:w-14">
            <Icon name="user" size={26} />
          </span>
          <div className="min-w-0">
            <p className="text-[11px] font-extrabold uppercase tracking-[0.12em] text-brand">Welcome back</p>
            <p className="truncate text-xl font-extrabold text-ink sm:text-2xl lg:text-3xl">Hi {name}!</p>
          </div>
        </div>
        <span className="badge badge-sun !px-3.5 !py-2 !text-xs !normal-case !tracking-normal">
          <Icon name="star" size={14} /> {points} pts
        </span>
      </section>

      <div className="mt-6 grid gap-6 lg:grid-cols-[minmax(0,1fr)_22rem] lg:gap-8">
        <div className="min-w-0 space-y-8">
          {/* Today's quest */}
          <section aria-labelledby="quest" className="card-cloud flex flex-col gap-4 p-5 sm:flex-row sm:items-center sm:justify-between sm:p-6">
            <div className="min-w-0 flex-1">
              <p className="flex items-center gap-1.5 text-[11px] font-extrabold uppercase tracking-[0.12em] text-coral-deep">
                <Icon name="flame" size={14} /> Today&apos;s quest · {streak?.currentStreak ?? 0} day streak
              </p>
              <h2 id="quest" className="mt-1 text-lg font-extrabold leading-snug text-ink sm:text-xl">
                {quota?.isUnlimited
                  ? 'Unlimited adventures await today!'
                  : `Talk with your buddy ${Math.min(limit, 3)} times to earn today's stamp`}
              </h2>
              <div className="mt-3 flex items-center gap-3">
                <div
                  className="progress-track flex-1"
                  role="progressbar"
                  aria-valuenow={Math.round(pct)}
                  aria-valuemin={0}
                  aria-valuemax={100}
                  aria-label="Today's activity progress"
                >
                  <div className="progress-fill" style={{ width: `${pct}%` }} />
                </div>
                <span className="text-xs font-extrabold text-ink-soft">
                  {quota?.isUnlimited ? '∞' : `${used}/${limit}`}
                </span>
              </div>
            </div>
            <Link href="/conversations" className="btn btn-primary btn-lg w-full sm:w-auto">
              Resume
              <Icon name="arrowRight" size={18} />
            </Link>
          </section>

          {/* Filter chips */}
          <div className="scroll-x -mx-4 px-4 sm:mx-0 sm:px-0" role="group" aria-label="Browse by">
            {TAGS.map((t) => (
              <button key={t} type="button" className="chip" aria-pressed={tag === t} onClick={() => setTag(t)}>
                {t === TAGS[0] && <Icon name="star" size={14} />}
                {t}
              </button>
            ))}
          </div>

          {/* Story of the day */}
          <section aria-labelledby="story" className="card-cloud overflow-hidden shadow-[var(--shadow-float)]">
            <div className="grid md:grid-cols-2">
              <div className="relative aspect-[16/10] md:aspect-auto md:min-h-72">
                <Image
                  src="/assets/educulture/story-lanterns.jpg"
                  alt="A panda and a bunny in a boat among floating lanterns"
                  fill
                  priority
                  sizes="(min-width: 768px) 420px, 100vw"
                  className="object-cover"
                />
                <span className="badge badge-ink absolute left-3 top-3">
                  <Icon name="stories" size={12} /> Story of the day
                </span>
              </div>
              <div className="flex flex-col justify-center p-5 sm:p-7">
                <div className="flex flex-wrap items-center gap-2">
                  <span className="badge badge-coral">Vietnam</span>
                  <span className="text-xs font-bold text-ink-soft">8 mins · read &amp; play</span>
                </div>
                <h2 id="story" className="mt-2 text-2xl font-extrabold leading-tight text-ink">
                  Tales of the Floating Lanterns
                </h2>
                <p className="mt-2 text-sm font-medium leading-relaxed text-ink-soft sm:text-base">
                  Follow Linh as she crafts a glowing lotus lantern and makes a wish on the tranquil river of
                  Hoi An.
                </p>
                <div className="mt-5 flex items-center gap-3">
                  <Link href="/courses" className="btn btn-primary btn-lg flex-1 sm:flex-none">
                    <Icon name="play" size={18} /> Listen &amp; Play
                  </Link>
                  <button type="button" className="btn btn-soft btn-icon" aria-label="Save story for later">
                    <Icon name="bookmark" size={20} />
                  </button>
                </div>
              </div>
            </div>
          </section>

          {/* Pathways */}
          <section aria-labelledby="pathways">
            <div className="mb-3 flex items-center justify-between">
              <h2 id="pathways" className="flex items-center gap-2 text-xl font-extrabold text-ink">
                <Icon name="explore" size={22} className="text-brand" /> Learning Pathways
              </h2>
              <Link href="/courses" className="text-sm font-bold text-brand hover:underline">
                Explore all
              </Link>
            </div>
            <div className="grid grid-cols-2 gap-3 sm:gap-4 xl:grid-cols-4">
              {PATHWAYS.map((p) => (
                <Link key={p.title} href={p.href} className="card-cloud card-lift flex flex-col gap-3 p-4">
                  <span className={`flex h-12 w-12 items-center justify-center rounded-2xl ${p.tone}`}>
                    <Icon name={p.icon} size={24} />
                  </span>
                  <div>
                    <p className="font-extrabold text-ink">{p.title}</p>
                    <p className="truncate text-xs font-medium text-ink-soft">{p.sub}</p>
                  </div>
                  <p className="mt-auto flex items-center gap-1 text-xs font-extrabold text-brand">
                    {p.count} <Icon name="arrowRight" size={14} />
                  </p>
                </Link>
              ))}
            </div>
          </section>

          {/* Recommended activities */}
          <section aria-labelledby="trending">
            <div className="mb-3">
              <p className="text-[11px] font-extrabold uppercase tracking-[0.12em] text-ink-soft">
                Picked for you{recommendations?.weakestSkill ? ` · focus on ${recommendations.weakestSkill}` : ''}
              </p>
              <h2 id="trending" className="text-xl font-extrabold text-ink">Trending Activities</h2>
            </div>
            <div className="grid gap-3 md:grid-cols-2 lg:grid-cols-1 xl:grid-cols-2">
              {recommendations?.recommendations.map((rec, i) => (
                <article key={rec.id} className="card-cloud card-lift flex items-center gap-4 p-3 pr-4">
                  <div className="relative h-20 w-20 shrink-0 overflow-hidden rounded-2xl sm:h-24 sm:w-24">
                    <Image
                      src={ACTIVITY_ART[i % ACTIVITY_ART.length]}
                      alt=""
                      fill
                      sizes="96px"
                      className="object-cover"
                    />
                  </div>
                  <div className="min-w-0 flex-1">
                    <div className="mb-1 flex flex-wrap items-center gap-1.5">
                      <span className="badge badge-sun">{rec.targetSkill}</span>
                      <span className="text-xs font-bold text-ink-soft">{rec.level}</span>
                    </div>
                    <h3 className="truncate font-extrabold text-ink">{rec.title}</h3>
                    <p className="line-clamp-2 text-xs font-medium text-ink-soft sm:text-sm">{rec.description}</p>
                  </div>
                  <Link href={rec.actionUrl} className="btn btn-primary btn-icon shrink-0 !h-11 !w-11 !min-h-11" aria-label={`Start ${rec.title}`}>
                    <Icon name="play" size={18} />
                  </Link>
                </article>
              ))}
            </div>
          </section>
        </div>

        {/* Side column (stacks under content on small screens) */}
        <aside className="space-y-6 lg:sticky lg:top-24 lg:self-start">
          <section aria-labelledby="passport-preview" className="card-cloud p-5">
            <div className="flex items-center justify-between">
              <h2 id="passport-preview" className="flex items-center gap-2 text-lg font-extrabold text-ink">
                <Icon name="passport" size={20} className="text-brand" /> My Passport
              </h2>
              <Link href="/passport" className="text-sm font-bold text-brand hover:underline">
                View all
              </Link>
            </div>
            <p className="mt-1 text-xs font-semibold text-ink-soft">
              {unlocked} / {achievements.length || 5} stamps collected · best streak {streak?.longestStreak ?? 0} days
            </p>
            <ul className="mt-4 grid grid-cols-5 gap-2 lg:grid-cols-5">
              {Array.from({ length: 5 }).map((_, i) => {
                const got = i < unlocked || (achievements.length === 0 && i === 0);
                return (
                  <li
                    key={i}
                    className={`flex aspect-square items-center justify-center rounded-2xl ${
                      got ? 'bg-sun text-ink shadow-[0_3px_0_var(--color-sun-deep)]' : 'bg-sky-soft text-ink-soft/60'
                    }`}
                  >
                    <Icon name={got ? 'star' : 'lock'} size={20} />
                  </li>
                );
              })}
            </ul>
          </section>

          <section aria-labelledby="parent-zone" className="rounded-[1.5rem] border-[1.5px] border-line bg-gradient-to-br from-white to-sky-soft p-5">
            <div className="flex items-start justify-between gap-3">
              <h2 id="parent-zone" className="flex items-center gap-2 text-lg font-extrabold text-ink">
                <Icon name="shield" size={20} className="text-brand" /> Parent &amp; Family Safe Zone
              </h2>
              <span className="badge badge-mint shrink-0">100% ad-free</span>
            </div>
            <p className="mt-2 text-sm font-medium leading-relaxed text-ink-soft">
              Certified by early childhood educators. Download activities for road trips and flights — no
              internet needed.
            </p>
            <dl className="mt-4 flex items-center justify-between rounded-2xl bg-white p-3 text-sm">
              <dt className="font-bold text-ink-soft">Plan</dt>
              <dd className="font-extrabold text-ink">{subscription?.planName || quota?.planName || 'Free'}</dd>
            </dl>
            {subscription?.isUnlimited ? (
              <p className="mt-3 flex items-center gap-1.5 text-sm font-extrabold text-[#1f6b24]">
                <Icon name="check" size={16} /> Premium unlocked — unlimited adventures
              </p>
            ) : (
              <Link href="/pricing" className="btn btn-sun mt-4 w-full">
                <Icon name="bolt" size={16} /> Upgrade for unlimited play
              </Link>
            )}
          </section>
        </aside>
      </div>
    </main>
  );
}
