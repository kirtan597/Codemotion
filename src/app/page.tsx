'use client';

import React, { useState, useMemo, Suspense } from 'react';
import { useSearchParams, useRouter } from 'next/navigation';
import Link from 'next/link';
import { Hero } from '@/components/shared/Hero';
import { Sidebar } from '@/components/layout/Sidebar';
import { CommandPalette } from '@/components/layout/CommandPalette';
import { ALGORITHMS } from '@/lib/algorithms/registry';
import { Clock, HardDrive, ArrowRight } from 'lucide-react';

function HomeContent() {
  const [paletteOpen, setPaletteOpen] = useState(false);
  const searchParams = useSearchParams();
  const router = useRouter();
  const categoryFilter = searchParams.get('category');

  // Group algorithms by category
  const algorithmsByCategory = useMemo(() => {
    const grouped: Record<string, typeof ALGORITHMS[number][]> = {};
    
    ALGORITHMS.forEach((algo) => {
      if (!grouped[algo.category]) {
        grouped[algo.category] = [];
      }
      grouped[algo.category].push(algo);
    });

    return grouped;
  }, []);

  // Filter categories if a specific one is selected
  const displayCategories = useMemo(() => {
    if (categoryFilter && algorithmsByCategory[categoryFilter]) {
      return { [categoryFilter]: algorithmsByCategory[categoryFilter] };
    }
    return algorithmsByCategory;
  }, [algorithmsByCategory, categoryFilter]);

  // Get difficulty badge styles
  const getDifficultyStyles = (difficulty: string) => {
    switch (difficulty) {
      case 'Easy':
        return 'bg-green-100 text-green-700 border-green-200';
      case 'Medium':
        return 'bg-yellow-100 text-yellow-700 border-yellow-200';
      case 'Hard':
        return 'bg-red-100 text-red-700 border-red-200';
      default:
        return 'bg-gray-100 text-gray-700 border-gray-200';
    }
  };

  return (
    <div className="flex h-screen w-full overflow-hidden bg-zinc-50 dark:bg-black">
      <CommandPalette open={paletteOpen} onOpenChange={setPaletteOpen} />
      <Sidebar onOpenSearch={() => setPaletteOpen(true)} />

      <div className="flex-1 overflow-y-auto">
        <Hero />

        {/* Algorithm Grid */}
        <div id="algorithms" className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
          {categoryFilter && (
            <div className="mb-8">
              <button
                onClick={() => router.push('/')}
                className="text-sm text-indigo-600 hover:text-indigo-700 font-medium flex items-center gap-2"
              >
                ← Back to all algorithms
              </button>
            </div>
          )}

          <div className="space-y-16">
            {Object.entries(displayCategories).map(([category, algorithms]) => (
              <section key={category} className="space-y-6">
                {/* Category Header */}
                <div className="flex items-center justify-between">
                  <h2 className="text-3xl font-bold text-zinc-900 dark:text-zinc-100">
                    {algorithms[0]?.categoryName || category}
                  </h2>
                  <span className="text-sm text-zinc-500 dark:text-zinc-400">
                    {algorithms.length} algorithm{algorithms.length !== 1 ? 's' : ''}
                  </span>
                </div>

                {/* Algorithm Cards Grid */}
                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                  {algorithms.map((algo) => (
                    <Link
                      key={algo.id}
                      href={`/visualize/${algo.category}/${algo.id}`}
                      className="group relative bg-white dark:bg-zinc-900 rounded-xl border border-zinc-200 dark:border-zinc-800 hover:border-indigo-300 dark:hover:border-indigo-700 transition-all duration-200 hover:shadow-lg overflow-hidden"
                    >
                      {/* Card Content */}
                      <div className="p-6 space-y-4">
                        {/* Header */}
                        <div className="flex items-start justify-between gap-3">
                          <h3 className="text-lg font-semibold text-zinc-900 dark:text-zinc-100 group-hover:text-indigo-600 dark:group-hover:text-indigo-400 transition-colors">
                            {algo.name}
                          </h3>
                          <ArrowRight className="w-5 h-5 text-zinc-400 group-hover:text-indigo-600 group-hover:translate-x-1 transition-all flex-shrink-0" />
                        </div>

                        {/* Description */}
                        <p className="text-sm text-zinc-600 dark:text-zinc-400 line-clamp-2">
                          {algo.description}
                        </p>

                        {/* Badges */}
                        <div className="flex items-center gap-2 flex-wrap">
                          <span
                            className={`text-xs font-medium px-2.5 py-1 rounded-full border ${getDifficultyStyles(algo.difficulty)}`}
                          >
                            {algo.difficulty}
                          </span>
                        </div>

                        {/* Complexity */}
                        <div className="flex items-center gap-4 text-xs text-zinc-500 dark:text-zinc-400">
                          <div className="flex items-center gap-1.5">
                            <Clock className="w-3.5 h-3.5" />
                            <span className="font-mono">{algo.timeComplexity.average}</span>
                          </div>
                          <div className="flex items-center gap-1.5">
                            <HardDrive className="w-3.5 h-3.5" />
                            <span className="font-mono">{algo.spaceComplexity}</span>
                          </div>
                        </div>
                      </div>

                      {/* Hover Effect */}
                      <div className="absolute inset-0 border-2 border-transparent group-hover:border-indigo-500/20 rounded-xl pointer-events-none" />
                    </Link>
                  ))}
                </div>
              </section>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}

export default function Home() {
  return (
    <Suspense fallback={
      <div className="flex h-screen w-full items-center justify-center bg-zinc-50 dark:bg-black">
        <div className="text-zinc-600 dark:text-zinc-400">Loading...</div>
      </div>
    }>
      <HomeContent />
    </Suspense>
  );
}
