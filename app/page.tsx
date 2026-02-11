'use client';

import { useState, useEffect, useCallback, useMemo } from 'react';
import AgentCard from '@/components/AgentCard';
import SearchBar from '@/components/SearchBar';
import { AIAgent, AgentCategory, AgentCapability, CATEGORY_META, TASK_CAPABILITY_META } from '@/types/agent';
import { agents as allAgents, getStats, getFeaturedAgents } from '@/data/agents';
import { formatNumber } from '@/lib/utils';
import Link from 'next/link';
import {
  Zap,
  Users,
  Star,
  TrendingUp,
  ArrowRight,
  Sparkles,
  Search,
  Shield,
  Play,
  ChevronDown,
  ChevronLeft,
  ChevronRight,
} from 'lucide-react';

const AGENTS_PER_PAGE = 12;
const SORT_OPTIONS = [
  { value: 'rating', label: 'Top Rated' },
  { value: 'popular', label: 'Most Used' },
  { value: 'newest', label: 'Newest' },
  { value: 'name', label: 'A-Z' },
];

export default function Home() {
  const [filteredAgents, setFilteredAgents] = useState<AIAgent[]>(allAgents);
  const [searchQuery, setSearchQuery] = useState('');
  const [selectedCategory, setSelectedCategory] = useState<AgentCategory | 'all'>('all');
  const [showFreeOnly, setShowFreeOnly] = useState(false);
  const [selectedTask, setSelectedTask] = useState<AgentCapability | null>(null);
  const [sortBy, setSortBy] = useState('rating');
  const [currentPage, setCurrentPage] = useState(1);

  const stats = getStats();
  const featuredAgents = getFeaturedAgents();

  useEffect(() => {
    let filtered = [...allAgents];

    if (searchQuery) {
      const q = searchQuery.toLowerCase();
      filtered = filtered.filter(
        (agent) =>
          agent.name.toLowerCase().includes(q) ||
          agent.description.toLowerCase().includes(q) ||
          agent.shortDescription.toLowerCase().includes(q) ||
          agent.tags.some((tag) => tag.toLowerCase().includes(q))
      );
    }

    if (selectedCategory !== 'all') {
      filtered = filtered.filter((agent) => agent.category === selectedCategory);
    }

    if (showFreeOnly) {
      filtered = filtered.filter((agent) => agent.isFree);
    }

    if (selectedTask) {
      filtered = filtered.filter((agent) => agent.capabilities?.includes(selectedTask));
    }

    // Sort
    filtered.sort((a, b) => {
      switch (sortBy) {
        case 'name': return a.name.localeCompare(b.name);
        case 'newest': return new Date(b.createdAt).getTime() - new Date(a.createdAt).getTime();
        case 'popular': return (b.usageCount ?? 0) - (a.usageCount ?? 0);
        case 'rating':
        default: return b.rating - a.rating;
      }
    });

    setFilteredAgents(filtered);
    setCurrentPage(1);
  }, [searchQuery, selectedCategory, showFreeOnly, selectedTask, sortBy]);

  const handleSearch = useCallback((query: string) => setSearchQuery(query), []);
  const handleCategoryChange = useCallback((category: AgentCategory | 'all') => setSelectedCategory(category), []);
  const handleFreeToggle = useCallback((free: boolean) => setShowFreeOnly(free), []);

  // Pagination
  const totalPages = Math.ceil(filteredAgents.length / AGENTS_PER_PAGE);
  const paginatedAgents = useMemo(
    () => filteredAgents.slice((currentPage - 1) * AGENTS_PER_PAGE, currentPage * AGENTS_PER_PAGE),
    [filteredAgents, currentPage]
  );

  const isFiltering = searchQuery || selectedCategory !== 'all' || showFreeOnly || selectedTask !== null;

  return (
    <div className="min-h-screen">
      {/* ===== HERO — light bg so "marketplace" and "How it works" are black and visible ===== */}
      <section className="bg-slate-50 border-b border-slate-200/80 relative overflow-hidden">
        <div className="absolute top-20 left-10 w-72 h-72 bg-teal-200/30 rounded-full blur-3xl" />
        <div className="absolute bottom-10 right-10 w-96 h-96 bg-violet-200/20 rounded-full blur-3xl" />

        <div className="container mx-auto px-4 sm:px-6 py-20 md:py-32 relative">
          <div className="max-w-4xl mx-auto text-center">
            <div className="inline-flex items-center gap-2 px-4 py-1.5 bg-teal-100 border border-teal-200 rounded-full mb-6 animate-fadeIn">
              <Sparkles className="w-4 h-4 text-teal-600" />
              <span className="text-sm text-slate-800 font-medium">
                {stats.totalAgents} AI agents from the real ecosystem
              </span>
            </div>

            <h1 className="text-4xl sm:text-5xl md:text-6xl lg:text-7xl font-bold mb-6 leading-tight animate-fadeInUp text-slate-900">
              <span>Discover AI Agents.</span>
              <br />
              <span className="gradient-text-dark">Use Them Instantly.</span>
            </h1>

            <p className="text-lg md:text-xl text-slate-700 mb-10 max-w-2xl mx-auto leading-relaxed animate-fadeInUp font-medium" style={{ animationDelay: '0.1s' }}>
              The marketplace for onchain AI agents — from AIXBT to Bittensor to ElizaOS.
              Browse {stats.totalAgents}+ agents, try demos, and start automating.
            </p>

            <div className="flex flex-col sm:flex-row gap-4 justify-center animate-fadeInUp" style={{ animationDelay: '0.2s' }}>
              <a
                href="#search-section"
                className="inline-flex items-center justify-center gap-2 px-8 py-3.5 bg-gradient-to-r from-teal-500 to-emerald-600 hover:from-teal-600 hover:to-emerald-700 text-white font-semibold rounded-xl shadow-lg shadow-teal-500/25 hover:shadow-teal-500/40 transition-all text-base"
              >
                <Search className="w-5 h-5" />
                Browse {stats.totalAgents} Agents
              </a>
              <Link
                href="#how-it-works"
                className="inline-flex items-center justify-center gap-2 px-8 py-3.5 bg-slate-900 hover:bg-slate-800 text-white font-semibold rounded-xl border border-slate-700 transition-all text-base"
              >
                <Play className="w-4 h-4" />
                How It Works
              </Link>
            </div>
          </div>
        </div>
      </section>

      {/* ===== STATS BAR ===== */}
      <section className="bg-white border-b border-slate-200/60 relative -mt-1 z-10">
        <div className="container mx-auto px-4 sm:px-6 py-6">
          <div className="grid grid-cols-2 md:grid-cols-4 gap-6 md:gap-8">
            {[
              { icon: Zap, value: stats.totalAgents, label: 'Real AI Agents', color: 'text-teal-600 bg-teal-50' },
              { icon: Users, value: formatNumber(stats.activeUsers), label: 'Active Users', color: 'text-emerald-600 bg-emerald-50' },
              { icon: Star, value: stats.averageRating.toFixed(1), label: 'Avg Rating', color: 'text-amber-600 bg-amber-50' },
              { icon: TrendingUp, value: formatNumber(stats.totalUsage), label: 'Total Uses', color: 'text-violet-600 bg-violet-50' },
            ].map((stat, i) => (
              <div key={i} className="flex items-center gap-3 justify-center">
                <div className={`w-10 h-10 rounded-xl flex items-center justify-center ${stat.color}`}>
                  <stat.icon className="w-5 h-5" />
                </div>
                <div>
                  <p className="text-xl font-bold text-slate-900">{stat.value}</p>
                  <p className="text-xs text-slate-600 font-medium">{stat.label}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ===== MAIN CONTENT ===== */}
      <div className="container mx-auto px-4 sm:px-6 py-12 md:py-16">
        {/* What do you need? — task-first discovery */}
        <section className="mb-12">
          <h2 className="text-xl md:text-2xl font-bold text-slate-900 mb-2 text-center">
            What do you need?
          </h2>
          <p className="text-slate-600 text-center mb-6 max-w-xl mx-auto">
            Pick a task — we&apos;ll show agents that can do it. Then run the agent and get it done here.
          </p>
          <div className="flex flex-wrap justify-center gap-2">
            {(Object.entries(TASK_CAPABILITY_META) as [AgentCapability, { label: string; emoji: string }][]).map(([cap, meta]) => (
              <button
                key={cap}
                onClick={() => {
                  setSelectedTask(selectedTask === cap ? null : cap);
                  document.getElementById('search-section')?.scrollIntoView({ behavior: 'smooth' });
                }}
                className={`px-4 py-2.5 rounded-xl text-sm font-medium transition-all border-2 ${
                  selectedTask === cap
                    ? 'border-teal-500 bg-teal-50 text-teal-700'
                    : 'border-slate-200 bg-white text-slate-700 hover:border-slate-300 hover:bg-slate-50'
                }`}
              >
                <span className="mr-1.5">{meta.emoji}</span>
                {meta.label}
              </button>
            ))}
          </div>
          {selectedTask && (
            <p className="text-center mt-3 text-sm text-slate-600">
              Showing agents that can: <strong>{TASK_CAPABILITY_META[selectedTask].label}</strong>
              {' — '}
              <button
                type="button"
                onClick={() => setSelectedTask(null)}
                className="text-teal-600 hover:underline"
              >
                clear
              </button>
            </p>
          )}
        </section>

        {/* Search Section */}
        <section id="search-section" className="mb-16 scroll-mt-24">
          <div className="max-w-3xl mx-auto">
            <div className="text-center mb-6">
              <h2 className="text-2xl md:text-3xl font-bold text-slate-900 mb-2">
                Find the perfect AI agent
              </h2>
              <p className="text-slate-600">
                Search {allAgents.length} agents from the onchain ecosystem
              </p>
            </div>
            <SearchBar
              onSearch={handleSearch}
              onCategoryChange={handleCategoryChange}
              onFreeToggle={handleFreeToggle}
              selectedCategory={selectedCategory}
              showFreeOnly={showFreeOnly}
            />
          </div>
        </section>

        {/* Featured Agents — only when not filtering */}
        {!isFiltering && featuredAgents.length > 0 && (
          <section className="mb-16">
            <div className="flex items-center justify-between mb-8">
              <div>
                <h2 className="text-2xl font-bold text-slate-900">Featured Agents</h2>
                <p className="text-sm text-slate-600 mt-1">Real projects handpicked for quality</p>
              </div>
              <Link
                href="/categories"
                className="hidden sm:flex items-center gap-1 text-sm font-medium text-teal-600 hover:text-teal-700 transition-colors"
              >
                View all <ArrowRight className="w-4 h-4" />
              </Link>
            </div>
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5 stagger-children">
              {featuredAgents.slice(0, 6).map((agent) => (
                <AgentCard key={agent.id} agent={agent} />
              ))}
            </div>
          </section>
        )}

        {/* All Agents with Sort + Pagination */}
        <section className="mb-16">
          <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4 mb-8">
            <div>
              <h2 className="text-2xl font-bold text-slate-900">
                {isFiltering ? 'Search Results' : 'All Agents'}
              </h2>
              <p className="text-sm text-slate-600 mt-1">
                {filteredAgents.length} agent{filteredAgents.length !== 1 ? 's' : ''}
                {selectedCategory !== 'all' && ` in ${CATEGORY_META[selectedCategory]?.label}`}
                {showFreeOnly && ' (Free only)'}
              </p>
            </div>

            {/* Sort Dropdown */}
            <div className="relative">
              <select
                value={sortBy}
                onChange={(e) => setSortBy(e.target.value)}
                className="appearance-none pl-4 pr-10 py-2.5 bg-white border border-slate-200 rounded-xl text-sm font-medium text-slate-700 focus:outline-none focus:ring-2 focus:ring-teal-500/20 focus:border-teal-400 cursor-pointer"
              >
                {SORT_OPTIONS.map((opt) => (
                  <option key={opt.value} value={opt.value}>
                    {opt.label}
                  </option>
                ))}
              </select>
              <ChevronDown className="absolute right-3 top-1/2 -translate-y-1/2 w-4 h-4 text-slate-400 pointer-events-none" />
            </div>
          </div>

          {paginatedAgents.length > 0 ? (
            <>
              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5 stagger-children">
                {paginatedAgents.map((agent) => (
                  <AgentCard key={agent.id} agent={agent} />
                ))}
              </div>

              {/* Pagination */}
              {totalPages > 1 && (
                <div className="flex items-center justify-center gap-2 mt-10">
                  <button
                    onClick={() => setCurrentPage((p) => Math.max(1, p - 1))}
                    disabled={currentPage === 1}
                    className="p-2.5 rounded-xl border border-slate-200 text-slate-500 hover:text-slate-700 hover:bg-slate-50 disabled:opacity-30 disabled:cursor-not-allowed transition-colors"
                  >
                    <ChevronLeft className="w-4 h-4" />
                  </button>

                  {Array.from({ length: totalPages }, (_, i) => i + 1).map((page) => (
                    <button
                      key={page}
                      onClick={() => setCurrentPage(page)}
                      className={`w-10 h-10 rounded-xl text-sm font-medium transition-colors ${
                        page === currentPage
                          ? 'bg-teal-500 text-white'
                          : 'border border-slate-200 text-slate-600 hover:bg-slate-50'
                      }`}
                    >
                      {page}
                    </button>
                  ))}

                  <button
                    onClick={() => setCurrentPage((p) => Math.min(totalPages, p + 1))}
                    disabled={currentPage === totalPages}
                    className="p-2.5 rounded-xl border border-slate-200 text-slate-500 hover:text-slate-700 hover:bg-slate-50 disabled:opacity-30 disabled:cursor-not-allowed transition-colors"
                  >
                    <ChevronRight className="w-4 h-4" />
                  </button>
                </div>
              )}
            </>
          ) : (
            <div className="text-center py-16 bg-white rounded-2xl border border-slate-200">
              <div className="w-16 h-16 bg-slate-100 rounded-2xl flex items-center justify-center mx-auto mb-4">
                <Search className="w-8 h-8 text-slate-300" />
              </div>
              <h3 className="text-lg font-semibold text-slate-900 mb-2">No agents found</h3>
              <p className="text-slate-600 mb-6 max-w-md mx-auto">
                Try adjusting your search or filters to find what you&apos;re looking for.
              </p>
              <button
                onClick={() => {
                  setSearchQuery('');
                  setSelectedCategory('all');
                  setShowFreeOnly(false);
                  setSelectedTask(null);
                }}
                className="px-6 py-2.5 bg-teal-500 hover:bg-teal-600 text-white rounded-xl text-sm font-semibold transition-colors"
              >
                Clear all filters
              </button>
            </div>
          )}
        </section>

        {/* Browse Categories */}
        <section className="mb-16">
          <div className="flex items-center justify-between mb-8">
            <div>
              <h2 className="text-2xl font-bold text-slate-900">Browse Categories</h2>
              <p className="text-sm text-slate-600 mt-1">Explore agents organized by what they do</p>
            </div>
            <Link
              href="/categories"
              className="hidden sm:flex items-center gap-1 text-sm font-medium text-teal-600 hover:text-teal-700 transition-colors"
            >
              All categories <ArrowRight className="w-4 h-4" />
            </Link>
          </div>
          <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-6 gap-3 stagger-children">
            {Object.entries(CATEGORY_META).map(([key, meta]) => {
              const count = allAgents.filter((a) => a.category === key).length;
              if (count === 0) return null;
              return (
                <button
                  key={key}
                  onClick={() => {
                    setSelectedCategory(key as AgentCategory);
                    document.getElementById('search-section')?.scrollIntoView({ behavior: 'smooth' });
                  }}
                  className={`flex flex-col items-center justify-center p-4 rounded-2xl border-2 transition-all hover:scale-[1.02] ${
                    selectedCategory === key
                      ? 'border-teal-400 bg-teal-50 shadow-sm'
                      : 'border-slate-200 bg-white hover:border-slate-300 hover:shadow-sm'
                  }`}
                >
                  <span className="text-2xl mb-1.5">{meta.emoji}</span>
                  <span className="font-semibold text-xs text-slate-900">{meta.label}</span>
                  <span className="text-[11px] text-slate-600 mt-0.5">{count} agents</span>
                </button>
              );
            })}
          </div>
        </section>

        {/* How it works — on main page, black text for visibility */}
        <section id="how-it-works" className="mb-16 scroll-mt-24">
          <div className="bg-white rounded-2xl border border-slate-200 p-8 md:p-12">
            <h2 className="text-2xl md:text-3xl font-bold text-slate-900 mb-2 text-center">
              How it works
            </h2>
            <p className="text-slate-700 text-center mb-10 max-w-2xl mx-auto">
              Discover agents, run a task right here or open their app, and use them in your workflow.
            </p>
            <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
              <div className="text-center">
                <div className="w-12 h-12 rounded-xl bg-teal-100 flex items-center justify-center mx-auto mb-4">
                  <Search className="w-6 h-6 text-teal-600" />
                </div>
                <h3 className="font-semibold text-slate-900 mb-2">1. Search & choose</h3>
                <p className="text-sm text-slate-700">Browse by category or search. Pick an agent that fits your need.</p>
              </div>
              <div className="text-center">
                <div className="w-12 h-12 rounded-xl bg-amber-100 flex items-center justify-center mx-auto mb-4">
                  <Play className="w-6 h-6 text-amber-600" />
                </div>
                <h3 className="font-semibold text-slate-900 mb-2">2. Run or open</h3>
                <p className="text-sm text-slate-700">Run a quick task in-browser or launch the agent&apos;s app to go deeper.</p>
              </div>
              <div className="text-center">
                <div className="w-12 h-12 rounded-xl bg-violet-100 flex items-center justify-center mx-auto mb-4">
                  <Zap className="w-6 h-6 text-violet-600" />
                </div>
                <h3 className="font-semibold text-slate-900 mb-2">3. Use & automate</h3>
                <p className="text-sm text-slate-700">Connect your wallet, bookmark favorites, and automate with onchain agents.</p>
              </div>
            </div>
            <div className="text-center mt-8">
              <Link
                href="/how-it-works"
                className="text-teal-600 hover:text-teal-700 font-semibold text-sm"
              >
                Full guide & FAQ <ArrowRight className="w-4 h-4 inline ml-0.5" />
              </Link>
            </div>
          </div>
        </section>

        {/* Trust Section */}
        <section className="mb-16">
          <div className="bg-white rounded-2xl border border-slate-200 p-8 md:p-12">
            <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
              {[
                { icon: Shield, title: 'Real Projects', description: 'Agents sourced from the real onchain ecosystem — AIXBT, Luna, Botto, ElizaOS, and more.', color: 'text-teal-600 bg-teal-50' },
                { icon: Play, title: 'Try Before You Use', description: 'Visit project websites and demos directly. No middleman — connect straight to the source.', color: 'text-amber-600 bg-amber-50' },
                { icon: Users, title: 'Community Reviews', description: 'Real ratings and reviews from users help you make the right choice for your needs.', color: 'text-violet-600 bg-violet-50' },
              ].map((feature, i) => (
                <div key={i} className="text-center">
                  <div className={`w-12 h-12 rounded-xl flex items-center justify-center mx-auto mb-4 ${feature.color}`}>
                    <feature.icon className="w-6 h-6" />
                  </div>
                  <h3 className="font-semibold text-slate-900 mb-2">{feature.title}</h3>
                  <p className="text-sm text-slate-600 leading-relaxed">{feature.description}</p>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* CTA */}
        <section className="mb-8">
          <div className="bg-gradient-to-br from-slate-900 to-slate-800 rounded-2xl p-8 md:p-14 text-center relative overflow-hidden">
            <div className="absolute top-0 right-0 w-64 h-64 bg-teal-500/10 rounded-full blur-3xl" />
            <div className="absolute bottom-0 left-0 w-48 h-48 bg-amber-500/10 rounded-full blur-3xl" />
            <div className="relative">
              <h2 className="text-3xl md:text-4xl font-bold text-white mb-4">
                The onchain agent economy is here
              </h2>
              <p className="text-white/95 mb-8 max-w-xl mx-auto leading-relaxed">
                ERC-8004 launched on Ethereum mainnet. Join {formatNumber(stats.activeUsers)} users
                discovering the future of autonomous AI agents.
              </p>
              <div className="flex flex-col sm:flex-row gap-4 justify-center">
                <a
                  href="#search-section"
                  className="inline-flex items-center justify-center gap-2 px-8 py-3.5 bg-gradient-to-r from-teal-500 to-emerald-600 hover:from-teal-600 hover:to-emerald-700 text-white font-semibold rounded-xl shadow-lg shadow-teal-500/25 transition-all"
                >
                  Browse All Agents
                  <ArrowRight className="w-4 h-4" />
                </a>
                <Link
                  href="/submit"
                  className="inline-flex items-center justify-center gap-2 px-8 py-3.5 bg-white/10 hover:bg-white/15 border border-white/15 text-white font-semibold rounded-xl transition-all"
                >
                  <Sparkles className="w-4 h-4" />
                  Submit Your Agent
                </Link>
              </div>
            </div>
          </div>
        </section>
      </div>
    </div>
  );
}
