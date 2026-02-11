'use client';

import React, { useState } from 'react';
import { AgentCategory, CATEGORY_META } from '@/types/agent';
import { agents } from '@/data/agents';
import AgentCard from '@/components/AgentCard';
import { ArrowLeft } from 'lucide-react';
import Link from 'next/link';

export default function CategoriesPage() {
  const [activeCategory, setActiveCategory] = useState<AgentCategory | null>(null);

  const categoryEntries = Object.entries(CATEGORY_META) as [AgentCategory, typeof CATEGORY_META[AgentCategory]][];

  const categoryStats = categoryEntries.map(([key, meta]) => {
    const catAgents = agents.filter((a) => a.category === key);
    const avgRating = catAgents.length > 0
      ? +(catAgents.reduce((s, a) => s + a.rating, 0) / catAgents.length).toFixed(1)
      : 0;
    return {
      key,
      ...meta,
      count: catAgents.length,
      avgRating,
      agents: catAgents,
      freeCount: catAgents.filter((a) => a.isFree).length,
    };
  });

  const filteredAgents = activeCategory
    ? agents.filter((a) => a.category === activeCategory)
    : null;

  return (
    <div className="min-h-screen bg-background">
      {/* Hero */}
      <section className="bg-white border-b border-slate-200/60">
        <div className="container mx-auto px-4 sm:px-6 py-12 md:py-16">
          <div className="max-w-3xl">
            {activeCategory ? (
              <>
                <button
                  onClick={() => setActiveCategory(null)}
                  className="flex items-center gap-1.5 text-sm text-teal-600 hover:text-teal-700 font-medium mb-4 transition-colors"
                >
                  <ArrowLeft className="w-4 h-4" />
                  All Categories
                </button>
                <div className="flex items-center gap-4 mb-3">
                  <span className="text-4xl">{CATEGORY_META[activeCategory].emoji}</span>
                  <div>
                    <h1 className="text-3xl md:text-4xl font-bold text-slate-900">
                      {CATEGORY_META[activeCategory].label}
                    </h1>
                    <p className="text-slate-500 mt-1">
                      {filteredAgents?.length} agent{filteredAgents?.length !== 1 ? 's' : ''} available
                    </p>
                  </div>
                </div>
              </>
            ) : (
              <>
                <h1 className="text-3xl md:text-4xl font-bold text-slate-900 mb-3">
                  Browse Categories
                </h1>
                <p className="text-lg text-slate-500 leading-relaxed">
                  Explore AI agents organized by what they do. Find the right tool for any task.
                </p>
              </>
            )}
          </div>
        </div>
      </section>

      <div className="container mx-auto px-4 sm:px-6 py-10 md:py-14">
        {activeCategory && filteredAgents ? (
          /* Agents Grid for Selected Category */
          <div>
            {filteredAgents.length > 0 ? (
              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5 stagger-children">
                {filteredAgents.map((agent) => (
                  <AgentCard key={agent.id} agent={agent} />
                ))}
              </div>
            ) : (
              <div className="text-center py-16 bg-white rounded-2xl border border-slate-200">
                <p className="text-slate-500 text-lg">No agents in this category yet.</p>
                <Link
                  href="/submit"
                  className="mt-4 inline-flex items-center gap-2 px-6 py-2.5 bg-teal-500 hover:bg-teal-600 text-white rounded-xl text-sm font-semibold transition-colors"
                >
                  Submit the first one
                </Link>
              </div>
            )}
          </div>
        ) : (
          /* Category Grid */
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4 stagger-children">
            {categoryStats.map((cat) => (
              <button
                key={cat.key}
                onClick={() => setActiveCategory(cat.key)}
                className="group bg-white rounded-2xl border border-slate-200 p-6 text-left card-hover"
              >
                <div className="flex items-start justify-between mb-4">
                  <span className="text-4xl">{cat.emoji}</span>
                  <span className="text-xs font-medium text-teal-600 bg-teal-50 px-2.5 py-1 rounded-full">
                    {cat.count} agent{cat.count !== 1 ? 's' : ''}
                  </span>
                </div>
                <h3 className="text-lg font-semibold text-slate-900 group-hover:text-teal-700 transition-colors mb-1">
                  {cat.label}
                </h3>
                <div className="flex items-center gap-4 text-sm text-slate-500">
                  <span>Avg {cat.avgRating} rating</span>
                  <span>{cat.freeCount} free</span>
                </div>

                {/* Mini agent preview */}
                {cat.agents.length > 0 && (
                  <div className="mt-4 pt-4 border-t border-slate-100">
                    <div className="flex -space-x-1.5">
                      {cat.agents.slice(0, 4).map((a) => (
                        <div
                          key={a.id}
                          className="w-7 h-7 rounded-lg bg-slate-50 border-2 border-white flex items-center justify-center text-sm"
                          title={a.name}
                        >
                          {a.iconEmoji || a.name.charAt(0)}
                        </div>
                      ))}
                      {cat.agents.length > 4 && (
                        <div className="w-7 h-7 rounded-lg bg-slate-100 border-2 border-white flex items-center justify-center text-[10px] text-slate-500 font-medium">
                          +{cat.agents.length - 4}
                        </div>
                      )}
                    </div>
                  </div>
                )}
              </button>
            ))}
          </div>
        )}
      </div>
    </div>
  );
}
