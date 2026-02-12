# ERC-8004 Agents Store — Project Context

Context for contributors and AI assistants working on this repo.

## Vision

Consumer-facing marketplace for ERC-8004 on-chain AI agents: **discover by task, run in-browser, trust via reviews and on-chain verification.** Target users are people who want to use AI agents without blockchain expertise.

## Tech Stack

| Layer | Technology |
|-------|------------|
| Framework | Next.js 16 (App Router), TypeScript |
| Styling | Tailwind CSS v4 (`@theme` in globals.css) |
| Icons | Lucide React |
| Blockchain | ethers.js, Alchemy RPC, WalletConnect |
| Data | SQLite (better-sqlite3), `src/lib/db.ts` |
| Run Agent | Tokamak AI gateway (Qwen/DeepSeek), OpenAI-compatible API |
| State | React Context (Wallet, Toast, Bookmark) |

## Project Structure

```
app/
  layout.tsx, page.tsx, globals.css
  agents/[id]/page.tsx   → Agent detail (Run Agent, reviews, on-chain badge)
  explorer/page.tsx      → On-chain explorer
  bookmarks/page.tsx     → User bookmarks + tried (wallet-gated)
  submit/, how-it-works/
  api/agents, api/run-agent, api/onchain, api/reviews, api/bookmarks, api/submit
src/
  components/   → AgentCard, SearchBar, Header, Footer, RunAgentWidget, WalletModal
  context/      → WalletContext, ToastContext, BookmarkContext
  lib/          → blockchain.ts, db.ts, storage.ts, utils.ts
  data/agents.ts → Curated 65+ agents
  types/agent.ts → AIAgent, AgentCapability, CATEGORY_META, TASK_CAPABILITY_META
```

## Design System

- **Primary:** Teal/emerald (actions, links)
- **Accents:** Amber (ratings), violet (secondary)
- **No blue** as primary (intentional)
- **Hero:** Light background with dark text for readability
- **Tokens:** `rounded-xl` / `rounded-2xl`, `.glass` for header

## Key Behaviors

- **Wallet:** MetaMask + WalletConnect (real); state in localStorage; balance + chain in header.
- **Run Agent:** POST `/api/run-agent` with `agentId` + `prompt`; Tokamak returns result; widget shows suggested tasks by `agent.capabilities`.
- **Reviews:** Stored in SQLite; GET/POST via `/api/reviews`; submit form on agent page when wallet connected.
- **On-chain:** `/api/onchain` reads Alchemy RPC (block, gas, contract verification, ERC-20/721); explorer page and “On-chain verified” badge use it.

## Data Model (high level)

- **AIAgent:** id, name, description, category, tags, capabilities[], contractAddress, blockchain, demoUrl, website, rating, reviewCount, etc.
- **AgentCapability:** `smart-contract` | `audit` | `summarize` | `trading-signals` | `content` | `research` | `code-help` | `defi` (for task-first discovery).
- **Reviews, bookmarks, submissions:** in SQLite; see `src/lib/db.ts`.

## Notes for Contributors

1. **Agent data** is in `src/data/agents.ts` only — do not duplicate.
2. **Tailwind v4** uses `@theme` in `app/globals.css`, not `tailwind.config.js`.
3. **Path alias** `@/*` → `./src/*` (tsconfig).
4. **Env:** Copy `.env.example` to `.env.local`; never commit `.env.local`.
5. **SQLite** runs server-side only; `data/*.db` is gitignored.
6. **Run Agent** requires `TOKAMAK_AI_*` in env; app works without it but Run Agent will return 503.
