import Image from 'next/image';
import Link from 'next/link';
import { Icon, type IconName } from '@/components/Icon';
import { SiteHeader } from '@/components/SiteHeader';
import { SiteFooter } from '@/components/SiteFooter';

const FEATURED = [
  {
    title: 'Origami Animal Folding',
    tag: 'Creativity',
    place: 'Japan',
    desc: 'Fold playful cranes and puppies while learning new words.',
    img: '/assets/educulture/activity-origami.jpg',
    meta: 'Offline · Audio',
  },
  {
    title: 'Nile River Boat Journey',
    tag: 'Nature Quest',
    place: 'Egypt',
    desc: 'Count friendly hippos along the river and meet a camel.',
    img: '/assets/educulture/activity-nile.jpg',
    meta: 'Offline · 5 min',
  },
  {
    title: 'Nordic Lights Coloring',
    tag: 'Color Magic',
    place: 'Norway',
    desc: 'Paint your own aurora in the sky with a reindeer friend.',
    img: '/assets/educulture/activity-nordic.jpg',
    meta: 'Paint · 3 badges',
  },
];

const PILLARS: { icon: IconName; title: string; desc: string; tone: string; count: string }[] = [
  { icon: 'puzzle', title: 'Play · Thinking, Counting, Solving', desc: 'Early math, logic and memory games disguised as adventures.', tone: 'bg-sun-soft text-[#6a4800]', count: '150+ games' },
  { icon: 'globe', title: 'Explore · Global Horizons', desc: 'Visit 40+ lands and meet children, foods and festivals worldwide.', tone: 'bg-sky-soft text-brand-deep', count: '40+ lands' },
  { icon: 'music', title: 'Listen · Sounds of Earth', desc: 'Instruments, lullabies and songs from every continent.', tone: 'bg-[#ffdbd0] text-coral-deep', count: '120 songs' },
  { icon: 'stories', title: 'Read · Illustrated Storybooks', desc: 'Bilingual read-along tales with gentle narration and tap-to-speak words.', tone: 'bg-mint-soft text-[#1f6b24]', count: '200+ tales' },
];

const CONTROLS: { icon: IconName; title: string; desc: string }[] = [
  { icon: 'clock', title: 'Smart Screen-Time Limits', desc: 'Set daily play windows and bedtime wind-downs in a tap.' },
  { icon: 'wifiOff', title: '100% Offline Mode', desc: 'Download activities for road trips and plane journeys.' },
  { icon: 'shield', title: 'Weekly Progress Insights', desc: 'See new words, skills and cultures explored each week.' },
];

const QUOTES = [
  { name: 'Lan P.', place: 'Hanoi, Vietnam', text: 'My daughter now says “hello” in six languages and asks for the lantern story every night.' },
  { name: 'Marco R.', place: 'Lisbon, Portugal', text: 'Finally an app without ads that my 4-year-old actually talks back to. The speaking prompts are gentle and fun.' },
  { name: 'Aiko S.', place: 'Osaka, Japan', text: 'Offline mode saved our long flight. The origami activity kept him busy for an hour.' },
];

export default function HomePage() {
  return (
    <div className="sky-canvas min-h-dvh">
      <SiteHeader variant="marketing" />

      <main>
        {/* Hero */}
        <section className="container-page grid items-center gap-10 pb-12 pt-10 lg:grid-cols-[1.05fr_1fr] lg:gap-12 lg:pb-20 lg:pt-16">
          <div className="animate-pop">
            <span className="badge badge-sun mb-5 !px-4 !py-2 !text-xs">
              <Icon name="star" size={14} /> Loved by 10M+ families worldwide
            </span>
            <h1 className="text-display text-ink">
              The fun learning app for kids to <span className="text-brand">explore the world</span>
            </h1>
            <p className="mt-5 max-w-xl text-base font-medium leading-relaxed text-ink-soft sm:text-lg">
              Cultural stories, songs, creative play and gentle speaking games for children aged 2–7 —
              guided by early childhood educators and 100% ad-free.
            </p>
            <div className="mt-8 flex flex-col gap-3 sm:flex-row">
              <Link href="/register" className="btn btn-primary btn-lg">
                Start 7-day free trial
                <Icon name="arrowRight" size={18} />
              </Link>
              <Link href="/dashboard" className="btn btn-soft btn-lg">
                <Icon name="play" size={18} /> Watch &amp; explore
              </Link>
            </div>
            <dl className="mt-8 grid max-w-md grid-cols-3 gap-4 text-center sm:text-left">
              {[
                ['4.9★', 'App rating'],
                ['160+', 'Countries'],
                ['0', 'Ads, ever'],
              ].map(([v, l]) => (
                <div key={l}>
                  <dt className="text-2xl font-extrabold text-ink">{v}</dt>
                  <dd className="text-xs font-bold uppercase tracking-wider text-ink-soft">{l}</dd>
                </div>
              ))}
            </dl>
          </div>

          <div className="relative mx-auto w-full max-w-xl">
            <div className="absolute -inset-3 -z-10 rounded-[3rem] bg-gradient-to-br from-sun-soft/70 via-sky-soft to-white blur-xl" />
            <div className="overflow-hidden rounded-[2rem] border-[1.5px] border-line bg-white shadow-[var(--shadow-float)]">
              <Image
                src="/assets/educulture/hero-explorer.jpg"
                alt="A happy young explorer with a globe, surrounded by world landmarks on fluffy clouds"
                width={900}
                height={675}
                priority
                sizes="(min-width: 1024px) 560px, 100vw"
                className="h-auto w-full"
              />
            </div>
            <div className="animate-float absolute -bottom-5 left-3 flex items-center gap-3 rounded-2xl border-[1.5px] border-line bg-white px-4 py-3 shadow-[var(--shadow-float)] sm:-left-6">
              <span className="flex h-11 w-11 items-center justify-center rounded-full bg-sun text-ink">
                <Icon name="trophy" size={22} />
              </span>
              <div>
                <p className="text-sm font-extrabold text-ink">Stamp collected!</p>
                <p className="text-xs font-semibold text-ink-soft">Andean Flute · Peru</p>
              </div>
            </div>
          </div>
        </section>

        {/* Featured activities */}
        <section id="cultures" className="container-page scroll-mt-24 py-12 lg:py-16">
          <div className="mx-auto max-w-2xl text-center">
            <h2 className="text-headline text-ink">Explore Cultures, Stories, and Early Skills</h2>
            <p className="mt-3 font-medium text-ink-soft">
              Tap a world to start. Every activity is short, screen-smart and designed for tiny hands.
            </p>
          </div>
          <div className="scroll-x mt-6 justify-start pb-1 sm:justify-center" role="group" aria-label="Filter activities">
            {['Activities', 'Stories', 'Songs', 'Crafts', 'Math & Logic'].map((c, i) => (
              <span key={c} className={`chip ${i === 0 ? 'is-active' : ''}`}>
                {i === 0 && <Icon name="star" size={14} />}
                {c}
              </span>
            ))}
          </div>
          <div className="mt-8 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
            {FEATURED.map((a) => (
              <article key={a.title} className="card-cloud card-lift overflow-hidden">
                <div className="relative aspect-[4/3]">
                  <Image
                    src={a.img}
                    alt={`${a.title} illustration`}
                    fill
                    sizes="(min-width: 1024px) 380px, (min-width: 640px) 50vw, 100vw"
                    className="object-cover"
                  />
                  <span className="badge badge-sun absolute left-3 top-3">{a.tag}</span>
                </div>
                <div className="p-5">
                  <p className="text-xs font-bold text-brand">{a.place}</p>
                  <h3 className="mt-1 text-lg font-extrabold text-ink">{a.title}</h3>
                  <p className="mt-1.5 text-sm font-medium leading-relaxed text-ink-soft">{a.desc}</p>
                  <div className="mt-4 flex items-center justify-between">
                    <span className="text-xs font-bold text-ink-soft">{a.meta}</span>
                    <Link href="/register" className="btn btn-primary btn-sm btn-icon !w-10 !min-h-10 !p-0" aria-label={`Play ${a.title}`}>
                      <Icon name="play" size={16} />
                    </Link>
                  </div>
                </div>
              </article>
            ))}
          </div>
        </section>

        {/* Pillars */}
        <section id="pathways" className="container-page scroll-mt-24 py-12 lg:py-16">
          <div className="rounded-[2rem] border-[1.5px] border-line bg-white/70 p-5 shadow-[var(--shadow-cloud)] sm:p-8 lg:p-12">
            <div className="mx-auto max-w-2xl text-center">
              <span className="badge badge-sky">Curriculum</span>
              <h2 className="text-headline mt-3 text-ink">500+ Joyful Activities Across 4 Pillars</h2>
            </div>
            <div className="mt-8 grid gap-4 sm:grid-cols-2">
              {PILLARS.map((p) => (
                <div key={p.title} className="card-cloud card-lift flex gap-4 p-5">
                  <span className={`flex h-14 w-14 shrink-0 items-center justify-center rounded-2xl ${p.tone}`}>
                    <Icon name={p.icon} size={26} />
                  </span>
                  <div>
                    <h3 className="font-extrabold text-ink">{p.title}</h3>
                    <p className="mt-1 text-sm font-medium leading-relaxed text-ink-soft">{p.desc}</p>
                    <p className="mt-2 text-xs font-extrabold uppercase tracking-wider text-brand">{p.count}</p>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* Stories + Speaking */}
        <section id="stories" className="container-page scroll-mt-24 py-12 lg:py-16">
          <div className="grid items-center gap-8 overflow-hidden rounded-[2rem] bg-gradient-to-br from-brand to-sky-deep p-6 text-white shadow-[var(--shadow-glow)] sm:p-10 lg:grid-cols-2">
            <div>
              <span className="badge bg-white/20 text-white">Story of the day</span>
              <h2 className="text-headline mt-3">Tales of the Floating Lanterns</h2>
              <p className="mt-3 max-w-md font-medium text-white/90">
                Follow Linh as she crafts a glowing lotus lantern and makes a wish across the tranquil
                river of Hoi An. Tap any word to hear it — then say it back to your AI buddy.
              </p>
              <div className="mt-6 flex flex-wrap gap-3">
                <Link href="/courses" className="btn btn-sun btn-lg">
                  <Icon name="play" size={18} /> Listen &amp; Play
                </Link>
                <Link href="/conversations" className="btn btn-lg bg-white/15 text-white hover:bg-white/25">
                  <Icon name="mic" size={18} /> Talk with a buddy
                </Link>
              </div>
            </div>
            <div className="relative aspect-video w-full min-h-[220px] overflow-hidden rounded-3xl border-4 border-white/40 shadow-lg">
              <Image
                src="/assets/educulture/story-lanterns.jpg"
                alt="A panda and a bunny in a boat among floating lanterns in Hoi An"
                fill
                sizes="(min-width: 1024px) 520px, 100vw"
                className="object-cover"
              />
            </div>
          </div>
        </section>

        {/* Parents */}
        <section id="parents" className="container-page scroll-mt-24 py-12 lg:py-16">
          <div className="grid items-center gap-8 lg:grid-cols-2 lg:gap-12">
            <div>
              <span className="badge badge-mint">Parent safe zone</span>
              <h2 className="text-headline mt-3 text-ink">
                You are in control. <span className="text-brand">Healthy screen time guaranteed.</span>
              </h2>
              <p className="mt-3 font-medium text-ink-soft">
                Designed with early childhood educators: no ads, no chat with strangers, no dark patterns.
              </p>
              <ul className="mt-6 space-y-3">
                {CONTROLS.map((c) => (
                  <li key={c.title} className="card-cloud flex items-start gap-4 p-4">
                    <span className="flex h-11 w-11 shrink-0 items-center justify-center rounded-full bg-sky-soft text-brand">
                      <Icon name={c.icon} size={22} />
                    </span>
                    <div>
                      <p className="font-extrabold text-ink">{c.title}</p>
                      <p className="text-sm font-medium text-ink-soft">{c.desc}</p>
                    </div>
                  </li>
                ))}
              </ul>
            </div>

            <div className="card-cloud p-6 shadow-[var(--shadow-float)] sm:p-8">
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-xs font-extrabold uppercase tracking-wider text-ink-soft">Leo&apos;s Learning Passport</p>
                  <p className="text-lg font-extrabold text-ink">This week</p>
                </div>
                <span className="badge badge-sun !text-xs"><Icon name="flame" size={14} /> 5 day streak</span>
              </div>
              <div className="mt-6 space-y-5">
                {[
                  ['Cultural Discovery', 82],
                  ['Early Speaking', 64],
                  ['Creative Play', 91],
                ].map(([label, pct]) => (
                  <div key={label as string}>
                    <div className="mb-1.5 flex justify-between text-sm font-bold text-ink">
                      <span>{label}</span>
                      <span className="text-brand">{pct}%</span>
                    </div>
                    <div className="progress-track" role="progressbar" aria-valuenow={pct as number} aria-valuemin={0} aria-valuemax={100} aria-label={label as string}>
                      <div className="progress-fill" style={{ width: `${pct}%` }} />
                    </div>
                  </div>
                ))}
              </div>
              <p className="mt-6 rounded-2xl bg-sun-soft/60 p-3 text-sm font-semibold text-[#6a4800]">
                Suggested next: <strong>Mexican Maracas Rhythm</strong> — matches Leo&apos;s love for music.
              </p>
            </div>
          </div>
        </section>

        {/* Social proof */}
        <section className="container-page py-12 lg:py-16">
          <div className="mx-auto max-w-2xl text-center">
            <span className="badge badge-coral">Loved by parents</span>
            <h2 className="text-headline mt-3 text-ink">Trusted by Families in 160+ Countries</h2>
          </div>
          <div className="mt-8 grid gap-5 md:grid-cols-3">
            {QUOTES.map((q) => (
              <figure key={q.name} className="card-cloud flex flex-col p-6">
                <div className="flex gap-0.5 text-sun" aria-label="5 out of 5 stars">
                  {Array.from({ length: 5 }).map((_, i) => (
                    <Icon key={i} name="star" size={18} />
                  ))}
                </div>
                <blockquote className="mt-3 flex-1 font-medium leading-relaxed text-ink">“{q.text}”</blockquote>
                <figcaption className="mt-5 flex items-center gap-3">
                  <span className="flex h-10 w-10 items-center justify-center rounded-full bg-brand text-sm font-extrabold text-white">
                    {q.name.charAt(0)}
                  </span>
                  <span>
                    <span className="block text-sm font-extrabold text-ink">{q.name}</span>
                    <span className="block text-xs font-semibold text-ink-soft">{q.place}</span>
                  </span>
                </figcaption>
              </figure>
            ))}
          </div>
        </section>

        {/* CTA */}
        <section className="container-page pb-4 pt-8 lg:pt-12">
          <div className="rounded-[2rem] bg-gradient-to-br from-brand via-sky-deep to-sun p-8 text-center text-white shadow-[var(--shadow-glow)] sm:p-14">
            <h2 className="text-headline mx-auto max-w-2xl">Ready for your child&apos;s global adventure?</h2>
            <p className="mx-auto mt-3 max-w-xl font-medium text-white/90">
              Join happy families exploring the world together. Cancel anytime — no ads, ever.
            </p>
            <div className="mt-7 flex flex-col items-center justify-center gap-3 sm:flex-row">
              <Link href="/register" className="btn btn-sun btn-lg">Start free trial</Link>
              <Link href="/pricing" className="btn btn-lg bg-white/20 text-white hover:bg-white/30">See plans</Link>
            </div>
          </div>
        </section>
      </main>

      <SiteFooter />
    </div>
  );
}
