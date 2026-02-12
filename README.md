# ERC-8004 Agents Store

**Discover AI agents. Pick a task. Run them here.** A consumer-facing marketplace for the [ERC-8004](https://eips.ethereum.org/EIPS/eip-8004) on-chain AI agent ecosystem — with task-first discovery, in-browser execution, and on-chain verification.

---

## 🚀 Flagship features

### 1. **Run agents in-browser**
- On every agent page: describe a task → the agent runs it **on our stack** (no redirect).
- Powered by an AI gateway (e.g. Tokamak with Qwen/DeepSeek); responses stream back into the app.
- **Suggested tasks** per agent (e.g. “Write a simple ERC20 contract”, “Audit this contract”) so users can one-click try real workflows.

### 2. **Task-first discovery**
- **“What do you need?”** — filter 65+ agents by task: *Write smart contract*, *Audit contract*, *Summarize document*, *Trading signals*, *Content/copy*, *Research*, *Code help*, *DeFi*.
- Each agent has capabilities; the homepage and search are built so users find the right agent by outcome, not by keyword only.

### 3. **On-chain intelligence**
- **Explorer** (`/explorer`): live Ethereum mainnet data — block height, gas price, ERC-8004 registry status.
- Agent contracts are **verified on-chain** (deployed code + ERC-20/721 reads via Alchemy RPC); verified agents get an **“On-chain verified”** badge on their detail page.
- Token data (symbol, supply) is read from the chain where available.

### 4. **Real persistence and trust**
- **SQLite** backend for bookmarks, reviews, submissions, and on-chain cache (designed to swap to Postgres/Supabase later).
- **Reviews** — submit and read reviews per agent; stored in DB and shown on the agent page.
- **Wallet connect** (MetaMask + WalletConnect): connect once, bookmark agents, track “tried” agents, optional gating for reviews.

### 5. **ERC-8004–aligned**
- Agent metadata and capabilities follow an AgentURI-style model (task types, categories).
- Links to the ERC-8004 Identity Registry and per-agent explorer (Etherscan/BaseScan, etc.).
- Built to grow with the standard (reputation, validation, TEE oracles) as the ecosystem evolves.

---

## 🛠 Tech stack

| Layer | Choice |
|-------|--------|
| Framework | Next.js 16 (App Router), TypeScript |
| UI | Tailwind CSS v4, Lucide icons |
| Blockchain | ethers.js, Alchemy RPC, WalletConnect |
| Data | SQLite (better-sqlite3), optional Supabase later |
| AI (Run Agent) | Tokamak AI gateway (Qwen / DeepSeek) — configurable |
| State | React Context (wallet, toasts, bookmarks) |

---

## 📁 Project structure

```
app/
  page.tsx              # Home: hero, “What do you need?”, search, agents grid
  agents/[id]/page.tsx  # Agent detail: Run Agent widget, reviews, on-chain badge
  explorer/page.tsx     # On-chain explorer (block height, verified agents)
  bookmarks/page.tsx    # User bookmarks + tried agents (wallet-gated)
  submit/page.tsx       # Agent submission form
  how-it-works/page.tsx # How it works + FAQ
  api/
    agents/             # List + single agent
    run-agent/          # POST: run agent (Tokamak)
    onchain/            # GET: chain status + verified contracts
    reviews/             # GET/POST reviews (SQLite)
    bookmarks/           # Bookmarks CRUD
    submit/              # Submission intake

src/
  components/           # AgentCard, SearchBar, Header, RunAgentWidget, etc.
  context/              # Wallet, Toast, Bookmark
  lib/
    blockchain.ts       # On-chain verification (Alchemy)
    db.ts               # SQLite layer
    storage.ts          # Client storage (bookmarks/tried fallback)
    utils.ts
  data/agents.ts       # Curated agent list (65+)
  types/agent.ts       # AIAgent, capabilities, ERC-8004 helpers
```

---

## 🏃 Quick start

```bash
git clone https://github.com/Shailu-s/erc8004-agents-store.git
cd erc8004-agents-store
npm install
cp .env.example .env.local   # Edit with your keys (see below)
npm run dev
```

Open **http://localhost:3000**.

### Environment (optional but recommended)

Copy `.env.example` to `.env.local` and set:

- **Run Agent in-browser:** `TOKAMAK_AI_BASE_URL`, `TOKAMAK_AI_API_KEY`, `TOKAMAK_AI_MODEL` (e.g. `deepseek-chat`).
- **On-chain data:** `ALCHEMY_RPC` (or `NEXT_PUBLIC_ALCHEMY_RPC`) for Ethereum mainnet.
- **WalletConnect:** `NEXT_PUBLIC_WALLETCONNECT_PROJECT_ID` from [WalletConnect Cloud](https://cloud.walletconnect.com).

Without these, the app still runs: discovery, agent pages, and explorer work; “Run Agent” will return a config error until the AI gateway is set.

---

## 📜 Scripts

| Command | Purpose |
|--------|--------|
| `npm run dev` | Local dev server |
| `npm run build` | Production build |
| `npm run start` | Run production build |

---

## 🎯 Who this is for

- **Users** — Find an agent by task, run it in-browser, read reviews, see on-chain verification.
- **Recruiters / reviewers** — Full-stack Next.js app with blockchain (ERC-8004, ethers, RPC), SQLite, and AI integration (Run Agent); clear structure and flagship features documented above.
- **Contributors** — See `AGENTS.md` for project context, design system, and extension points.

---

## 📄 License

MIT.
