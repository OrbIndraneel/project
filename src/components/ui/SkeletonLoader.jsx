import { memo } from "react";

/* ─────────────────────────────────────────────
   Shimmer base — the animated gradient bar
───────────────────────────────────────────── */
const shimmer = `
  relative overflow-hidden bg-slate-100/80 rounded-xl
  before:absolute before:inset-0
  before:-translate-x-full
  before:animate-[shimmer_1.6s_infinite]
  before:bg-gradient-to-r
  before:from-transparent before:via-white/60 before:to-transparent
`;

/* ─────────────────────────────────────────────
   Stat Card Skeleton
───────────────────────────────────────────── */
export const StatCardSkeleton = memo(function StatCardSkeleton() {
  return (
    <div className="bg-white border border-slate-100 rounded-2xl p-6 flex items-center gap-5">
      <div className={`h-12 w-12 rounded-xl flex-shrink-0 ${shimmer}`} />
      <div className="flex-1 space-y-2">
        <div className={`h-7 w-16 ${shimmer}`} />
        <div className={`h-3 w-24 ${shimmer}`} />
      </div>
    </div>
  );
});

/* ─────────────────────────────────────────────
   Task Card Skeleton
───────────────────────────────────────────── */
export const TaskCardSkeleton = memo(function TaskCardSkeleton() {
  return (
    <div className="bg-white border border-slate-100 rounded-3xl p-8 space-y-5">
      {/* Header row */}
      <div className="flex items-start justify-between">
        <div className="flex gap-2">
          <div className={`h-6 w-20 rounded-full ${shimmer}`} />
          <div className={`h-6 w-16 rounded-full ${shimmer}`} />
        </div>
        <div className={`h-8 w-8 rounded-full ${shimmer}`} />
      </div>
      {/* Title */}
      <div className={`h-6 w-3/4 ${shimmer}`} />
      {/* Description lines */}
      <div className="space-y-2">
        <div className={`h-4 w-full ${shimmer}`} />
        <div className={`h-4 w-5/6 ${shimmer}`} />
      </div>
      {/* Skills */}
      <div className="flex gap-2 flex-wrap">
        {[1, 2, 3].map((i) => (
          <div key={i} className={`h-7 w-20 rounded-lg ${shimmer}`} />
        ))}
      </div>
      {/* Action */}
      <div className={`h-12 w-full rounded-xl ${shimmer}`} />
    </div>
  );
});

/* ─────────────────────────────────────────────
   Task List Row Skeleton
───────────────────────────────────────────── */
export const TaskListSkeleton = memo(function TaskListSkeleton({ rows = 4 }) {
  return (
    <div className="bg-white border border-slate-100 rounded-2xl overflow-hidden divide-y divide-slate-50">
      {Array.from({ length: rows }).map((_, i) => (
        <div key={i} className="flex items-center gap-4 px-6 py-4">
          <div className={`h-10 w-10 rounded-full flex-shrink-0 ${shimmer}`} />
          <div className="flex-1 space-y-2">
            <div className={`h-4 w-1/2 ${shimmer}`} />
            <div className={`h-3 w-1/3 ${shimmer}`} />
          </div>
          <div className={`h-7 w-16 rounded-full ${shimmer}`} />
        </div>
      ))}
    </div>
  );
});

/* ─────────────────────────────────────────────
   Dashboard Section Skeleton — Hero stats + grid
───────────────────────────────────────────── */
export const DashboardSkeleton = memo(function DashboardSkeleton() {
  return (
    <div className="space-y-8 py-8">
      {/* Welcome heading */}
      <div className="space-y-3">
        <div className={`h-4 w-24 ${shimmer}`} />
        <div className={`h-10 w-72 ${shimmer}`} />
        <div className={`h-4 w-96 ${shimmer}`} />
      </div>
      {/* Stats grid */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
        {[1, 2, 3, 4].map((i) => (
          <StatCardSkeleton key={i} />
        ))}
      </div>
      {/* Cards grid */}
      <div className="space-y-3">
        <div className={`h-6 w-40 ${shimmer}`} />
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
          {[1, 2].map((i) => (
            <TaskCardSkeleton key={i} />
          ))}
        </div>
      </div>
    </div>
  );
});
