// browser_session.js
// module: puppeteer wrapper for browser automation
// purpose: manage browser lifecycle and page navigation

const puppeteer = require('puppeteer');

// launch_browser: start browser instance
async function launch_browser(headless = true) {
  try {
    const browser = await puppeteer.launch({
      headless: headless ? 'new' : false,
      args: ['--no-sandbox', '--disable-setuid-sandbox']
    });
    return browser;
  } catch (error) {
    throw new Error(`failed to launch browser: ${error.message}`);
  }
}

// create_page: create new page in browser
async function create_page(browser) {
  try {
    const page = await browser.newPage();
    await page.setViewport({ width: 1280, height: 800 });
    return page;
  } catch (error) {
    throw new Error(`failed to create page: ${error.message}`);
  }
}

// navigate_to: navigate page to url with timeout
async function navigate_to(page, url, timeout = 30000) {
  try {
    await page.goto(url, { 
      waitUntil: 'networkidle2',
      timeout: timeout 
    });
    return true;
  } catch (error) {
    throw new Error(`navigation failed: ${error.message}`);
  }
}

// close_browser: cleanup browser instance
async function close_browser(browser) {
  try {
    await browser.close();
  } catch (error) {
    throw new Error(`failed to close browser: ${error.message}`);
  }
}

module.exports = {
  launch_browser,
  create_page,
  navigate_to,
  close_browser
};
