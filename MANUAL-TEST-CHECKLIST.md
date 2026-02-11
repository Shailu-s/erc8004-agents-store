# Manual Testing Checklist for OnChain AgentHub

**Test Date:** ___________  
**Tester:** ___________  
**URL:** http://localhost:3000

---

## ✅ 1. HOMEPAGE TESTING

### Hero Section
Visit: http://localhost:3000

- [ ] **Hero text "Discover AI Agents."** is clearly visible (white text with shadow)
  - Expected: White text with text-shadow, clearly readable
  - Location: Line 111-113 of app/page.tsx
  
- [ ] **"Use Them Instantly."** is in gradient text (teal/emerald gradient)
  - Expected: Gradient from teal to emerald, visible and vibrant
  - Location: Line 115 of app/page.tsx
  - CSS class: `gradient-text`

- [ ] **Badge shows correct count**: "58 AI agents from the real ecosystem"
  - Expected: Shows total agent count (58 agents in database)
  - Location: Line 106 of app/page.tsx

- [ ] **"Browse 58 Agents" button** scrolls to search section when clicked
  - Expected: Smooth scroll to `#search-section`
  - Location: Line 124-130 of app/page.tsx
  - Test: Click button, page should scroll down to search/filter area

### Agent Count & Display

- [ ] **MORE than 12 agents listed on page 1**
  - Expected: Exactly 12 agents on page 1 (pagination: 12 per page)
  - Total agents: 58
  - Location: Line 25 `AGENTS_PER_PAGE = 12`

- [ ] **Total of 58 agents in database**
  - Verify by checking all pages or stats
  - Source: src/data/agents.ts has 58 agents

### Sort Dropdown

- [ ] **Sort dropdown exists** in search section
  - Expected: Dropdown with 4 options
  - Location: Line 26-31 of app/page.tsx
  - Options: "Top Rated", "Most Used", "Newest", "A-Z"

- [ ] **Change sort to "Most Used"**
  - Expected: Agents reorder by `usageCount` (descending)
  - Top agent should be Luna (89,000 uses) or AIXBT (45,200 uses)
  - Location: Line 71 of app/page.tsx

- [ ] **Other sort options work**
  - "Top Rated": Sort by rating (descending)
  - "Newest": Sort by createdAt (newest first)
  - "A-Z": Sort alphabetically by name

### Pagination

- [ ] **Pagination controls exist** at bottom of agent list
  - Expected: Page numbers and prev/next buttons
  - Total pages: 5 (58 agents ÷ 12 per page = 4.83 → 5 pages)
  - Location: Line 86-90 of app/page.tsx

- [ ] **Click page 2**
  - Expected: Shows agents 13-24
  - URL should NOT change (client-side pagination)
  - Page indicator should highlight "2"

- [ ] **Navigate through all pages**
  - Page 1: Agents 1-12
  - Page 2: Agents 13-24
  - Page 3: Agents 25-36
  - Page 4: Agents 37-48
  - Page 5: Agents 49-58 (10 agents)

---

## ✅ 2. AGENT CARD TESTING (AIXBT)

### Click First Agent
- [ ] **Click on AIXBT agent card** (should be first or near top)
  - Agent ID: 1
  - Name: AIXBT
  - Icon: 🤖
  - Rating: 4.9
  - Price: $29.99

### Agent Detail Page

- [ ] **Page loads at /agents/1**
  - Expected URL: http://localhost:3000/agents/1
  - No 404 error

- [ ] **"Try Demo" button exists**
  - Expected: Button with text "Try Demo"
  - Location: Line 126-131 of app/agents/[id]/page.tsx
  - Should show toast: "Demo preview coming soon!"

- [ ] **"Visit Website" button exists**
  - Expected: Link button with external link icon
  - Location: Line 133-144 of app/agents/[id]/page.tsx

- [ ] **Website link is REAL** (https://aixbt.tech)
  - Expected: NOT fake like "example.com" or "#"
  - Actual: https://aixbt.tech (real website)
  - Source: Line 5 of src/data/agents.ts
  - Test: Click link, should open https://aixbt.tech in new tab

- [ ] **Demo URL is REAL** (https://x.com/aixbt_agent)
  - Expected: Links to X/Twitter profile
  - Actual: https://x.com/aixbt_agent
  - Source: Line 5 of src/data/agents.ts

- [ ] **Reviews section exists**
  - Expected: 3 reviews for AIXBT
  - Reviews from: CryptoTrader99, DeFiDan, whale_watcher
  - Location: Line 74-77 of src/data/agents.ts

- [ ] **All agent details displayed**
  - Name: AIXBT
  - Rating: 4.9 (3,420 reviews)
  - Category: Trading & DeFi
  - Price: $29.99/month
  - Difficulty: Intermediate
  - Blockchain: Base
  - Status: Live
  - Verified badge: Yes
  - Usage count: 45,200

---

## ✅ 3. CATEGORIES PAGE

### Navigate to Categories
- [ ] **Visit /categories**
  - URL: http://localhost:3000/categories
  - No 404 error

### Category Count

- [ ] **MORE than 9 categories displayed**
  - Expected: 12 categories total
  - Categories (from src/types/agent.ts line 71-84):
    1. Trading & DeFi 📈
    2. Social & Community 💬
    3. Content & Creative 🎨
    4. Marketing & Growth 📣
    5. Finance & Markets 💰
    6. Data & Research 🔍
    7. Productivity ⚡
    8. Education 🎓
    9. Developer Tools 💻
    10. Security 🛡️
    11. Entertainment 🎮
    12. Other 🔧

- [ ] **Each category shows**
  - Emoji icon
  - Category name
  - Agent count badge
  - Average rating
  - Free agent count

### Category Filtering

- [ ] **Click "Trading & DeFi" category**
  - Expected: Shows only trading agents
  - Should show 7 trading agents:
    1. AIXBT
    2. Bankr
    3. HeyAnon
    4. Yield Pilot
    5. Whale Tracker
    6. SwapRouter AI
    7. DeFi Sentinel
  - Source: Lines 4-11 of src/data/agents.ts

- [ ] **Category filter works**
  - Agents displayed should all have category: 'trading'
  - Page title should update to show category name
  - "Back to All Categories" button should appear

---

## ✅ 4. WALLET CONNECTION

### Open Wallet Modal
- [ ] **Click "Connect Wallet" button** in header
  - Expected: Modal appears with backdrop
  - Location: src/components/WalletModal.tsx

### Modal Content

- [ ] **Modal shows title**: "Connect Wallet"
  - Subtitle: "Connect your real wallet"
  - Location: Line 68-69 of WalletModal.tsx

- [ ] **MetaMask option shows "REAL" badge**
  - Expected: Green badge with text "REAL"
  - Description: "Connect with MetaMask browser extension"
  - Location: Line 114-118 of WalletModal.tsx
  - Badge color: emerald-100 bg, emerald-700 text

- [ ] **WalletConnect shows "SOON" badge**
  - Expected: Gray badge with text "SOON"
  - Description: "Coming soon — scan QR with mobile wallet"
  - Location: Line 119-123 of WalletModal.tsx
  - Badge color: slate-100 bg, slate-500 text

- [ ] **Coinbase Wallet shows "SOON" badge**
  - Expected: Gray badge with text "SOON"
  - Description: "Coming soon — connect with Coinbase Wallet"
  - Location: Line 119-123 of WalletModal.tsx

### MetaMask Detection

- [ ] **If MetaMask NOT installed**
  - Expected: "Install MetaMask" link appears at bottom
  - Link: https://metamask.io/download/
  - Opens in new tab
  - Location: Line 137-147 of WalletModal.tsx

- [ ] **If MetaMask IS installed**
  - Expected: MetaMask button is clickable
  - Click should trigger connection request
  - After connection: Shows success message with address

### Connection Flow

- [ ] **Click MetaMask (if installed)**
  - Expected: MetaMask popup appears
  - Request to connect account
  - After approval: Modal shows success state
  - Header updates to show truncated address

- [ ] **Click WalletConnect or Coinbase**
  - Expected: Nothing happens (disabled, coming soon)
  - Button should be slightly dimmed (opacity-75)

---

## ✅ 5. OTHER PAGES

### Submit Page
- [ ] **Visit /submit**
  - URL: http://localhost:3000/submit
  - Expected: Multi-step form loads
  - No 404 error
  - Should show form with step indicators

### How It Works Page
- [ ] **Visit /how-it-works**
  - URL: http://localhost:3000/how-it-works
  - Expected: Page loads with:
    - Step-by-step guide
    - FAQ section
    - Comparison table
  - No 404 error

---

## 🔍 ADDITIONAL CHECKS

### Search Functionality
- [ ] **Type in search bar**: "trading"
  - Expected: Filters to show only trading-related agents
  - Should show agents with "trading" in name, description, or tags

- [ ] **Clear search**
  - Expected: Shows all agents again

### Category Filter Pills
- [ ] **Click category pill** (e.g., "DeFi")
  - Expected: Filters agents by category
  - Pill should highlight/change color

- [ ] **Click "All" category**
  - Expected: Shows all agents (removes filter)

### Free Toggle
- [ ] **Toggle "Free Only" switch**
  - Expected: Shows only free agents
  - Free agents: Bankr, HeyAnon, Whale Tracker, SwapRouter AI, Luna, etc.

### Responsive Design
- [ ] **Test on mobile viewport** (375px width)
  - Hero text should be readable
  - Buttons should be stacked vertically
  - Agent cards should be single column

- [ ] **Test on tablet viewport** (768px width)
  - Agent cards should be 2 columns

- [ ] **Test on desktop viewport** (1920px width)
  - Agent cards should be 3 columns

---

## 🐛 ISSUES FOUND

### Critical Issues
_List any critical bugs that prevent core functionality_

1. ___________________________________________
2. ___________________________________________

### Major Issues
_List any major issues that significantly impact UX_

1. ___________________________________________
2. ___________________________________________

### Minor Issues
_List any minor issues or cosmetic problems_

1. ___________________________________________
2. ___________________________________________

---

## 📊 TEST SUMMARY

**Total Tests:** 50+  
**Tests Passed:** _____  
**Tests Failed:** _____  
**Pass Rate:** _____%

**Overall Status:** ⬜ PASS / ⬜ FAIL

**Notes:**
___________________________________________
___________________________________________
___________________________________________

---

## 🎯 EXPECTED RESULTS SUMMARY

Based on code analysis, here's what SHOULD work:

✅ **Homepage:**
- Hero text visible with gradient
- 58 agents total
- 12 agents per page
- 5 pages of pagination
- Sort dropdown with 4 options
- "Browse 58 Agents" button scrolls to search

✅ **AIXBT Agent:**
- Loads at /agents/1
- Real website: https://aixbt.tech
- Real demo: https://x.com/aixbt_agent
- 3 reviews displayed
- "Try Demo" and "Visit Website" buttons exist

✅ **Categories:**
- 12 categories total (not 9)
- Trading & DeFi has 7 agents
- Category filtering works

✅ **Wallet:**
- MetaMask shows "REAL" badge
- WalletConnect shows "SOON" badge
- Coinbase shows "SOON" badge
- "Install MetaMask" link if not installed

✅ **Other Pages:**
- /submit loads (no 404)
- /how-it-works loads (no 404)

---

**Tester Signature:** ___________  
**Date Completed:** ___________
