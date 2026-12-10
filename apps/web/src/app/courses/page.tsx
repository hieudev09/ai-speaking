import type { Metadata } from 'next';
import Link from 'next/link';
import { Icon } from '@/components/Icon';
import { getCourses, type CourseSummary } from '@/lib/courses';

export const metadata: Metadata = {
  title: 'Stories & Courses — EduCulture World',
  description:
    'Browse illustrated cultural stories and learning courses for little explorers. Filter by level.',
};

// Revalidate every 5 minutes
export const revalidate = 300;

const LEVELS = ['beginner', 'intermediate', 'advanced'] as const;

const LEVEL_COLORS: Record<string, string> = {
  beginner: 'badge-mint',
  intermediate: 'badge-sun',
  advanced: 'badge-coral',
};

const LEVEL_LABEL: Record<string, string> = {
  beginner: 'Little explorer',
  intermediate: 'Junior explorer',
  advanced: 'Super explorer',
};

function LevelBadge({ level }: { level: string }) {
  const cls = LEVEL_COLORS[level] ?? 'badge-sky';
  return <span className={`badge ${cls}`}>{LEVEL_LABEL[level] ?? level}</span>;
}

function CourseCard({ course }: { course: CourseSummary }) {
  return (
    <Link href={`/courses/${course.id}`} className="card-cloud card-lift group flex flex-col overflow-hidden">
      {/* Thumbnail */}
      <div className="relative aspect-[16/10] w-full overflow-hidden bg-gradient-to-br from-sky-soft to-sun-soft/60">
        {course.thumbnailUrl ? (
          // eslint-disable-next-line @next/next/no-img-element
          <img
            src={course.thumbnailUrl}
            alt=""
            loading="lazy"
            className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-105"
          />
        ) : (
          <div className="flex h-full items-center justify-center text-brand/60">
            <Icon name="stories" size={56} strokeWidth={1.5} />
          </div>
        )}
        <div className="absolute left-3 top-3">
          <LevelBadge level={course.level} />
        </div>
      </div>

      {/* Content */}
      <div className="flex flex-1 flex-col p-5">
        {course.categories.length > 0 && (
          <div className="mb-2 flex flex-wrap gap-1.5">
            {course.categories.slice(0, 2).map(({ category }) => (
              <span key={category.id} className="rounded-full bg-sky-soft px-2.5 py-0.5 text-xs font-bold text-brand-deep">
                {category.name}
              </span>
            ))}
          </div>
        )}

        <h3 className="mb-1.5 text-lg font-extrabold leading-snug text-ink transition-colors group-hover:text-brand">
          {course.title}
        </h3>

        {course.description && (
          <p className="mb-4 line-clamp-2 flex-1 text-sm font-medium text-ink-soft">{course.description}</p>
        )}

        <div className="mt-auto flex items-center justify-between border-t border-line pt-3 text-xs font-bold text-ink-soft">
          <span className="flex items-center gap-1.5">
            <Icon name="stories" size={16} />
            {course._count.lessons} lessons
          </span>
          <span className="flex items-center gap-1.5">
            <Icon name="parents" size={16} />
            {course._count.enrollments.toLocaleString()} explorers
          </span>
        </div>
      </div>
    </Link>
  );
}

function EmptyState({ filter }: { filter: string }) {
  return (
    <div className="col-span-full flex flex-col items-center justify-center py-20 text-center">
      <span className="mb-4 flex h-20 w-20 items-center justify-center rounded-full bg-sky-soft text-brand">
        <Icon name="search" size={36} />
      </span>
      <h3 className="mb-2 text-xl font-extrabold text-ink">No stories found yet</h3>
      <p className="max-w-sm font-medium text-ink-soft">
        {filter ? `No ${filter} stories are available yet. Check back soon!` : 'No stories published yet. Check back soon!'}
      </p>
    </div>
  );
}

interface PageProps {
  searchParams: Promise<{ level?: string; page?: string }>;
}

export default async function CoursesPage({ searchParams }: PageProps) {
  const params = await searchParams;
  const level = params.level ?? '';
  const page = Number(params.page ?? 1);

  let result: Awaited<ReturnType<typeof getCourses>> | null = null;
  let error: string | null = null;

  try {
    result = await getCourses({ level: level || undefined, page, limit: 12 });
  } catch {
    error = 'Failed to load stories. Please try again later.';
  }

  return (
    <main className="container-page py-8 sm:py-12">
      {/* Header */}
      <header className="mb-8 max-w-2xl">
        <span className="badge badge-sky"><Icon name="stories" size={12} /> Learning catalog</span>
        <h1 className="text-headline mt-3 text-ink">
          Cultural <span className="text-brand">stories &amp; courses</span>
        </h1>
        <p className="mt-2 font-medium text-ink-soft">
          Illustrated adventures that take little explorers around the world — with gentle speaking
          practice at every step.
        </p>
      </header>

      {/* Level Filter */}
      <nav className="scroll-x -mx-4 mb-8 px-4 sm:mx-0 sm:px-0" aria-label="Filter by level">
        <Link href="/courses" className={`chip ${!level ? 'is-active' : ''}`} aria-current={!level ? 'page' : undefined}>
          {!level && <Icon name="star" size={14} />} All levels
        </Link>
        {LEVELS.map((lvl) => (
          <Link
            key={lvl}
            href={`/courses?level=${lvl}`}
            className={`chip ${level === lvl ? 'is-active' : ''}`}
            aria-current={level === lvl ? 'page' : undefined}
          >
            {level === lvl && <Icon name="star" size={14} />}
            {LEVEL_LABEL[lvl]}
          </Link>
        ))}
      </nav>

      {/* Error */}
      {error && (
        <div role="alert" className="mb-6 rounded-2xl border border-danger/30 bg-danger-soft px-4 py-3 text-sm font-semibold text-danger">
          {error}
        </div>
      )}

      {/* Course Grid */}
      <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4">
        {result && result.data.length === 0 && <EmptyState filter={level} />}
        {result?.data.map((course) => (
          <CourseCard key={course.id} course={course} />
        ))}

        {!result && !error &&
          Array.from({ length: 8 }).map((_, i) => (
            <div key={i} className="h-80 animate-pulse rounded-3xl border border-line bg-white/60" />
          ))}
      </div>

      {/* Pagination */}
      {result && result.meta.totalPages > 1 && (
        <nav className="mt-10 flex items-center justify-center gap-3" aria-label="Pagination">
          {page > 1 && (
            <Link href={`/courses?${level ? `level=${level}&` : ''}page=${page - 1}`} className="btn btn-soft btn-sm">
              ← Previous
            </Link>
          )}
          <span className="text-sm font-bold text-ink-soft">
            Page {page} of {result.meta.totalPages}
          </span>
          {page < result.meta.totalPages && (
            <Link href={`/courses?${level ? `level=${level}&` : ''}page=${page + 1}`} className="btn btn-soft btn-sm">
              Next →
            </Link>
          )}
        </nav>
      )}
    </main>
  );
}
