# OnChain AgentHub — Project Context for AI Agents

## Vision

**OnChain AgentHub** is the "Play Store for AI Agents" — a consumer-friendly marketplace where non-technical users can discover, try, and use AI agents without any blockchain expertise. The counterpart 8004scans.io is the "GitHub for AI Agents" (technical, developer-focused). We target normal people.

## Core Principles

1. **Consumer First** — No blockchain jargon, no contract addresses in the UI, no crypto knowledge required
2. **Try Before You Buy** — Every agent must have a demo; users should be able to test with zero commitment
3. **Trust Through Reviews** — Real ratings, verified badges, community-driven quality signals
4. **Mobile First** — 60%+ traffic expected from mobile; every page must be fully responsive
5. **Simple > Complex** — One-click actions, minimal steps, progressive disclosure

## Tech Stack

| Layer | Technology |
|-------|------------|
| Framework | Next.js (App Router) with TypeScript |
| Styling | Tailwind CSS v4 (CSS-based config via `@theme`) |
| Icons | Lucide React |
| Blockchain | ethers.js (installed, integration planned for Week 2) |
| State | React Context (WalletContext, ToastContext) |
| Data | Currently mock data in `src/data/agents.ts` (database planned for Week 2) |
| API | Next.js API Routes (`/api/agents`, `/api/agents/[id]`) |
| Deployment | Vercel-ready |

## Project Structure

```
app/
  layout.tsx              → Root layout (Header, Footer, Providers)
  page.tsx                → Homepage (hero, search, agents grid, categories, CTA)
  globals.css             → Design system (colors, animations, utilities)
  categories/
    page.tsx              → Category browsing with agent filtering
  agents/
    [id]/
      page.tsx            → Agent detail page (info, reviews, related agents)
  submit/
    page.tsx              → Multi-step agent submission form
  how-it-works/
    page.tsx              → How it works + FAQ + comparison table
  api/
    agents/
      route.ts            → GET /api/agents (search, filter, sort, paginate)
      [id]/
        route.ts          → GET /api/agents/:id (single agent + reviews + related)

src/
  components/
    Header.tsx            → Sticky nav with wallet connection, responsive menu
    Footer.tsx            → Multi-column footer with links
    AgentCard.tsx         → Agent display card (links to /agents/[id])
    SearchBar.tsx         → Search input + filters (category, free toggle)
    WalletModal.tsx       → Wallet connection modal (MetaMask, WalletConnect, Coinbase)
  context/
    WalletContext.tsx      → Wallet state management (connect/disconnect/persist)
    ToastContext.tsx       → Toast notification system
  data/
    agents.ts             → Centralized mock data (12 agents, reviews, helper functions)
  types/
    agent.ts              → TypeScript types (AIAgent, AgentCategory, CATEGORY_META, etc.)
  lib/
    utils.ts              → Utility functions (cn, formatPrice, truncateAddress, etc.)
```

## Design System

**Color Palette:**
- Primary: Teal (`#14B8A6` / teal-500) — main action color
- Accent: Amber (`#F59E0B` / amber-500) — highlights, ratings
- Background: Warm white (`#FAFAF9`)
- Surface: Pure white (`#FFFFFF`)
- Text: Slate scale (`slate-900` to `slate-400`)
- Hero: Dark gradient (`slate-900` to `slate-800`) with teal/violet ambient effects

**Design Tokens:**
- Border radius: `rounded-xl` (12px) for cards, `rounded-2xl` (16px) for sections
- Shadows: Soft, warm-toned (`shadow-sm`, custom hover elevations)
- Animations: `fadeIn`, `fadeInUp`, `slideDown`, `scaleIn`, stagger children
- Glass effect: `.glass` class for frosted glass headers

**Typography:**
- Font: Geist Sans (system) + Geist Mono
- Sizes: Hero 4xl-7xl, Section headings 2xl-3xl, Body text sm-base
- Weights: Bold for headings, Semibold for labels, Medium for body

## Key Behaviors

### Wallet Connection
- Simulated flow (real integration planned)
- Click "Connect Wallet" → Modal → Choose provider → 1.5s simulation → Connected
- State persisted in localStorage
- Header shows truncated address when connected
- Dropdown menu for disconnect

### Agent Cards
- Every card links to `/agents/[id]` detail page
- Shows: icon, name, category badge, rating, description, tags, price, difficulty, usage count
- Hover: lift effect with shadow

### Search & Filtering
- Live search (200ms debounce)
- Category filter (pill buttons)
- Free-only toggle
- Client-side filtering on mock data

### Toast Notifications
- Success (green), Error (red), Info (teal)
- Auto-dismiss after 4 seconds
- Stacked in bottom-right

## API Contracts

### GET /api/agents
Query params: `q`, `category`, `free`, `difficulty`, `blockchain`, `sort`, `limit`, `offset`
Response: `{ agents: AIAgent[], stats: { total, page, totalPages, hasMore } }`

### GET /api/agents/:id
Response: `{ agent: AIAgent, related: AIAgent[], reviews: AgentReview[] }`

## Data Model (AIAgent)

```typescript
interface AIAgent {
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
  iconEmoji?: string;
  featured: boolean;
  verified?: boolean;
  difficulty: 'beginner' | 'intermediate' | 'advanced';
  blockchain: 'ethereum' | 'polygon' | 'base' | 'arbitrum';
  usageCount?: number;
  createdAt: Date;
  updatedAt: Date;
}
```

## Roadmap

### Done (Week 1-2 MVP):
- [x] Full UI with 43 real agents from the onchain ecosystem
- [x] All pages functional (home, categories, agents/[id], submit, how-it-works)
- [x] Search, filtering, sorting (rating/popular/newest/A-Z)
- [x] Pagination (12 agents per page)
- [x] Real MetaMask wallet connection via ethers.js
- [x] Real project data (AIXBT, Luna, Botto, Bankr, HeyAnon, ElizaOS, etc.)
- [x] Working website/demo links for real projects
- [x] Agent status badges (Live, Beta, Coming Soon)
- [x] 12 agent categories including Trading, Security, Data Analytics
- [x] API endpoints with full filtering
- [x] Responsive design, toast notifications, reviews
- [x] ERC-8004 context and ecosystem awareness

### Next Steps:
1. **Database** — Migrate from in-memory data to Supabase/PostgreSQL
2. **ERC-8004 Integration** — Read from on-chain Identity Registry as agents register
3. **Agent Submission Backend** — Real processing, email notifications, admin review
4. **User Accounts** — Email/password auth, bookmarks, review submission
5. **WalletConnect/Coinbase** — Expand wallet support beyond MetaMask
6. **Deploy** — Production on Vercel, analytics, SEO

## Important Notes for Future Agents

1. **Mock data is centralized** in `src/data/agents.ts` — do NOT duplicate agent data
2. **Tailwind v4** uses CSS-based config (`@theme` in globals.css), NOT `tailwind.config.js`
3. **Path alias** `@/*` maps to `./src/*` (configured in tsconfig.json)
4. **All pages are client-side** (`'use client'`) for interactivity
5. **Layout provides** WalletContext, ToastContext, Header, Footer — pages just render content
6. **The design avoids blue** intentionally — the primary color is teal/emerald, NOT blue
7. **No external UI library** — all components are custom-built with Tailwind
