export interface AIAgent {
  id: string;
  name: string;
  description: string;
  shortDescription: string;
  contractAddress: string;
  creator: string;
  category: AgentCategory;
  tags: string[];
  rating: number;
  reviewCount: number;
  isFree: boolean;
  price?: number;
  website?: string;
  demoUrl?: string;
  iconUrl?: string;
  iconEmoji?: string;
  screenshots?: string[];
  createdAt: Date;
  updatedAt: Date;
  featured: boolean;
  verified?: boolean;
  status: 'live' | 'beta' | 'coming-soon';
  difficulty: 'beginner' | 'intermediate' | 'advanced';
  blockchain: 'ethereum' | 'polygon' | 'base' | 'arbitrum' | 'solana' | 'multi-chain';
  usageInstructions?: string;
  usageCount?: number;
  /** Explorer URL for viewing the contract on-chain (Etherscan, Basescan, etc.) */
  explorerUrl?: string;
  /** Token symbol if the agent has an associated token */
  tokenSymbol?: string;
  /** Task types this agent can do (for discovery: "What do you need?") */
  capabilities?: AgentCapability[];
}

/** Task-based capability for discovery (ERC-8004 / AgentURI-style) */
export type AgentCapability =
  | 'smart-contract'
  | 'audit'
  | 'summarize'
  | 'trading-signals'
  | 'content'
  | 'research'
  | 'code-help'
  | 'defi';

export type AgentCategory =
  | 'trading'
  | 'social-media'
  | 'content-creation'
  | 'marketing'
  | 'finance'
  | 'data-analytics'
  | 'productivity'
  | 'education'
  | 'entertainment'
  | 'development'
  | 'security'
  | 'other';

export interface AgentReview {
  id: string;
  agentId: string;
  userId: string;
  userName: string;
  walletAddress?: string;
  rating: number;
  comment: string;
  createdAt: Date;
}

export interface AgentStats {
  totalAgents: number;
  byCategory: Record<AgentCategory, number>;
  freeCount: number;
  paidCount: number;
}

export interface SearchFilters {
  query?: string;
  category?: AgentCategory;
  isFree?: boolean;
  difficulty?: AIAgent['difficulty'];
  minRating?: number;
  blockchain?: AIAgent['blockchain'];
  sortBy: 'rating' | 'newest' | 'name' | 'popular';
}

export const CATEGORY_META: Record<AgentCategory, { label: string; emoji: string; color: string }> = {
  'trading': { label: 'Trading & DeFi', emoji: '📈', color: 'bg-emerald-100 text-emerald-700' },
  'social-media': { label: 'Social & Community', emoji: '💬', color: 'bg-sky-100 text-sky-700' },
  'content-creation': { label: 'Content & Creative', emoji: '🎨', color: 'bg-violet-100 text-violet-700' },
  'marketing': { label: 'Marketing & Growth', emoji: '📣', color: 'bg-orange-100 text-orange-700' },
  'finance': { label: 'Finance & Markets', emoji: '💰', color: 'bg-amber-100 text-amber-700' },
  'data-analytics': { label: 'Data & Research', emoji: '🔍', color: 'bg-indigo-100 text-indigo-700' },
  'productivity': { label: 'Productivity', emoji: '⚡', color: 'bg-yellow-100 text-yellow-700' },
  'education': { label: 'Education', emoji: '🎓', color: 'bg-pink-100 text-pink-700' },
  'development': { label: 'Developer Tools', emoji: '💻', color: 'bg-cyan-100 text-cyan-700' },
  'security': { label: 'Security', emoji: '🛡️', color: 'bg-red-100 text-red-700' },
  'entertainment': { label: 'Entertainment', emoji: '🎮', color: 'bg-rose-100 text-rose-700' },
  'other': { label: 'Infrastructure', emoji: '🔧', color: 'bg-slate-100 text-slate-700' },
};

export const STATUS_META: Record<AIAgent['status'], { label: string; color: string }> = {
  'live': { label: 'Live', color: 'bg-emerald-100 text-emerald-700 border-emerald-200' },
  'beta': { label: 'Beta', color: 'bg-amber-100 text-amber-700 border-amber-200' },
  'coming-soon': { label: 'Coming Soon', color: 'bg-slate-100 text-slate-500 border-slate-200' },
};

/** Build an explorer URL for a contract address on a given chain */
export function getExplorerUrl(contractAddress: string, blockchain: string): string {
  const explorers: Record<string, string> = {
    ethereum: 'https://etherscan.io/address/',
    polygon: 'https://polygonscan.com/address/',
    base: 'https://basescan.org/address/',
    arbitrum: 'https://arbiscan.io/address/',
    solana: 'https://solscan.io/account/',
  };
  const base = explorers[blockchain] || explorers.ethereum;
  return `${base}${contractAddress}`;
}

/** Task capability labels for "What do you need?" discovery */
export const TASK_CAPABILITY_META: Record<AgentCapability, { label: string; emoji: string }> = {
  'smart-contract': { label: 'Write smart contract', emoji: '📜' },
  'audit': { label: 'Audit contract', emoji: '🔒' },
  'summarize': { label: 'Summarize document', emoji: '📄' },
  'trading-signals': { label: 'Trading signals', emoji: '📈' },
  'content': { label: 'Content / copy', emoji: '✍️' },
  'research': { label: 'Research & analysis', emoji: '🔍' },
  'code-help': { label: 'Code help', emoji: '💻' },
  'defi': { label: 'DeFi / swap', emoji: '🔄' },
};

/** ERC-8004 Identity Registry on Ethereum mainnet */
export const ERC8004_REGISTRY = '0x8004a6090Cd10A7288092483047B097295Fb8847';
export const ERC8004_REGISTRY_URL = `https://etherscan.io/address/${ERC8004_REGISTRY}`;
