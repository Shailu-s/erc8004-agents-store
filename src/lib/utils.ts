import { AgentCategory, CATEGORY_META } from '@/types/agent';

export function cn(...classes: (string | undefined | null | false)[]): string {
  return classes.filter(Boolean).join(' ');
}

export function formatPrice(price?: number, isFree?: boolean): string {
  if (isFree) return 'Free';
  if (!price) return 'Free';
  return `$${price.toFixed(2)}/mo`;
}

export function getCategoryLabel(category: AgentCategory): string {
  return CATEGORY_META[category]?.label ?? category;
}

export function getCategoryEmoji(category: AgentCategory): string {
  return CATEGORY_META[category]?.emoji ?? '🔧';
}

export function getCategoryColor(category: AgentCategory): string {
  return CATEGORY_META[category]?.color ?? 'bg-slate-100 text-slate-700';
}

export function truncateAddress(address: string, chars = 6): string {
  if (address.length <= chars * 2 + 2) return address;
  return `${address.slice(0, chars + 2)}...${address.slice(-chars)}`;
}

export function formatNumber(num: number): string {
  if (num >= 1_000_000) return `${(num / 1_000_000).toFixed(1)}M`;
  if (num >= 1_000) return `${(num / 1_000).toFixed(1)}K`;
  return num.toLocaleString();
}

export function getDifficultyConfig(difficulty: string): { label: string; color: string; dotColor: string } {
  const config: Record<string, { label: string; color: string; dotColor: string }> = {
    beginner: { label: 'Beginner', color: 'text-emerald-600', dotColor: 'bg-emerald-500' },
    intermediate: { label: 'Intermediate', color: 'text-amber-600', dotColor: 'bg-amber-500' },
    advanced: { label: 'Advanced', color: 'text-rose-600', dotColor: 'bg-rose-500' },
  };
  return config[difficulty] ?? config.beginner;
}

export function getBlockchainConfig(blockchain: string): { label: string; color: string } {
  const config: Record<string, { label: string; color: string }> = {
    ethereum: { label: 'Ethereum', color: 'text-indigo-600' },
    polygon: { label: 'Polygon', color: 'text-violet-600' },
    base: { label: 'Base', color: 'text-blue-600' },
    arbitrum: { label: 'Arbitrum', color: 'text-sky-600' },
    solana: { label: 'Solana', color: 'text-purple-600' },
    'multi-chain': { label: 'Multi-Chain', color: 'text-teal-600' },
  };
  return config[blockchain] ?? { label: blockchain, color: 'text-slate-600' };
}

export function timeAgo(date: Date): string {
  const now = new Date();
  const diffMs = now.getTime() - new Date(date).getTime();
  const diffDays = Math.floor(diffMs / (1000 * 60 * 60 * 24));

  if (diffDays === 0) return 'Today';
  if (diffDays === 1) return 'Yesterday';
  if (diffDays < 7) return `${diffDays} days ago`;
  if (diffDays < 30) return `${Math.floor(diffDays / 7)} weeks ago`;
  if (diffDays < 365) return `${Math.floor(diffDays / 30)} months ago`;
  return `${Math.floor(diffDays / 365)} years ago`;
}
