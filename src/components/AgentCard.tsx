'use client';

import React from 'react';
import { Star, Shield, ArrowRight, ExternalLink } from 'lucide-react';
import { AIAgent, STATUS_META } from '@/types/agent';
import { getCategoryColor, getDifficultyConfig, formatPrice, formatNumber } from '@/lib/utils';
import Link from 'next/link';

interface AgentCardProps {
  agent: AIAgent;
}

const AgentCard: React.FC<AgentCardProps> = ({ agent }) => {
  const difficulty = getDifficultyConfig(agent.difficulty);
  const categoryColor = getCategoryColor(agent.category);
  const statusMeta = STATUS_META[agent.status];
  const hasRealWebsite = agent.website && agent.website !== '#';

  return (
    <div className="bg-white rounded-2xl border border-slate-200/80 p-6 card-hover h-full flex flex-col group relative">
      {/* Status Badge */}
      {agent.status !== 'live' && (
        <div className={`absolute top-3 right-3 px-2 py-0.5 rounded-md text-[10px] font-semibold border ${statusMeta.color}`}>
          {statusMeta.label}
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
        <p className="text-slate-500 text-sm leading-relaxed line-clamp-2 mb-4 flex-1">
          {agent.shortDescription}
        </p>
      </Link>

      {/* Tags */}
      <div className="flex flex-wrap gap-1.5 mb-4">
        {agent.tags.slice(0, 3).map((tag) => (
          <span
            key={tag}
            className="px-2 py-0.5 bg-slate-50 text-slate-500 rounded-md text-xs border border-slate-100"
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

      {/* Footer */}
      <div className="flex items-center justify-between pt-4 border-t border-slate-100">
        <div className="flex items-center gap-3">
          <span className={`text-sm font-semibold ${agent.isFree ? 'text-emerald-600' : 'text-slate-900'}`}>
            {formatPrice(agent.price, agent.isFree)}
          </span>
          <span className="text-slate-300">|</span>
          <div className="flex items-center gap-1.5">
            <span className={`w-1.5 h-1.5 rounded-full ${difficulty.dotColor}`} />
            <span className="text-xs text-slate-500">{difficulty.label}</span>
          </div>
          {agent.usageCount && (
            <>
              <span className="text-slate-300 hidden sm:inline">|</span>
              <span className="text-xs text-slate-400 hidden sm:inline">{formatNumber(agent.usageCount)} uses</span>
            </>
          )}
        </div>

        <div className="flex items-center gap-1.5">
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
