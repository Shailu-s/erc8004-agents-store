'use client';

import React, { useState, useEffect } from 'react';
import { useParams } from 'next/navigation';
import Link from 'next/link';
import {
  Star,
  ArrowLeft,
  ExternalLink,
  Shield,
  Globe,
  Calendar,
  Users,
  Zap,
  Play,
  Copy,
  Check,
  Heart,
  Rocket,
  FileSearch,
  MessageSquare,
  Loader2,
} from 'lucide-react';
import { getAgentById, getRelatedAgents, mockReviews } from '@/data/agents';
import { getCategoryColor, getDifficultyConfig, getBlockchainConfig, formatPrice, formatNumber, truncateAddress, timeAgo } from '@/lib/utils';
import { CATEGORY_META, STATUS_META, ERC8004_REGISTRY_URL, getExplorerUrl } from '@/types/agent';
import AgentCard from '@/components/AgentCard';
import RunAgentWidget from '@/components/RunAgentWidget';
import { useToast } from '@/context/ToastContext';
import { useWallet } from '@/context/WalletContext';
import { useBookmarks } from '@/context/BookmarkContext';

interface ApiReview {
  id: number;
  agent_id: string;
  wallet_address: string;
  user_name: string;
  rating: number;
  comment: string;
  created_at: string;
}

export default function AgentDetailPage() {
  const params = useParams();
  const id = params.id as string;
  const agent = getAgentById(id);
  const { showToast } = useToast();
  const { isConnected, address } = useWallet();
  const { isBookmarked, toggleBookmark, markTried } = useBookmarks();
  const [copied, setCopied] = useState(false);
  const [reviewsFromApi, setReviewsFromApi] = useState<ApiReview[]>([]);
  const [onChainVerified, setOnChainVerified] = useState<boolean | null>(null);
  const [reviewForm, setReviewForm] = useState({ rating: 5, comment: '' });
  const [submittingReview, setSubmittingReview] = useState(false);

  if (!agent) {
    return (
      <div className="min-h-screen flex items-center justify-center">
        <div className="text-center">
          <h1 className="text-4xl font-bold text-slate-900 mb-3">Agent Not Found</h1>
          <p className="text-slate-500 mb-6">The agent you&apos;re looking for doesn&apos;t exist.</p>
          <Link
            href="/"
            className="inline-flex items-center gap-2 px-6 py-3 bg-teal-500 hover:bg-teal-600 text-white rounded-xl font-semibold transition-colors"
          >
            <ArrowLeft className="w-4 h-4" />
            Back to Home
          </Link>
        </div>
      </div>
    );
  }

  const relatedAgents = getRelatedAgents(id);
  const mockList = mockReviews[id] || [];
  const reviews = reviewsFromApi.length > 0
    ? reviewsFromApi.map((r) => ({ id: `db-${r.id}`, agentId: r.agent_id, userId: r.wallet_address, userName: r.user_name, rating: r.rating, comment: r.comment, createdAt: new Date(r.created_at) }))
    : mockList;
  const difficulty = getDifficultyConfig(agent.difficulty);

  useEffect(() => {
    fetch(`/api/reviews?agentId=${id}`)
      .then((res) => res.json())
      .then((data) => data.reviews && setReviewsFromApi(data.reviews))
      .catch(() => {});
  }, [id]);

  useEffect(() => {
    if (!agent?.contractAddress || agent.contractAddress.length < 40) return;
    fetch('/api/onchain')
      .then((res) => res.json())
      .then((data) => {
        const found = data.agents?.find((a: { id: string }) => a.id === id);
        setOnChainVerified(found?.verified ?? false);
      })
      .catch(() => setOnChainVerified(false));
  }, [id, agent?.contractAddress]);

  const handleSubmitReview = async () => {
    if (!isConnected || !address || !reviewForm.comment.trim()) {
      showToast('Connect wallet and enter a comment to submit a review', 'info');
      return;
    }
    setSubmittingReview(true);
    try {
      const res = await fetch('/api/reviews', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          agentId: id,
          walletAddress: address,
          userName: address.slice(0, 6) + '...' + address.slice(-4),
          rating: reviewForm.rating,
          comment: reviewForm.comment.trim(),
        }),
      });
      const data = await res.json();
      if (data.success && data.review) {
        setReviewsFromApi((prev) => [{ ...data.review, agent_id: id } as ApiReview, ...prev]);
        setReviewForm({ rating: 5, comment: '' });
        showToast('Review submitted!', 'success');
      } else {
        showToast(data.error || 'Failed to submit review', 'error');
      }
    } catch {
      showToast('Failed to submit review', 'error');
    } finally {
      setSubmittingReview(false);
    }
  };
  const blockchain = getBlockchainConfig(agent.blockchain);
  const categoryColor = getCategoryColor(agent.category);

  const bookmarked = isBookmarked(agent.id);

  const handleCopyAddress = () => {
    navigator.clipboard.writeText(agent.contractAddress);
    setCopied(true);
    showToast('Contract address copied!', 'success');
    setTimeout(() => setCopied(false), 2000);
  };

  const hasRealDemo = agent.demoUrl && agent.demoUrl !== '#';
  const hasRealWebsite = agent.website && agent.website !== '#';

  // Build the explorer URL
  const explorerUrl = agent.explorerUrl || getExplorerUrl(agent.contractAddress, agent.blockchain);
  const isPlaceholderAddress = agent.contractAddress.startsWith('0x') && agent.contractAddress.length < 42;

  const handleLaunchAgent = () => {
    if (hasRealDemo) {
      window.open(agent.demoUrl!, '_blank', 'noopener,noreferrer');
    } else if (hasRealWebsite) {
      window.open(agent.website!, '_blank', 'noopener,noreferrer');
      showToast('Redirecting to the agent website — demo coming soon!', 'info');
    } else {
      showToast('Demo for this agent is coming soon. Check back later!', 'info');
      return;
    }
    if (isConnected) {
      markTried(agent.id);
    }
  };

  const handleBookmark = () => {
    if (!isConnected) {
      showToast('Connect your wallet to bookmark agents', 'info');
      return;
    }
    toggleBookmark(agent.id);
    if (!bookmarked) {
      showToast(`${agent.name} added to My Agents`, 'success');
    } else {
      showToast(`${agent.name} removed from My Agents`, 'info');
    }
  };

  return (
    <div className="min-h-screen bg-background">
      {/* Header */}
      <section className="bg-white border-b border-slate-200/60">
        <div className="container mx-auto px-4 sm:px-6 py-8 md:py-12">
          <Link
            href="/"
            className="inline-flex items-center gap-1.5 text-sm text-teal-600 hover:text-teal-700 font-medium mb-6 transition-colors"
          >
            <ArrowLeft className="w-4 h-4" />
            Back to Agents
          </Link>

          <div className="flex flex-col md:flex-row md:items-start gap-6">
            {/* Agent Icon */}
            <div className="w-20 h-20 rounded-2xl bg-gradient-to-br from-slate-50 to-slate-100 border border-slate-200 flex items-center justify-center text-4xl shadow-sm shrink-0">
              {agent.iconEmoji || agent.name.charAt(0)}
            </div>

            {/* Agent Info */}
            <div className="flex-1 min-w-0">
              <div className="flex flex-wrap items-center gap-2 mb-2">
                <h1 className="text-2xl md:text-3xl font-bold text-slate-900">{agent.name}</h1>
                {agent.verified && (
                  <div className="flex items-center gap-1 px-2 py-0.5 bg-teal-50 border border-teal-200 rounded-full">
                    <Shield className="w-3.5 h-3.5 text-teal-500" />
                    <span className="text-xs font-medium text-teal-700">Verified</span>
                  </div>
                )}
                {agent.status && (
                  <span className={`px-2 py-0.5 rounded-md text-xs font-semibold border ${STATUS_META[agent.status].color}`}>
                    {STATUS_META[agent.status].label}
                  </span>
                )}
                {agent.tokenSymbol && (
                  <span className="px-2 py-0.5 rounded-md text-xs font-semibold bg-violet-100 text-violet-700 border border-violet-200">
                    ${agent.tokenSymbol}
                  </span>
                )}
                {onChainVerified === true && (
                  <span className="px-2 py-0.5 rounded-md text-xs font-semibold bg-emerald-100 text-emerald-700 border border-emerald-200 flex items-center gap-1">
                    <FileSearch className="w-3 h-3" /> On-chain verified
                  </span>
                )}
              </div>

              <div className="flex flex-wrap items-center gap-3 mb-4">
                <span className={`px-2.5 py-1 rounded-lg text-xs font-medium ${categoryColor}`}>
                  {CATEGORY_META[agent.category]?.emoji} {CATEGORY_META[agent.category]?.label}
                </span>
                <div className="flex items-center gap-1">
                  <Star className="w-4 h-4 text-amber-500 fill-amber-500" />
                  <span className="font-semibold text-slate-900">{agent.rating.toFixed(1)}</span>
                  <span className="text-slate-400 text-sm">({formatNumber(agent.reviewCount)} reviews)</span>
                </div>
                <div className="flex items-center gap-1.5">
                  <span className={`w-2 h-2 rounded-full ${difficulty.dotColor}`} />
                  <span className={`text-sm ${difficulty.color}`}>{difficulty.label}</span>
                </div>
              </div>

              <p className="text-slate-600 leading-relaxed max-w-3xl">{agent.description}</p>
            </div>

            {/* Action Card */}
            <div className="md:w-72 shrink-0 bg-white rounded-2xl border border-slate-200 p-6 shadow-sm">
              <div className="text-center mb-4">
                <p className="text-3xl font-bold text-slate-900 mb-1">
                  {formatPrice(agent.price, agent.isFree)}
                </p>
                {!agent.isFree && <p className="text-xs text-slate-400">per month</p>}
              </div>

              <button
                onClick={handleLaunchAgent}
                className="w-full flex items-center justify-center gap-2 px-6 py-3 bg-gradient-to-r from-teal-500 to-emerald-600 hover:from-teal-600 hover:to-emerald-700 text-white font-semibold rounded-xl shadow-sm hover:shadow-md transition-all mb-3"
              >
                <Rocket className="w-4 h-4" />
                {hasRealDemo ? 'Launch Agent' : hasRealWebsite ? 'Visit Project' : 'Demo Coming Soon'}
              </button>

              <button
                onClick={handleBookmark}
                className={`w-full flex items-center justify-center gap-2 px-6 py-3 border rounded-xl text-sm font-medium transition-colors mb-3 ${
                  bookmarked
                    ? 'border-rose-200 bg-rose-50 text-rose-600 hover:bg-rose-100'
                    : 'border-slate-200 hover:border-slate-300 text-slate-700 hover:text-slate-900'
                }`}
              >
                <Heart className={`w-4 h-4 ${bookmarked ? 'fill-rose-500' : ''}`} />
                {bookmarked ? 'Bookmarked' : 'Bookmark Agent'}
              </button>

              {hasRealWebsite && (
                <a
                  href={agent.website!}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="w-full flex items-center justify-center gap-2 px-6 py-3 border border-slate-200 hover:border-slate-300 text-slate-700 hover:text-slate-900 rounded-xl text-sm font-medium transition-colors"
                >
                  <Globe className="w-4 h-4" />
                  Visit Website
                  <ExternalLink className="w-3 h-3" />
                </a>
              )}

              <div className="mt-4 pt-4 border-t border-slate-100 space-y-3">
                <div className="flex items-center justify-between text-sm">
                  <span className="text-slate-500">Blockchain</span>
                  <span className={`font-medium ${blockchain.color}`}>{blockchain.label}</span>
                </div>
                <div className="flex items-center justify-between text-sm">
                  <span className="text-slate-500">Usage</span>
                  <span className="font-medium text-slate-700">{formatNumber(agent.usageCount || 0)}</span>
                </div>
                <div className="flex items-center justify-between text-sm">
                  <span className="text-slate-500">Updated</span>
                  <span className="font-medium text-slate-700">{timeAgo(agent.updatedAt)}</span>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      <div className="container mx-auto px-4 sm:px-6 py-10 md:py-14">
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          {/* Main Content */}
          <div className="lg:col-span-2 space-y-10">
            {/* Run agent now */}
            <section>
              <RunAgentWidget agent={agent} />
            </section>

            {/* Details */}
            <section>
              <h2 className="text-xl font-semibold text-slate-900 mb-4">About this Agent</h2>
              <div className="bg-white rounded-2xl border border-slate-200 p-6">
                <p className="text-slate-600 leading-relaxed mb-6">{agent.description}</p>

                <div className="grid grid-cols-2 gap-4">
                  <div className="bg-slate-50 rounded-xl p-4">
                    <div className="flex items-center gap-2 mb-1">
                      <Zap className="w-4 h-4 text-teal-500" />
                      <span className="text-sm font-medium text-slate-900">Category</span>
                    </div>
                    <p className="text-sm text-slate-500 capitalize">{agent.category.replace('-', ' ')}</p>
                  </div>
                  <div className="bg-slate-50 rounded-xl p-4">
                    <div className="flex items-center gap-2 mb-1">
                      <Shield className="w-4 h-4 text-teal-500" />
                      <span className="text-sm font-medium text-slate-900">Difficulty</span>
                    </div>
                    <p className={`text-sm ${difficulty.color}`}>{difficulty.label}</p>
                  </div>
                  <div className="bg-slate-50 rounded-xl p-4">
                    <div className="flex items-center gap-2 mb-1">
                      <Calendar className="w-4 h-4 text-teal-500" />
                      <span className="text-sm font-medium text-slate-900">Created</span>
                    </div>
                    <p className="text-sm text-slate-500">{new Date(agent.createdAt).toLocaleDateString()}</p>
                  </div>
                  <div className="bg-slate-50 rounded-xl p-4">
                    <div className="flex items-center gap-2 mb-1">
                      <Users className="w-4 h-4 text-teal-500" />
                      <span className="text-sm font-medium text-slate-900">Reviews</span>
                    </div>
                    <p className="text-sm text-slate-500">{formatNumber(agent.reviewCount)}</p>
                  </div>
                </div>
              </div>
            </section>

            {/* Tags */}
            <section>
              <h2 className="text-xl font-semibold text-slate-900 mb-4">Tags</h2>
              <div className="flex flex-wrap gap-2">
                {agent.tags.map((tag) => (
                  <span
                    key={tag}
                    className="px-3 py-1.5 bg-white border border-slate-200 rounded-lg text-sm text-slate-600 hover:border-teal-300 hover:text-teal-700 transition-colors cursor-default"
                  >
                    {tag}
                  </span>
                ))}
              </div>
            </section>

            {/* Reviews — from DB + submit form */}
            <section>
              <h2 className="text-xl font-semibold text-slate-900 mb-4 flex items-center gap-2">
                <MessageSquare className="w-5 h-5 text-teal-600" />
                Reviews {reviews.length > 0 && `(${reviews.length})`}
              </h2>

              {isConnected && (
                <div className="bg-white rounded-2xl border border-slate-200 p-5 mb-6">
                  <p className="text-sm font-medium text-slate-900 mb-3">Write a review</p>
                  <div className="flex gap-2 mb-3">
                    {[1, 2, 3, 4, 5].map((r) => (
                      <button
                        key={r}
                        type="button"
                        onClick={() => setReviewForm((prev) => ({ ...prev, rating: r }))}
                        className="p-1 rounded hover:bg-slate-100 transition-colors"
                      >
                        <Star className={`w-5 h-5 ${r <= reviewForm.rating ? 'text-amber-400 fill-amber-400' : 'text-slate-300'}`} />
                      </button>
                    ))}
                  </div>
                  <textarea
                    value={reviewForm.comment}
                    onChange={(e) => setReviewForm((prev) => ({ ...prev, comment: e.target.value }))}
                    placeholder="Share your experience with this agent..."
                    rows={2}
                    className="w-full px-3 py-2 border border-slate-200 rounded-xl text-sm text-slate-900 placeholder:text-slate-500 focus:outline-none focus:ring-2 focus:ring-teal-500/20 mb-3"
                  />
                  <button
                    type="button"
                    onClick={handleSubmitReview}
                    disabled={submittingReview || !reviewForm.comment.trim()}
                    className="px-4 py-2 bg-teal-500 hover:bg-teal-600 disabled:opacity-50 text-white text-sm font-semibold rounded-xl flex items-center gap-2"
                  >
                    {submittingReview ? <Loader2 className="w-4 h-4 animate-spin" /> : null}
                    Submit review
                  </button>
                </div>
              )}

              {reviews.length > 0 ? (
                <div className="space-y-4">
                  {reviews.map((review) => (
                    <div key={review.id} className="bg-white rounded-2xl border border-slate-200 p-5">
                      <div className="flex items-center justify-between mb-3">
                        <div className="flex items-center gap-3">
                          <div className="w-9 h-9 rounded-full bg-slate-100 flex items-center justify-center text-sm font-semibold text-slate-600">
                            {review.userName.charAt(0)}
                          </div>
                          <div>
                            <p className="font-medium text-slate-900 text-sm">{review.userName}</p>
                            <p className="text-xs text-slate-400">{timeAgo(review.createdAt)}</p>
                          </div>
                        </div>
                        <div className="flex items-center gap-0.5">
                          {Array.from({ length: 5 }).map((_, i) => (
                            <Star
                              key={i}
                              className={`w-3.5 h-3.5 ${
                                i < review.rating
                                  ? 'text-amber-400 fill-amber-400'
                                  : 'text-slate-200'
                              }`}
                            />
                          ))}
                        </div>
                      </div>
                      <p className="text-sm text-slate-600 leading-relaxed">{review.comment}</p>
                    </div>
                  ))}
                </div>
              ) : (
                <div className="bg-white rounded-2xl border border-slate-200 p-8 text-center">
                  <p className="text-slate-500">No reviews yet. {isConnected ? 'Write one above!' : 'Connect your wallet to leave a review.'}</p>
                </div>
              )}
            </section>
          </div>

          {/* Sidebar */}
          <div className="space-y-6">
            {/* Contract Info */}
            <div className="bg-white rounded-2xl border border-slate-200 p-5">
              <h3 className="text-sm font-semibold text-slate-900 mb-3">Contract Details</h3>
              <div className="space-y-3">
                <div>
                  <p className="text-xs text-slate-500 mb-1">Contract Address</p>
                  <button
                    onClick={handleCopyAddress}
                    className="flex items-center gap-2 text-xs font-mono text-slate-600 hover:text-teal-600 transition-colors"
                  >
                    <span className="truncate">{truncateAddress(agent.contractAddress, 8)}</span>
                    {copied ? (
                      <Check className="w-3.5 h-3.5 text-emerald-500 shrink-0" />
                    ) : (
                      <Copy className="w-3.5 h-3.5 shrink-0" />
                    )}
                  </button>
                </div>
                <div>
                  <p className="text-xs text-slate-500 mb-1">Creator</p>
                  <p className="text-xs font-mono text-slate-600">{truncateAddress(agent.creator, 8)}</p>
                </div>
                <div>
                  <p className="text-xs text-slate-500 mb-1">Blockchain</p>
                  <p className={`text-sm font-medium capitalize ${blockchain.color}`}>{blockchain.label}</p>
                </div>

                {/* Explorer Links */}
                <div className="pt-3 mt-3 border-t border-slate-100 space-y-2">
                  {!isPlaceholderAddress && (
                    <a
                      href={explorerUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="flex items-center gap-2 text-xs font-medium text-teal-600 hover:text-teal-700 transition-colors"
                    >
                      <FileSearch className="w-3.5 h-3.5" />
                      View on {agent.blockchain === 'base' ? 'BaseScan' : agent.blockchain === 'polygon' ? 'PolygonScan' : agent.blockchain === 'arbitrum' ? 'Arbiscan' : 'Etherscan'}
                      <ExternalLink className="w-3 h-3" />
                    </a>
                  )}
                  <a
                    href={ERC8004_REGISTRY_URL}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="flex items-center gap-2 text-xs font-medium text-violet-600 hover:text-violet-700 transition-colors"
                  >
                    <Shield className="w-3.5 h-3.5" />
                    ERC-8004 Registry
                    <ExternalLink className="w-3 h-3" />
                  </a>
                </div>
              </div>
            </div>

            {/* Related Agents */}
            {relatedAgents.length > 0 && (
              <div>
                <h3 className="text-sm font-semibold text-slate-900 mb-3">Related Agents</h3>
                <div className="space-y-3">
                  {relatedAgents.map((related) => (
                    <Link
                      key={related.id}
                      href={`/agents/${related.id}`}
                      className="flex items-center gap-3 p-3 bg-white rounded-xl border border-slate-200 hover:border-teal-200 transition-colors group"
                    >
                      <div className="w-10 h-10 rounded-lg bg-slate-50 border border-slate-100 flex items-center justify-center text-lg shrink-0">
                        {related.iconEmoji || related.name.charAt(0)}
                      </div>
                      <div className="min-w-0">
                        <p className="text-sm font-medium text-slate-900 group-hover:text-teal-700 transition-colors truncate">
                          {related.name}
                        </p>
                        <div className="flex items-center gap-1">
                          <Star className="w-3 h-3 text-amber-400 fill-amber-400" />
                          <span className="text-xs text-slate-500">{related.rating.toFixed(1)}</span>
                          <span className="text-xs text-slate-400">
                            {related.isFree ? '• Free' : `• ${formatPrice(related.price)}`}
                          </span>
                        </div>
                      </div>
                    </Link>
                  ))}
                </div>
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}
