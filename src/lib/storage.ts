/**
 * Storage layer — localStorage adapter with Supabase-ready interface.
 *
 * Swap the implementation to Supabase by setting NEXT_PUBLIC_SUPABASE_URL
 * and NEXT_PUBLIC_SUPABASE_ANON_KEY environment variables.
 * The public API stays the same.
 */

const isBrowser = typeof window !== 'undefined';

// ─── Bookmarks ──────────────────────────────────────────────
function bookmarkKey(walletAddress: string) {
  return `bookmarks_${walletAddress.toLowerCase()}`;
}

export function getBookmarks(walletAddress: string): string[] {
  if (!isBrowser) return [];
  try {
    const raw = localStorage.getItem(bookmarkKey(walletAddress));
    return raw ? JSON.parse(raw) : [];
  } catch {
    return [];
  }
}

export function addBookmark(walletAddress: string, agentId: string): string[] {
  const bookmarks = getBookmarks(walletAddress);
  if (!bookmarks.includes(agentId)) {
    bookmarks.push(agentId);
    localStorage.setItem(bookmarkKey(walletAddress), JSON.stringify(bookmarks));
  }
  return bookmarks;
}

export function removeBookmark(walletAddress: string, agentId: string): string[] {
  let bookmarks = getBookmarks(walletAddress);
  bookmarks = bookmarks.filter((id) => id !== agentId);
  localStorage.setItem(bookmarkKey(walletAddress), JSON.stringify(bookmarks));
  return bookmarks;
}

export function isBookmarked(walletAddress: string, agentId: string): boolean {
  return getBookmarks(walletAddress).includes(agentId);
}

// ─── Tried / Launched Agents ────────────────────────────────
function triedKey(walletAddress: string) {
  return `tried_${walletAddress.toLowerCase()}`;
}

export function getTriedAgents(walletAddress: string): string[] {
  if (!isBrowser) return [];
  try {
    const raw = localStorage.getItem(triedKey(walletAddress));
    return raw ? JSON.parse(raw) : [];
  } catch {
    return [];
  }
}

export function markAgentTried(walletAddress: string, agentId: string): void {
  const tried = getTriedAgents(walletAddress);
  if (!tried.includes(agentId)) {
    tried.push(agentId);
    localStorage.setItem(triedKey(walletAddress), JSON.stringify(tried));
  }
}

// ─── User Reviews ───────────────────────────────────────────
interface StoredReview {
  agentId: string;
  walletAddress: string;
  userName: string;
  rating: number;
  comment: string;
  createdAt: string;
}

export function getUserReviews(): StoredReview[] {
  if (!isBrowser) return [];
  try {
    const raw = localStorage.getItem('user_reviews');
    return raw ? JSON.parse(raw) : [];
  } catch {
    return [];
  }
}

export function addUserReview(review: Omit<StoredReview, 'createdAt'>): StoredReview {
  const reviews = getUserReviews();
  const newReview: StoredReview = { ...review, createdAt: new Date().toISOString() };
  reviews.push(newReview);
  localStorage.setItem('user_reviews', JSON.stringify(reviews));
  return newReview;
}

// ─── Submitted Agents (for the submit form) ─────────────────
export interface SubmittedAgent {
  id: string;
  name: string;
  shortDescription: string;
  description: string;
  category: string;
  tags: string[];
  website: string;
  demoUrl: string;
  contractAddress: string;
  blockchain: string;
  difficulty: string;
  isFree: boolean;
  price: string;
  submittedBy: string;
  submittedAt: string;
  status: 'pending' | 'approved' | 'rejected';
}

export function getSubmittedAgents(): SubmittedAgent[] {
  if (!isBrowser) return [];
  try {
    const raw = localStorage.getItem('submitted_agents');
    return raw ? JSON.parse(raw) : [];
  } catch {
    return [];
  }
}

export function addSubmittedAgent(agent: Omit<SubmittedAgent, 'id' | 'submittedAt' | 'status'>): SubmittedAgent {
  const agents = getSubmittedAgents();
  const newAgent: SubmittedAgent = {
    ...agent,
    id: `sub_${Date.now()}_${Math.random().toString(36).slice(2, 8)}`,
    submittedAt: new Date().toISOString(),
    status: 'pending',
  };
  agents.push(newAgent);
  localStorage.setItem('submitted_agents', JSON.stringify(agents));
  return newAgent;
}
