# Screenshot Instructions for Testing

## 📸 Required Screenshots

Please take the following screenshots while testing:

---

### 1. Homepage Hero Section

**URL:** http://localhost:3000  
**Scroll Position:** Top of page  
**Filename:** `01-homepage-hero.png`

**What to capture:**
- Full hero section with dark gradient background
- "Discover AI Agents." text (should be white and clearly visible)
- "Use Them Instantly." text (should be teal/emerald gradient)
- "Browse 58 Agents" button (teal gradient)
- "How It Works" button (outlined)
- Badge showing "58 AI agents from the real ecosystem"

**Verification:**
- [ ] Hero text is readable (not invisible or hard to read)
- [ ] Gradient text is vibrant and visible
- [ ] Buttons are clearly visible
- [ ] Background has teal/violet ambient glow effects

---

### 2. Homepage with Sort Dropdown

**URL:** http://localhost:3000  
**Scroll Position:** Search section  
**Filename:** `02-homepage-sort-dropdown.png`

**What to capture:**
- Search bar
- Sort dropdown (click to open it)
- Category filter pills
- First 12 agent cards

**Verification:**
- [ ] Sort dropdown shows 4 options: "Top Rated", "Most Used", "Newest", "A-Z"
- [ ] Agent cards are displayed in grid (3 columns on desktop)
- [ ] Each card shows agent icon, name, rating, price

---

### 3. Homepage with "Most Used" Sort

**URL:** http://localhost:3000  
**Action:** Select "Most Used" from sort dropdown  
**Filename:** `03-homepage-most-used-sort.png`

**What to capture:**
- Agent cards after sorting by "Most Used"
- First card should be Luna (89,000 uses) or AIXBT (45,200 uses)

**Verification:**
- [ ] Agents are reordered by usage count
- [ ] Top agents have highest usage numbers

---

### 4. Homepage Pagination

**URL:** http://localhost:3000  
**Scroll Position:** Bottom of agent list  
**Filename:** `04-homepage-pagination.png`

**What to capture:**
- Pagination controls at bottom
- Page numbers (should show 1, 2, 3, 4, 5)
- Previous/Next buttons

**Verification:**
- [ ] Pagination shows 5 pages total
- [ ] Current page is highlighted
- [ ] Prev/Next buttons are visible

---

### 5. Homepage Page 2

**URL:** http://localhost:3000  
**Action:** Click page 2 in pagination  
**Filename:** `05-homepage-page-2.png`

**What to capture:**
- Agent cards on page 2 (agents 13-24)
- Pagination with page 2 highlighted

**Verification:**
- [ ] Different agents are shown (not the same as page 1)
- [ ] Page 2 is highlighted in pagination
- [ ] 12 agents are displayed

---

### 6. AIXBT Agent Detail Page

**URL:** http://localhost:3000/agents/1  
**Action:** Click on AIXBT agent card  
**Filename:** `06-aixbt-detail-page.png`

**What to capture:**
- Full agent detail page (may need full-page screenshot)
- Agent icon (🤖)
- Agent name: AIXBT
- Rating: 4.9 (3,420 reviews)
- "Try Demo" button
- "Visit Website" button
- Website link: https://aixbt.tech
- Reviews section

**Verification:**
- [ ] Page loads at /agents/1 (check URL)
- [ ] "Try Demo" button exists
- [ ] "Visit Website" button exists and shows https://aixbt.tech
- [ ] Reviews are displayed (3 reviews)
- [ ] All agent details are visible

---

### 7. AIXBT Website Link

**URL:** http://localhost:3000/agents/1  
**Action:** Hover over "Visit Website" button  
**Filename:** `07-aixbt-website-link.png`

**What to capture:**
- "Visit Website" button with hover state
- URL should be visible (https://aixbt.tech)

**Verification:**
- [ ] Link is NOT fake (not example.com or #)
- [ ] Link is https://aixbt.tech (REAL website)

---

### 8. Categories Page

**URL:** http://localhost:3000/categories  
**Filename:** `08-categories-page.png`

**What to capture:**
- All category cards in grid layout
- Each category should show:
  - Emoji icon
  - Category name
  - Agent count badge
  - Average rating
  - Free count

**Verification:**
- [ ] MORE than 9 categories are shown (should be 12)
- [ ] Categories include: Trading & DeFi, Security, Data & Research
- [ ] Each category card is clickable

---

### 9. Trading & DeFi Category

**URL:** http://localhost:3000/categories  
**Action:** Click "Trading & DeFi" category card  
**Filename:** `09-trading-defi-category.png`

**What to capture:**
- Filtered view showing only Trading & DeFi agents
- Should show 7 agents: AIXBT, Bankr, HeyAnon, Yield Pilot, Whale Tracker, SwapRouter AI, DeFi Sentinel

**Verification:**
- [ ] Only trading agents are shown (7 total)
- [ ] Page title updates to "Trading & DeFi"
- [ ] "Back to All Categories" button appears

---

### 10. Wallet Connection Modal

**URL:** http://localhost:3000  
**Action:** Click "Connect Wallet" button in header  
**Filename:** `10-wallet-modal.png`

**What to capture:**
- Wallet connection modal
- Three wallet options:
  1. MetaMask with "REAL" badge
  2. WalletConnect with "SOON" badge
  3. Coinbase Wallet with "SOON" badge

**Verification:**
- [ ] Modal appears with backdrop
- [ ] MetaMask shows green "REAL" badge
- [ ] WalletConnect shows gray "SOON" badge
- [ ] Coinbase Wallet shows gray "SOON" badge
- [ ] "Install MetaMask" link appears if MetaMask not installed

---

### 11. MetaMask Connection (if installed)

**URL:** http://localhost:3000  
**Action:** Click MetaMask option in modal  
**Filename:** `11-metamask-connection.png`

**What to capture:**
- MetaMask popup requesting connection
- OR success message if already connected

**Verification:**
- [ ] MetaMask popup appears
- [ ] Connection request is shown
- [ ] After approval, success message appears in modal

---

### 12. Submit Page

**URL:** http://localhost:3000/submit  
**Filename:** `12-submit-page.png`

**What to capture:**
- Multi-step form
- Step indicators
- Form fields

**Verification:**
- [ ] Page loads (no 404 error)
- [ ] Multi-step form is visible
- [ ] Step indicators show current step

---

### 13. How It Works Page

**URL:** http://localhost:3000/how-it-works  
**Filename:** `13-how-it-works-page.png`

**What to capture:**
- Step-by-step guide
- FAQ section
- Comparison table

**Verification:**
- [ ] Page loads (no 404 error)
- [ ] Steps are numbered and visible
- [ ] FAQ section with toggles
- [ ] Comparison table at bottom

---

## 📋 Screenshot Checklist

After taking all screenshots, verify:

- [ ] All 13 screenshots captured
- [ ] Screenshots are clear and readable
- [ ] URLs are visible in browser address bar
- [ ] No personal information visible
- [ ] Screenshots show expected content

---

## 🚀 Quick Screenshot Commands

### Using macOS Screenshot Tool:
```bash
# Full page screenshot
Cmd + Shift + 3

# Selected area
Cmd + Shift + 4

# Window screenshot
Cmd + Shift + 4, then press Space
```

### Using Browser DevTools:
1. Open DevTools (F12)
2. Open Command Palette (Cmd+Shift+P on Mac, Ctrl+Shift+P on Windows)
3. Type "screenshot"
4. Select "Capture full size screenshot"

---

## 📁 Save Screenshots To:

Save all screenshots to:
```
onchain-ai-agents-marketplace/manual-test-screenshots/
```

Create the folder if it doesn't exist:
```bash
mkdir -p manual-test-screenshots
```

---

## 📊 After Screenshots

1. Review all screenshots against the verification checklists
2. Note any issues found in `MANUAL-TEST-CHECKLIST.md`
3. Compare screenshots to expected behavior in `CODE-ANALYSIS-TEST-REPORT.md`
4. Report findings

---

**Happy Testing! 🎉**
