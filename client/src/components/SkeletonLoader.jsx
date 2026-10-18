import React from 'react';

export const PackageCardSkeleton = () => (
  <div className="rounded-3xl overflow-hidden bg-warm-900/90 border border-amber-500/20 shadow-xl flex flex-col justify-between">
    <div>
      {/* Media Skeleton */}
      <div className="h-64 w-full skeleton-shimmer" />

      {/* Content Skeleton */}
      <div className="p-6 space-y-3">
        <div className="w-28 h-4 skeleton-shimmer" />
        <div className="w-4/5 h-6 skeleton-shimmer" />
        <div className="w-full h-3 skeleton-shimmer" />
        <div className="w-3/4 h-3 skeleton-shimmer" />

        <div className="pt-3 border-t border-amber-500/10 space-y-2">
          <div className="w-36 h-4 skeleton-shimmer" />
          <div className="w-48 h-4 skeleton-shimmer" />
        </div>
      </div>
    </div>

    {/* Footer Skeleton */}
    <div className="px-6 pb-6 pt-3 border-t border-amber-500/10 flex items-center justify-between">
      <div className="space-y-1.5">
        <div className="w-16 h-3 skeleton-shimmer" />
        <div className="w-24 h-6 skeleton-shimmer" />
      </div>
      <div className="w-28 h-10 rounded-xl skeleton-shimmer" />
    </div>
  </div>
);

export const DestinationCardSkeleton = () => (
  <div className="rounded-3xl overflow-hidden bg-warm-900/90 border border-amber-500/20 shadow-xl">
    <div className="h-64 w-full skeleton-shimmer" />
    <div className="p-6 space-y-3">
      <div className="w-20 h-3 skeleton-shimmer" />
      <div className="w-3/4 h-6 skeleton-shimmer" />
      <div className="w-full h-3 skeleton-shimmer" />
      <div className="w-2/3 h-3 skeleton-shimmer" />
    </div>
  </div>
);

export const DetailSkeleton = () => (
  <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-28 pb-20 space-y-8 bg-warm-950">
    <div className="w-48 h-4 skeleton-shimmer" />
    <div className="h-96 sm:h-[450px] w-full rounded-3xl skeleton-shimmer" />
    <div className="grid grid-cols-2 sm:grid-cols-4 gap-4">
      {[1, 2, 3, 4].map((i) => (
        <div key={i} className="h-24 rounded-2xl skeleton-shimmer" />
      ))}
    </div>
    <div className="h-40 rounded-3xl skeleton-shimmer" />
  </div>
);
