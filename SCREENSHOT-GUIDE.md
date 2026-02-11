# Screenshot Guide - What to Look For

This guide explains what each screenshot shows and what to verify.

---

## 01-homepage.png (4402px tall)

**What to check:**
- ✅ Hero section at top with dark gradient background
- ✅ Title: "Discover AI Agents. Use Them Instantly."
- ✅ Teal gradient on "Use Them Instantly" text
- ✅ "Browse Agents" button (teal/emerald gradient)
- ✅ "How It Works" button (outlined)
- ✅ Stats bar with 3 metrics (agents, users, transactions)
- ✅ Search bar with category filters
- ✅ 12 agent cards in grid layout
- ✅ Each card shows: icon, name, category, rating, description, tags, price
- ✅ "Popular Categories" section with category pills
- ✅ CTA section at bottom
- ✅ Footer with links

**Color verification:**
- Primary buttons should be TEAL/EMERALD (NOT blue)
- Ratings should be AMBER/GOLD stars
- Background should be warm white (#FAFAF9)

---

## 06-nav-discover.png

**What to check:**
- ✅ Header with "OnChain AgentHub" logo
- ✅ Navigation: Discover, Categories, Submit Agent, How It Works
- ✅ "Connect Wallet" button in header
- ✅ Homepage content (same as 01-homepage.png)

**Verify:**
- URL should be `http://localhost:3000/`
- "Discover" link should be active/highlighted

---

## 06-nav-categories.png

**What to check:**
- ✅ Page title: "Browse Categories"
- ✅ Subtitle: "Explore AI agents organized by what they do..."
- ✅ Category cards in grid layout
- ✅ Each card shows:
  - Emoji icon
  - Category name (e.g., "DeFi", "Trading", "NFT")
  - Agent count badge (e.g., "3 agents")
  - Average rating
  - Free count
  - Mini agent preview (small icons)

**Verify:**
- URL should be `http://localhost:3000/categories`
- NO 404 error
- Categories should be clickable cards

---

## 06-nav-submit-agent.png

**What to check:**
- ✅ Page title: "Submit Your AI Agent"
- ✅ Multi-step form with step indicators
- ✅ Form fields visible
- ✅ Navigation buttons (Next, Back, Submit)

**Verify:**
- URL should be `http://localhost:3000/submit`
- NO 404 error
- Form should have multiple steps

---

## 06-nav-how-it-works.png

**What to check:**
- ✅ Page title: "How It Works"
- ✅ Step-by-step guide (numbered steps)
- ✅ FAQ section with collapsible questions
- ✅ Comparison table (OnChain AgentHub vs Others)

**Verify:**
- URL should be `http://localhost:3000/how-it-works`
- NO 404 error
- FAQ items should be toggleable

---

## 07-wallet-modal.png

**What to check:**
- ✅ Modal overlay (dark background)
- ✅ Modal title: "Connect Wallet"
- ✅ Three wallet options:
  1. MetaMask (with fox icon)
  2. WalletConnect (with logo)
  3. Coinbase Wallet (with logo)
- ✅ Each option is a clickable button
- ✅ Close button (X) in top-right corner

**Verify:**
- Modal should appear centered on screen
- Background should be dimmed
- Wallet options should be clearly visible

---

## 08-wallet-connected.png

**What to check:**
- ✅ Header shows connected wallet address
- ✅ Address is truncated (e.g., "0x1234...5678")
- ✅ "Connect Wallet" button replaced with address
- ✅ Dropdown arrow next to address (for disconnect)

**Verify:**
- Wallet address should start with "0x"
- Address should be clickable (shows dropdown)
- Rest of page should look normal

---

## 09-agent-detail.png

**What to check:**
- ✅ "Back to Agents" link at top
- ✅ Large agent icon (emoji or letter)
- ✅ Agent name as heading
- ✅ "Verified" badge (if applicable)
- ✅ Category badge with emoji
- ✅ Star rating with review count
- ✅ Difficulty indicator (beginner/intermediate/advanced)
- ✅ Full description paragraph
- ✅ Action card on right side:
  - Price (or "FREE")
  - "Try Demo" button (teal gradient)
  - "Visit Website" button (outlined)
- ✅ Details section:
  - Blockchain
  - Creator address
  - Usage count
  - Created date
- ✅ Tags section
- ✅ Reviews section with user reviews
- ✅ Related Agents section (may need to scroll)

**Verify:**
- URL should be `http://localhost:3000/agents/[id]` (e.g., `/agents/1`)
- NO 404 error
- All information should be readable

---

## 10-categories-page.png

**What to check:**
- ✅ Same as 06-nav-categories.png
- ✅ Category grid with all categories
- ✅ Each category card is interactive

**Verify:**
- Page should show all available categories
- Clicking a category should filter agents

---

## 12-submit-page.png

**What to check:**
- ✅ Same as 06-nav-submit-agent.png
- ✅ Form with multiple input fields
- ✅ Step indicators (Step 1, Step 2, Step 3, etc.)
- ✅ Navigation buttons

**Verify:**
- Form should be on Step 1 initially
- "Next" button should be visible

---

## 13-how-it-works.png

**What to check:**
- ✅ Hero section with title
- ✅ Numbered steps (1, 2, 3, 4)
- ✅ Each step has:
  - Icon
  - Title
  - Description
- ✅ FAQ section below
- ✅ FAQ items are collapsed (chevron icons)
- ✅ Comparison table at bottom

**Verify:**
- Steps should be clearly numbered
- FAQ section should be visible

---

## 14-faq-expanded.png

**What to check:**
- ✅ Same as 13-how-it-works.png
- ✅ One or more FAQ items are EXPANDED
- ✅ Expanded item shows full answer text
- ✅ Chevron icon points down (indicating expanded state)

**Verify:**
- At least one FAQ should be open
- Answer text should be visible
- Other FAQs should remain collapsed

---

## Color Scheme Checklist

Use these screenshots to verify the color scheme:

### ✅ Should be TEAL/EMERALD:
- Primary buttons ("Browse Agents", "Try Demo", "Connect Wallet")
- Gradient text ("Use Them Instantly")
- Category badges
- Links and hover states
- Active navigation items

### ✅ Should be AMBER/GOLD:
- Star ratings
- Featured badges
- Highlights

### ✅ Should be DARK/SLATE:
- Hero background (dark gradient)
- Text (slate-900 to slate-400)
- Borders (slate-200)

### ❌ Should NOT be BLUE:
- No primary buttons should be blue
- No links should be blue
- No badges should be blue

---

## Quick Visual Test

Open each screenshot and ask:

1. **Does it look professional?** ✅
2. **Is the color scheme teal (NOT blue)?** ✅
3. **Are all elements aligned properly?** ✅
4. **Is text readable?** ✅
5. **Do buttons look clickable?** ✅
6. **Are there any broken images?** ❌ (should be none)
7. **Are there any layout issues?** ❌ (should be none)
8. **Does it match the design system?** ✅

---

## Common Issues to Look For

### ❌ Red Flags:
- Blue colors anywhere (should be teal)
- 404 error pages
- Broken images (missing icons)
- Overlapping text
- Misaligned elements
- Missing buttons
- Empty sections

### ✅ Good Signs:
- Teal/emerald color scheme
- Clean, modern design
- Proper spacing
- Readable text
- Consistent styling
- All images load
- Smooth layouts

---

## Screenshot Dimensions

| Screenshot | Width | Height | Notes |
|------------|-------|--------|-------|
| 01-homepage.png | 1920px | 4402px | Full page scroll |
| 06-nav-discover.png | 1920px | ~4400px | Same as homepage |
| 06-nav-categories.png | 1920px | 1546px | Categories grid |
| 06-nav-submit-agent.png | 1920px | ~1200px | Form page |
| 06-nav-how-it-works.png | 1920px | ~2000px | How it works |
| 07-wallet-modal.png | 1920px | ~4400px | Modal overlay |
| 08-wallet-connected.png | 1920px | ~4400px | After connection |
| 09-agent-detail.png | 1920px | 1980px | Agent detail |
| 10-categories-page.png | 1920px | 1546px | Categories |
| 12-submit-page.png | 1920px | ~1200px | Submit form |
| 13-how-it-works.png | 1920px | ~2000px | How it works |
| 14-faq-expanded.png | 1920px | ~2200px | FAQ expanded |

All screenshots are 1920px wide (desktop viewport).

---

## How to View Screenshots

### On macOS:
```bash
open test-screenshots/01-homepage.png
```

### On Linux:
```bash
xdg-open test-screenshots/01-homepage.png
```

### On Windows:
```bash
start test-screenshots/01-homepage.png
```

### View all at once:
```bash
open test-screenshots/*.png
```

---

**Pro Tip:** Open all screenshots in your image viewer and flip through them quickly to spot any visual inconsistencies or issues.
