'use client';

import { useState, useEffect } from 'react';
import { useRouter } from 'next/navigation';
import type { SubscriptionPlanDto, UserSubscriptionDto } from '@ai-platform/types';
import { getSubscriptionPlans, getCurrentSubscription } from '../../lib/subscriptions';
import { createCheckout, mockCompletePayment } from '../../lib/payments';
import { Icon } from '../../components/Icon';

export default function PricingPage() {
  const router = useRouter();
  const [plans, setPlans] = useState<SubscriptionPlanDto[]>([]);
  const [currentSub, setCurrentSub] = useState<UserSubscriptionDto | null>(null);
  const [loading, setLoading] = useState(true);
  const [checkoutLoading, setCheckoutLoading] = useState<string | null>(null);
  const [billingCycle, setBillingCycle] = useState<'monthly' | 'yearly'>('yearly');

  useEffect(() => {
    async function loadData() {
      try {
        const [plansRes, subRes] = await Promise.all([
          getSubscriptionPlans().catch(() => []),
          getCurrentSubscription().catch(() => null),
        ]);
        setPlans(plansRes);
        setCurrentSub(subRes);
      } catch (err) {
        console.error('Failed to load plans', err);
      } finally {
        setLoading(false);
      }
    }
    loadData();
  }, []);

  const handleSubscribe = async (plan: SubscriptionPlanDto) => {
    if (plan.price === 0) {
      router.push('/conversations');
      return;
    }

    setCheckoutLoading(plan.id);
    try {
      const res = await createCheckout({
        planId: plan.id,
        successUrl: `${window.location.origin}/pricing/success?plan_id=${plan.id}`,
        cancelUrl: `${window.location.origin}/pricing/cancel`,
      });

      if (res.isMock) {
        // Instant sandbox upgrade for dev testing
        await mockCompletePayment(plan.id);
        router.push(`/pricing/success?plan_id=${plan.id}&mock=true`);
      } else if (res.checkoutUrl) {
        window.location.href = res.checkoutUrl;
      }
    } catch (err: any) {
      console.error('Checkout failed', err);
      // Fallback sandbox test
      try {
        await mockCompletePayment(plan.id);
        router.push(`/pricing/success?plan_id=${plan.id}&mock=true`);
      } catch {
        alert(err.message || 'Payment initiation failed');
      }
    } finally {
      setCheckoutLoading(null);
    }
  };

  const monthly = () => plans.find((p) => p.name.includes('Monthly')) || plans[1];
  const yearly = () => plans.find((p) => p.name.includes('Yearly')) || plans[2];
  const highlightYearly = billingCycle === 'yearly';

  const Feature = ({ children, on = true, tone = 'text-mint' }: { children: React.ReactNode; on?: boolean; tone?: string }) => (
    <li className={`flex items-start gap-2.5 text-sm font-semibold ${on ? 'text-ink' : 'text-ink-soft/60'}`}>
      <span className={`mt-0.5 flex h-5 w-5 shrink-0 items-center justify-center rounded-full ${on ? `bg-mint-soft ${tone}` : 'bg-sky-soft text-ink-soft/50'}`}>
        <Icon name={on ? 'check' : 'close'} size={12} strokeWidth={3} />
      </span>
      <span>{children}</span>
    </li>
  );

  return (
    <main className="container-page py-8 sm:py-12" aria-busy={loading}>
      {/* Hero */}
      <section className="mx-auto max-w-3xl text-center">
        <span className="badge badge-mint"><Icon name="shield" size={12} /> Parents zone</span>
        <h1 className="text-display mt-3 text-ink">
          Simple plans for <span className="text-brand">curious families</span>
        </h1>
        <p className="mx-auto mt-4 max-w-xl text-base font-medium text-ink-soft sm:text-lg">
          Start free with daily talking activities, or unlock unlimited stories, songs and buddy chats.
          Always ad-free. Cancel anytime.
        </p>

        <div className="mt-7 inline-flex items-center rounded-full border-2 border-line bg-white p-1.5" role="group" aria-label="Billing period">
          <button
            type="button"
            onClick={() => setBillingCycle('monthly')}
            aria-pressed={billingCycle === 'monthly'}
            className={`min-h-11 rounded-full px-5 text-sm font-extrabold transition-colors ${
              billingCycle === 'monthly' ? 'bg-brand text-white shadow-[0_3px_0_var(--color-brand-deep)]' : 'text-ink-soft hover:text-brand'
            }`}
          >
            Monthly
          </button>
          <button
            type="button"
            onClick={() => setBillingCycle('yearly')}
            aria-pressed={billingCycle === 'yearly'}
            className={`flex min-h-11 items-center gap-2 rounded-full px-5 text-sm font-extrabold transition-colors ${
              billingCycle === 'yearly' ? 'bg-brand text-white shadow-[0_3px_0_var(--color-brand-deep)]' : 'text-ink-soft hover:text-brand'
            }`}
          >
            Yearly
            <span className="badge badge-sun !px-2 !py-0.5 !text-[10px]">Save 33%</span>
          </button>
        </div>
      </section>

      {/* Plans */}
      <section className="mt-12 grid items-stretch gap-6 lg:grid-cols-3" aria-label="Plans">
        {/* Free */}
        <div className="card-cloud flex flex-col justify-between p-6 sm:p-8 lg:order-1">
          <div>
            <div className="mb-3 flex items-center justify-between">
              <h2 className="text-xl font-extrabold text-ink">Free Explorer</h2>
              <span className="badge badge-sky">Current</span>
            </div>
            <p className="mb-5 text-sm font-medium text-ink-soft">A gentle start for a daily talking habit.</p>
            <p className="mb-6">
              <span className="text-4xl font-extrabold text-ink">$0</span>
              <span className="text-sm font-bold text-ink-soft"> / forever</span>
            </p>
            <ul className="mb-8 space-y-3">
              <Feature>10 buddy conversations per day</Feature>
              <Feature>Gentle speaking feedback</Feature>
              <Feature>Starter stories &amp; songs</Feature>
              <Feature>Daily streak &amp; passport stamps</Feature>
              <Feature on={false}>Unlimited conversations</Feature>
              <Feature on={false}>Full cultural story library</Feature>
            </ul>
          </div>
          <button type="button" onClick={() => router.push('/conversations')} className="btn btn-soft btn-lg w-full">
            Play free
          </button>
        </div>

        {/* Monthly */}
        <div
          className={`card-cloud relative flex flex-col justify-between p-6 sm:p-8 lg:order-2 ${
            !highlightYearly ? 'border-brand shadow-[var(--shadow-float)] lg:-translate-y-2' : ''
          }`}
        >
          {!highlightYearly && (
            <span className="badge badge-ink absolute -top-3 left-1/2 -translate-x-1/2">Your pick</span>
          )}
          <div>
            <div className="mb-3 flex items-center justify-between">
              <h2 className="text-xl font-extrabold text-ink">Premium Monthly</h2>
              <span className="badge badge-sky">Flexible</span>
            </div>
            <p className="mb-5 text-sm font-medium text-ink-soft">Full access with month-to-month freedom.</p>
            <p className="mb-6">
              <span className="text-4xl font-extrabold text-ink">$9.99</span>
              <span className="text-sm font-bold text-ink-soft"> / month</span>
            </p>
            <ul className="mb-8 space-y-3">
              <Feature><strong>Unlimited</strong> buddy conversations</Feature>
              <Feature>Detailed pronunciation &amp; word insights</Feature>
              <Feature>All cultural stories &amp; songs</Feature>
              <Feature>Weekly parent progress report</Feature>
              <Feature>Offline downloads for trips</Feature>
            </ul>
          </div>
          <button
            type="button"
            onClick={() => {
              const plan = monthly();
              if (plan) handleSubscribe(plan);
            }}
            disabled={checkoutLoading !== null}
            className="btn btn-primary btn-lg w-full"
          >
            {checkoutLoading ? 'Processing...' : 'Upgrade monthly'}
          </button>
        </div>

        {/* Yearly */}
        <div
          className={`card-cloud relative flex flex-col justify-between p-6 sm:p-8 lg:order-3 ${
            highlightYearly ? 'border-2 border-brand shadow-[var(--shadow-float)] lg:-translate-y-2' : ''
          }`}
        >
          <span className="badge badge-sun absolute -top-3 left-1/2 -translate-x-1/2 !px-4 !py-1.5">
            <Icon name="star" size={12} /> Most popular · Save 33%
          </span>
          <div>
            <div className="mb-3 mt-1 flex items-center justify-between">
              <h2 className="text-xl font-extrabold text-ink">Premium Yearly</h2>
              <span className="badge badge-coral">Best value</span>
            </div>
            <p className="mb-5 text-sm font-medium text-ink-soft">The whole year of adventures for the whole family.</p>
            <p className="mb-6">
              <span className="text-4xl font-extrabold text-ink">$79.99</span>
              <span className="text-sm font-bold text-ink-soft"> / year</span>
              <span className="mt-1 block text-xs font-bold text-mint">Just $6.66/month, billed annually</span>
            </p>
            <ul className="mb-8 space-y-3">
              <Feature><strong>Everything</strong> in Monthly</Feature>
              <Feature><strong>Unlimited</strong> play, 365 days</Feature>
              <Feature>Up to 4 child profiles</Feature>
              <Feature>Custom AI buddy for each child</Feature>
              <Feature>Printable certificate of achievement</Feature>
            </ul>
          </div>
          <button
            type="button"
            onClick={() => {
              const plan = yearly();
              if (plan) handleSubscribe(plan);
            }}
            disabled={checkoutLoading !== null}
            className="btn btn-sun btn-lg w-full"
          >
            {checkoutLoading ? 'Redirecting...' : 'Get the yearly pass'}
          </button>
        </div>
      </section>

      {/* Comparison */}
      <section className="card-cloud mt-14 p-4 sm:p-8" aria-labelledby="compare">
        <h2 id="compare" className="mb-6 text-center text-2xl font-extrabold text-ink">
          Compare plans
        </h2>
        <div className="-mx-4 overflow-x-auto px-4 sm:mx-0 sm:px-0">
          <table className="w-full min-w-[34rem] text-left text-sm">
            <thead>
              <tr className="border-b-2 border-line text-xs font-extrabold uppercase tracking-wider text-ink-soft">
                <th scope="col" className="px-4 py-3">Feature</th>
                <th scope="col" className="px-4 py-3 text-center">Free</th>
                <th scope="col" className="px-4 py-3 text-center">Monthly</th>
                <th scope="col" className="px-4 py-3 text-center">Yearly</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-line font-semibold">
              {[
                ['Daily buddy conversations', '10 / day', 'Unlimited', 'Unlimited'],
                ['Speaking feedback', 'Gentle', 'Detailed', 'Detailed + tips'],
                ['AI buddies', 'Teacher & Friend', 'All buddies', 'All + custom'],
                ['Cultural story library', 'Starter', 'Full', 'Full'],
                ['Passport & streak rewards', 'Included', 'Included', 'Bonus stamps'],
                ['Child profiles', '1', '2', 'Up to 4'],
              ].map(([f, a, b, c]) => (
                <tr key={f}>
                  <th scope="row" className="px-4 py-3.5 font-bold text-ink">{f}</th>
                  <td className="px-4 py-3.5 text-center text-ink-soft">{a}</td>
                  <td className="px-4 py-3.5 text-center text-brand">{b}</td>
                  <td className="px-4 py-3.5 text-center text-coral-deep">{c}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </section>
    </main>
  );
}
