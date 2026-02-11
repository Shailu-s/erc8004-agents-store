'use client';

import React from 'react';
import { Star, Shield, ArrowRight, ExternalLink, Heart, Rocket } from 'lucide-react';
import { AIAgent, STATUS_META } from '@/types/agent';
import { getCategoryColor, getDifficultyConfig, formatPrice, formatNumber } from '@/lib/utils';
import Link from 'next/link';
import { useWallet } from '@/context/WalletContext';
import { useBookmarks } from '@/context/BookmarkContext';
import { useToast } from '@/context/ToastContext';

interface AgentCardProps {
  agent: AIAgent;
}

const AgentCard: React.FC<AgentCardProps> = ({ agent }) => {
  const difficulty = getDifficultyConfig(agent.difficulty);
  const categoryColor = getCategoryColor(agent.category);
  const statusMeta = STATUS_META[agent.status];
  const hasRealWebsite = agent.website && agent.website !== '#';
  const hasRealDemo = agent.demoUrl && agent.demoUrl !== '#';
  const { isConnected } = useWallet();
  const { isBookmarked, toggleBookmark, isTried, markTried } = useBookmarks();
  const { showToast } = useToast();

  const bookmarked = isBookmarked(agent.id);
  const tried = isTried(agent.id);

  const handleBookmark = (e: React.MouseEvent) => {
    e.preventDefault();
    e.stopPropagation();
    if (!isConnected) {
      showToast('Connect your wallet to bookmark agents', 'info');
      return;
    }
    toggleBookmark(agent.id);
    if (!bookmarked) {
      showToast(`${agent.name} added to My Agents`, 'success');
    }
  };

  const handleLaunch = (e: React.MouseEvent) => {
    e.preventDefault();
    e.stopPropagation();
    const url = hasRealDemo ? agent.demoUrl! : hasRealWebsite ? agent.website! : null;
    if (url) {
      window.open(url, '_blank', 'noopener,noreferrer');
      if (isConnected) {
        markTried(agent.id);
      }
    } else {
      showToast('Demo coming soon — check back later!', 'info');
    }
  };

  return (
    <div className="bg-white rounded-2xl border border-slate-200/80 p-6 card-hover h-full flex flex-col group relative">
      {/* Status Badge */}
      {agent.status !== 'live' && (
        <div className={`absolute top-3 right-3 px-2 py-0.5 rounded-md text-[10px] font-semibold border ${statusMeta.color}`}>
          {statusMeta.label}
        </div>
      )}

      {/* Tried Badge */}
      {tried && (
        <div className="absolute top-3 left-3 px-2 py-0.5 rounded-md text-[10px] font-semibold bg-sky-100 text-sky-700 border border-sky-200">
          Tried
        </div>
      )}

      {/* Header */}
      <Link href={`/agents/${agent.id}`} className="block">
        <div className="flex items-start justify-between mb-4">
          <div className="flex items-center gap-3">
            <div className="w-12 h-12 rounded-xl bg-gradient-to-br from-slate-50 to-slate-100 border border-slate-200/60 flex items-center justify-center text-2xl shadow-sm">
              {agent.iconEmoji || agent.name.charAt(0)}
            </div>
            <div className="min-w-0">
              <h3 className="text-base font-semibold text-slate-900 group-hover:text-teal-700 transition-colors truncate">
                {agent.name}
              </h3>
              <div className="flex items-center gap-2 mt-0.5">
                <span className={`px-2 py-0.5 rounded-md text-xs font-medium ${categoryColor}`}>
                  {agent.category.replace('-', ' ')}
                </span>
                {agent.verified && (
                  <Shield className="w-3.5 h-3.5 text-teal-500" />
                )}
              </div>
            </div>
          </div>

          {/* Rating */}
          <div className="flex items-center gap-1 bg-amber-50 px-2 py-1 rounded-lg shrink-0">
            <Star className="w-3.5 h-3.5 text-amber-500 fill-amber-500" />
            <span className="text-sm font-semibold text-amber-700">{agent.rating.toFixed(1)}</span>
          </div>
        </div>

        {/* Description */}
        <p className="text-slate-600 text-sm leading-relaxed line-clamp-2 mb-4 flex-1">
          {agent.shortDescription}
        </p>
      </Link>

      {/* Tags */}
      <div className="flex flex-wrap gap-1.5 mb-4">
        {agent.tags.slice(0, 3).map((tag) => (
          <span
            key={tag}
            className="px-2 py-0.5 bg-slate-50 text-slate-600 rounded-md text-xs border border-slate-100"
          >
            {tag}
          </span>
        ))}
        {agent.tags.length > 3 && (
          <span className="px-2 py-0.5 text-slate-400 text-xs">
            +{agent.tags.length - 3}
          </span>
        )}
      </div>

      {/* Action Row — Launch + Bookmark */}
      {(hasRealDemo || hasRealWebsite) && (
        <div className="mb-4">
          <button
            onClick={handleLaunch}
            className="w-full flex items-center justify-center gap-2 px-4 py-2 bg-gradient-to-r from-teal-500 to-emerald-600 hover:from-teal-600 hover:to-emerald-700 text-white rounded-lg text-sm font-semibold transition-all shadow-sm hover:shadow-md"
          >
            <Rocket className="w-3.5 h-3.5" />
            Launch Agent
          </button>
        </div>
      )}

      {/* Footer */}
      <div className="flex items-center justify-between pt-4 border-t border-slate-100">
        <div className="flex items-center gap-3">
          <span className={`text-sm font-semibold ${agent.isFree ? 'text-emerald-600' : 'text-slate-900'}`}>
            {formatPrice(agent.price, agent.isFree)}
          </span>
          <span className="text-slate-300">|</span>
          <div className="flex items-center gap-1.5">
            <span className={`w-1.5 h-1.5 rounded-full ${difficulty.dotColor}`} />
            <span className="text-xs text-slate-600">{difficulty.label}</span>
          </div>
          {agent.usageCount && (
            <>
              <span className="text-slate-300 hidden sm:inline">|</span>
              <span className="text-xs text-slate-500 hidden sm:inline">{formatNumber(agent.usageCount)} uses</span>
            </>
          )}
        </div>

        <div className="flex items-center gap-1.5">
          {/* Bookmark */}
          <button
            onClick={handleBookmark}
            className={`p-1.5 rounded-md transition-colors ${
              bookmarked
                ? 'text-rose-500 hover:text-rose-600 bg-rose-50'
                : 'text-slate-300 hover:text-rose-400 hover:bg-rose-50'
            }`}
            title={bookmarked ? 'Remove bookmark' : 'Bookmark agent'}
          >
            <Heart className={`w-3.5 h-3.5 ${bookmarked ? 'fill-rose-500' : ''}`} />
          </button>

          {hasRealWebsite && (
            <a
              href={agent.website!}
              target="_blank"
              rel="noopener noreferrer"
              onClick={(e) => e.stopPropagation()}
              className="p-1.5 text-slate-300 hover:text-teal-500 transition-colors"
              title="Visit website"
            >
              <ExternalLink className="w-3.5 h-3.5" />
            </a>
          )}
          <Link href={`/agents/${agent.id}`}>
            <ArrowRight className="w-4 h-4 text-slate-300 group-hover:text-teal-500 group-hover:translate-x-1 transition-all" />
          </Link>
        </div>
      </div>
    </div>
  );
};

export default AgentCard;
