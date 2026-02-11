'use client';

import React from 'react';
import { Heart, Rocket, Wallet, ArrowRight } from 'lucide-react';
import Link from 'next/link';
import { useWallet } from '@/context/WalletContext';
import { useBookmarks } from '@/context/BookmarkContext';
import { getAgentById } from '@/data/agents';
import AgentCard from '@/components/AgentCard';
import { truncateAddress } from '@/lib/utils';

export default function BookmarksPage() {
  const { isConnected, address, balance, openWalletModal } = useWallet();
  const { bookmarks, triedAgents } = useBookmarks();

  const bookmarkedAgents = bookmarks.map((id) => getAgentById(id)).filter(Boolean);
  const triedAgentsList = triedAgents.map((id) => getAgentById(id)).filter(Boolean);

  if (!isConnected) {
    return (
      <div className="min-h-screen flex items-center justify-center bg-background px-4">
        <div className="text-center max-w-md mx-auto animate-fadeInUp">
          <div className="w-20 h-20 bg-teal-50 rounded-2xl flex items-center justify-center mx-auto mb-6">
            <Wallet className="w-10 h-10 text-teal-500" />
          </div>
          <h1 className="text-3xl font-bold text-slate-900 mb-3">Connect Your Wallet</h1>
          <p className="text-slate-500 mb-8 leading-relaxed">
            Connect your wallet to save bookmarks, track tried agents, and personalize your experience.
          </p>
          <button
            onClick={openWalletModal}
            className="inline-flex items-center gap-2 px-8 py-3.5 bg-gradient-to-r from-teal-500 to-emerald-600 hover:from-teal-600 hover:to-emerald-700 text-white font-semibold rounded-xl shadow-sm transition-all"
          >
            <Wallet className="w-5 h-5" />
            Connect Wallet
          </button>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-background">
      {/* Header */}
      <section className="bg-white border-b border-slate-200/60">
        <div className="container mx-auto px-4 sm:px-6 py-10 md:py-14">
          <div className="flex flex-col md:flex-row md:items-center justify-between gap-6">
            <div>
              <h1 className="text-3xl md:text-4xl font-bold text-slate-900 mb-2">My Agents</h1>
              <p className="text-slate-500">
                Your personalized agent collection, bookmarks, and activity.
              </p>
            </div>
            <div className="flex items-center gap-4 bg-slate-50 rounded-xl px-5 py-3 border border-slate-200">
              <div className="w-2.5 h-2.5 rounded-full bg-emerald-500" />
              <div>
                <p className="text-xs text-slate-500">Connected Wallet</p>
                <p className="text-sm font-mono font-medium text-slate-900">
                  {address ? truncateAddress(address) : ''}
                </p>
              </div>
              {balance && (
                <div className="pl-4 border-l border-slate-200">
                  <p className="text-xs text-slate-500">Balance</p>
                  <p className="text-sm font-semibold text-slate-900">{balance} ETH</p>
                </div>
              )}
            </div>
          </div>

          {/* Stats */}
          <div className="flex gap-6 mt-6">
            <div className="flex items-center gap-2">
              <Heart className="w-4 h-4 text-rose-500" />
              <span className="text-sm font-medium text-slate-700">
                {bookmarks.length} bookmarked
              </span>
            </div>
            <div className="flex items-center gap-2">
              <Rocket className="w-4 h-4 text-sky-500" />
              <span className="text-sm font-medium text-slate-700">
                {triedAgents.length} tried
              </span>
            </div>
          </div>
        </div>
      </section>

      <div className="container mx-auto px-4 sm:px-6 py-10 md:py-14">
        {/* Bookmarked Agents */}
        <section className="mb-14">
          <h2 className="text-xl font-bold text-slate-900 mb-6 flex items-center gap-2">
            <Heart className="w-5 h-5 text-rose-500" />
            Bookmarked Agents
          </h2>
          {bookmarkedAgents.length > 0 ? (
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5 stagger-children">
              {bookmarkedAgents.map((agent) => agent && (
                <AgentCard key={agent.id} agent={agent} />
              ))}
            </div>
          ) : (
            <div className="text-center py-12 bg-white rounded-2xl border border-slate-200">
              <Heart className="w-10 h-10 text-slate-200 mx-auto mb-4" />
              <h3 className="text-lg font-semibold text-slate-900 mb-2">No bookmarks yet</h3>
              <p className="text-slate-500 mb-6 max-w-md mx-auto">
                Browse agents and click the heart icon to save them here.
              </p>
              <Link
                href="/"
                className="inline-flex items-center gap-2 px-6 py-2.5 bg-teal-500 hover:bg-teal-600 text-white rounded-xl text-sm font-semibold transition-colors"
              >
                Browse Agents
                <ArrowRight className="w-4 h-4" />
              </Link>
            </div>
          )}
        </section>

        {/* Tried Agents */}
        <section>
          <h2 className="text-xl font-bold text-slate-900 mb-6 flex items-center gap-2">
            <Rocket className="w-5 h-5 text-sky-500" />
            Recently Tried
          </h2>
          {triedAgentsList.length > 0 ? (
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5 stagger-children">
              {triedAgentsList.map((agent) => agent && (
                <AgentCard key={agent.id} agent={agent} />
              ))}
            </div>
          ) : (
            <div className="text-center py-12 bg-white rounded-2xl border border-slate-200">
              <Rocket className="w-10 h-10 text-slate-200 mx-auto mb-4" />
              <h3 className="text-lg font-semibold text-slate-900 mb-2">No tried agents yet</h3>
              <p className="text-slate-500 max-w-md mx-auto">
                Click &ldquo;Launch Agent&rdquo; on any agent to try it. Your activity will be tracked here.
              </p>
            </div>
          )}
        </section>
      </div>
    </div>
  );
}
