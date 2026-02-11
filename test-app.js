const { chromium } = require('@playwright/test');
const fs = require('fs');
const path = require('path');

// Create screenshots directory
const screenshotsDir = path.join(__dirname, 'test-screenshots');
if (!fs.existsSync(screenshotsDir)) {
  fs.mkdirSync(screenshotsDir);
}

const baseUrl = 'http://localhost:3000';
const results = [];

function log(message, type = 'info') {
  const timestamp = new Date().toISOString();
  const prefix = type === 'error' ? '❌' : type === 'success' ? '✅' : 'ℹ️';
  console.log(`${prefix} [${timestamp}] ${message}`);
  results.push({ timestamp, type, message });
}

async function wait(ms) {
  return new Promise(resolve => setTimeout(resolve, ms));
}

async function testHomepage(page) {
  log('=== TESTING HOMEPAGE ===');
  
  try {
    await page.goto(baseUrl, { waitUntil: 'networkidle' });
    await page.screenshot({ path: path.join(screenshotsDir, '01-homepage.png'), fullPage: true });
    log('Homepage loaded successfully', 'success');

    // Check hero section
    const heroTitle = await page.locator('h1').first().textContent();
    log(`Hero title: "${heroTitle}"`);
    
    // Check for teal/dark theme (NOT blue)
    const heroSection = await page.locator('section').first();
    const bgColor = await heroSection.evaluate(el => window.getComputedStyle(el).backgroundColor);
    log(`Hero background color: ${bgColor}`);
    
    // Check Browse Agents button
    const browseBtn = await page.getByRole('button', { name: /browse agents/i }).first();
    if (browseBtn) {
      log('Browse Agents button found', 'success');
      await browseBtn.click();
      await wait(1000);
      await page.screenshot({ path: path.join(screenshotsDir, '02-after-browse-click.png'), fullPage: true });
      log('Browse Agents button clicked (should scroll to search)', 'success');
    } else {
      log('Browse Agents button NOT found', 'error');
    }

    // Check How It Works button
    await page.goto(baseUrl); // Reset
    const howItWorksBtn = await page.getByRole('link', { name: /how it works/i }).first();
    if (howItWorksBtn) {
      log('How It Works button found', 'success');
    } else {
      log('How It Works button NOT found', 'error');
    }

    // Check stats bar
    const statsText = await page.getByText(/active agents|total users|transactions/i).count();
    if (statsText > 0) {
      log(`Stats bar found with ${statsText} stat items`, 'success');
    } else {
      log('Stats bar NOT found', 'error');
    }

    // Count agent cards
    const agentCards = await page.locator('[class*="agent"]').count();
    log(`Found ${agentCards} elements with 'agent' in class name`);

    // Test search functionality
    const searchInput = await page.locator('input[type="text"]').first();
    if (searchInput) {
      await searchInput.fill('code');
      await wait(500); // Debounce
      await page.screenshot({ path: path.join(screenshotsDir, '03-search-code.png'), fullPage: true });
      log('Search test: typed "code"', 'success');
    } else {
      log('Search input NOT found', 'error');
    }

    // Test category filter
    await page.goto(baseUrl); // Reset
    await wait(1000);
    const categoryButtons = await page.getByRole('button').filter({ hasText: /DeFi|Trading|NFT|Gaming/i }).count();
    if (categoryButtons > 0) {
      log(`Found ${categoryButtons} category filter buttons`, 'success');
      const firstCategory = await page.getByRole('button').filter({ hasText: /DeFi|Trading|NFT|Gaming/i }).first();
      await firstCategory.click();
      await wait(500);
      await page.screenshot({ path: path.join(screenshotsDir, '04-category-filter.png'), fullPage: true });
      log('Category filter clicked', 'success');
    } else {
      log('Category filter buttons NOT found', 'error');
    }

    // Check CTA section
    await page.goto(baseUrl);
    await page.evaluate(() => window.scrollTo(0, document.body.scrollHeight));
    await wait(500);
    await page.screenshot({ path: path.join(screenshotsDir, '05-cta-section.png'), fullPage: true });
    log('CTA section screenshot taken', 'success');

  } catch (error) {
    log(`Homepage test error: ${error.message}`, 'error');
  }
}

async function testHeaderNavigation(page) {
  log('\n=== TESTING HEADER NAVIGATION ===');
  
  const navLinks = [
    { name: 'Discover', path: '/' },
    { name: 'Categories', path: '/categories' },
    { name: 'Submit Agent', path: '/submit' },
    { name: 'How It Works', path: '/how-it-works' }
  ];

  for (const link of navLinks) {
    try {
      await page.goto(baseUrl);
      await wait(500);
      
      const navLink = await page.getByRole('link', { name: new RegExp(link.name, 'i') }).first();
      if (navLink) {
        await navLink.click();
        await wait(1000);
        
        const currentUrl = page.url();
        const expectedUrl = `${baseUrl}${link.path}`;
        
        if (currentUrl === expectedUrl || currentUrl.startsWith(expectedUrl)) {
          log(`✅ "${link.name}" → ${link.path} works`, 'success');
          await page.screenshot({ 
            path: path.join(screenshotsDir, `06-nav-${link.name.toLowerCase().replace(/\s+/g, '-')}.png`), 
            fullPage: true 
          });
        } else {
          log(`❌ "${link.name}" → Expected ${expectedUrl}, got ${currentUrl}`, 'error');
        }
      } else {
        log(`❌ "${link.name}" link NOT found in header`, 'error');
      }
    } catch (error) {
      log(`Navigation test error for "${link.name}": ${error.message}`, 'error');
    }
  }
}

async function testWalletConnection(page) {
  log('\n=== TESTING WALLET CONNECTION ===');
  
  try {
    await page.goto(baseUrl);
    await wait(1000);

    // Find Connect Wallet button
    const connectBtn = await page.getByRole('button', { name: /connect wallet/i }).first();
    if (!connectBtn) {
      log('Connect Wallet button NOT found', 'error');
      return;
    }

    log('Connect Wallet button found', 'success');
    await connectBtn.click();
    await wait(500);
    await page.screenshot({ path: path.join(screenshotsDir, '07-wallet-modal.png'), fullPage: true });

    // Check for wallet options
    const metamaskBtn = await page.getByText(/metamask/i).count();
    const walletConnectBtn = await page.getByText(/walletconnect/i).count();
    const coinbaseBtn = await page.getByText(/coinbase/i).count();

    if (metamaskBtn > 0 && walletConnectBtn > 0 && coinbaseBtn > 0) {
      log('All wallet options found (MetaMask, WalletConnect, Coinbase)', 'success');
      
      // Click MetaMask
      await page.getByText(/metamask/i).first().click();
      await wait(2000); // Wait for simulation
      await page.screenshot({ path: path.join(screenshotsDir, '08-wallet-connected.png'), fullPage: true });
      
      // Check if address is shown in header
      const headerText = await page.locator('header').textContent();
      if (headerText.includes('0x') || headerText.toLowerCase().includes('disconnect')) {
        log('Wallet connected - address shown in header', 'success');
      } else {
        log('Wallet connection may have failed - no address in header', 'error');
      }
    } else {
      log('Not all wallet options found', 'error');
    }

  } catch (error) {
    log(`Wallet connection test error: ${error.message}`, 'error');
  }
}

async function testAgentCard(page) {
  log('\n=== TESTING AGENT CARD CLICK ===');
  
  try {
    await page.goto(baseUrl);
    await wait(1000);

    // Find and click first agent card
    const agentCard = await page.locator('a[href*="/agents/"]').first();
    if (!agentCard) {
      log('No agent cards found', 'error');
      return;
    }

    const href = await agentCard.getAttribute('href');
    log(`Found agent card with href: ${href}`, 'success');
    
    await agentCard.click();
    await wait(1000);
    
    const currentUrl = page.url();
    if (currentUrl.includes('/agents/')) {
      log(`Agent detail page loaded: ${currentUrl}`, 'success');
      await page.screenshot({ path: path.join(screenshotsDir, '09-agent-detail.png'), fullPage: true });
      
      // Check for key elements on detail page
      const hasReviews = await page.getByText(/review/i).count() > 0;
      const hasRelated = await page.getByText(/related|similar/i).count() > 0;
      const hasPricing = await page.getByText(/price|free/i).count() > 0;
      
      log(`Agent detail page has reviews: ${hasReviews}`, hasReviews ? 'success' : 'error');
      log(`Agent detail page has related agents: ${hasRelated}`, hasRelated ? 'success' : 'error');
      log(`Agent detail page has pricing info: ${hasPricing}`, hasPricing ? 'success' : 'error');
    } else {
      log(`Agent card click failed - URL is ${currentUrl}`, 'error');
    }

  } catch (error) {
    log(`Agent card test error: ${error.message}`, 'error');
  }
}

async function testCategoriesPage(page) {
  log('\n=== TESTING CATEGORIES PAGE ===');
  
  try {
    await page.goto(`${baseUrl}/categories`);
    await wait(1000);
    
    const currentUrl = page.url();
    if (currentUrl.includes('/categories')) {
      log('Categories page loaded successfully', 'success');
      await page.screenshot({ path: path.join(screenshotsDir, '10-categories-page.png'), fullPage: true });
      
      // Check for category elements
      const categoryCount = await page.getByText(/DeFi|Trading|NFT|Gaming|Analytics/i).count();
      log(`Found ${categoryCount} category mentions`, 'success');
      
      // Try clicking a category
      const categoryLink = await page.locator('a, button').filter({ hasText: /DeFi|Trading/i }).first();
      if (categoryLink) {
        await categoryLink.click();
        await wait(500);
        await page.screenshot({ path: path.join(screenshotsDir, '11-category-filtered.png'), fullPage: true });
        log('Category click worked', 'success');
      }
    } else {
      log(`Categories page failed - got 404 or redirect to ${currentUrl}`, 'error');
    }

  } catch (error) {
    log(`Categories page test error: ${error.message}`, 'error');
  }
}

async function testSubmitPage(page) {
  log('\n=== TESTING SUBMIT PAGE ===');
  
  try {
    await page.goto(`${baseUrl}/submit`);
    await wait(1000);
    
    const currentUrl = page.url();
    if (currentUrl.includes('/submit')) {
      log('Submit page loaded successfully', 'success');
      await page.screenshot({ path: path.join(screenshotsDir, '12-submit-page.png'), fullPage: true });
      
      // Check for form elements
      const hasInputs = await page.locator('input').count();
      const hasButtons = await page.locator('button').count();
      log(`Submit page has ${hasInputs} inputs and ${hasButtons} buttons`, 'success');
      
      // Try to find step indicators
      const hasSteps = await page.getByText(/step|1|2|3/i).count() > 0;
      log(`Multi-step form indicators found: ${hasSteps}`, hasSteps ? 'success' : 'info');
    } else {
      log(`Submit page failed - got 404 or redirect to ${currentUrl}`, 'error');
    }

  } catch (error) {
    log(`Submit page test error: ${error.message}`, 'error');
  }
}

async function testHowItWorksPage(page) {
  log('\n=== TESTING HOW IT WORKS PAGE ===');
  
  try {
    await page.goto(`${baseUrl}/how-it-works`);
    await wait(1000);
    
    const currentUrl = page.url();
    if (currentUrl.includes('/how-it-works')) {
      log('How It Works page loaded successfully', 'success');
      await page.screenshot({ path: path.join(screenshotsDir, '13-how-it-works.png'), fullPage: true });
      
      // Check for FAQ toggles
      const faqCount = await page.getByText(/faq|question|answer/i).count();
      log(`Found ${faqCount} FAQ-related elements`, 'success');
      
      // Try clicking an FAQ toggle
      const faqButton = await page.locator('button').filter({ hasText: /how|what|why/i }).first();
      if (faqButton) {
        await faqButton.click();
        await wait(500);
        await page.screenshot({ path: path.join(screenshotsDir, '14-faq-expanded.png'), fullPage: true });
        log('FAQ toggle clicked', 'success');
      }
      
      // Check for comparison table
      const hasTable = await page.locator('table').count() > 0;
      log(`Comparison table found: ${hasTable}`, hasTable ? 'success' : 'info');
    } else {
      log(`How It Works page failed - got 404 or redirect to ${currentUrl}`, 'error');
    }

  } catch (error) {
    log(`How It Works page test error: ${error.message}`, 'error');
  }
}

async function testAPI() {
  log('\n=== TESTING API ENDPOINT ===');
  
  try {
    const response = await fetch(`${baseUrl}/api/agents`);
    const data = await response.json();
    
    if (response.ok && data.agents && Array.isArray(data.agents)) {
      log(`API endpoint works - returned ${data.agents.length} agents`, 'success');
      log(`API stats: ${JSON.stringify(data.stats || {})}`, 'info');
    } else {
      log('API endpoint returned unexpected format', 'error');
    }
  } catch (error) {
    log(`API test error: ${error.message}`, 'error');
  }
}

async function runAllTests() {
  const browser = await chromium.launch({ 
    headless: true,
    args: ['--no-sandbox', '--disable-setuid-sandbox']
  });
  
  const context = await browser.newContext({
    viewport: { width: 1920, height: 1080 }
  });
  
  const page = await context.newPage();

  try {
    await testHomepage(page);
    await testHeaderNavigation(page);
    await testWalletConnection(page);
    await testAgentCard(page);
    await testCategoriesPage(page);
    await testSubmitPage(page);
    await testHowItWorksPage(page);
    await testAPI();

    // Generate summary
    log('\n=== TEST SUMMARY ===');
    const successCount = results.filter(r => r.type === 'success').length;
    const errorCount = results.filter(r => r.type === 'error').length;
    const totalTests = successCount + errorCount;
    
    log(`Total tests: ${totalTests}`);
    log(`Passed: ${successCount}`, 'success');
    log(`Failed: ${errorCount}`, errorCount > 0 ? 'error' : 'success');
    log(`Success rate: ${((successCount / totalTests) * 100).toFixed(1)}%`);
    
    // Save results to file
    fs.writeFileSync(
      path.join(__dirname, 'test-results.json'),
      JSON.stringify(results, null, 2)
    );
    log('\nResults saved to test-results.json');
    log(`Screenshots saved to ${screenshotsDir}`);

  } catch (error) {
    log(`Fatal error: ${error.message}`, 'error');
  } finally {
    await browser.close();
  }
}

runAllTests().catch(console.error);
