// test_browser_session.js
// module: test browser_session functionality
// purpose: verify browser launch, page creation, navigation, cleanup

const browser_session = require('../src/browser_session');

console.log('=== testing browser_session.js ===\n');

async function run_tests() {
  let browser = null;
  let page = null;

  // test 1: launch_browser (headless)
  console.log('test 1: launch_browser (headless mode)');
  try {
    browser = await browser_session.launch_browser(true);
    if (browser) {
      console.log('✓ pass: browser launched successfully');
    } else {
      console.log('✗ fail: browser is null');
    }
  } catch (error) {
    console.log('✗ fail:', error.message);
    return;
  }
  console.log('');

  // test 2: create_page
  console.log('test 2: create_page');
  try {
    page = await browser_session.create_page(browser);
    if (page) {
      console.log('✓ pass: page created successfully');
    } else {
      console.log('✗ fail: page is null');
    }
  } catch (error) {
    console.log('✗ fail:', error.message);
    await browser_session.close_browser(browser);
    return;
  }
  console.log('');

  // test 3: navigate_to (example.com)
  console.log('test 3: navigate_to (example.com)');
  try {
    await browser_session.navigate_to(page, 'https://example.com');
    const url = page.url();
    if (url.includes('example.com')) {
      console.log('✓ pass: navigated to example.com');
    } else {
      console.log('✗ fail: unexpected url:', url);
    }
  } catch (error) {
    console.log('✗ fail:', error.message);
    await browser_session.close_browser(browser);
    return;
  }
  console.log('');

  // test 4: navigate_to (invalid url - should fail gracefully)
  console.log('test 4: navigate_to (invalid url - should throw error)');
  try {
    await browser_session.navigate_to(page, 'https://this-domain-does-not-exist-12345.com', 5000);
    console.log('✗ fail: should have thrown error for invalid url');
  } catch (error) {
    if (error.message.includes('navigation failed')) {
      console.log('✓ pass: correctly handled invalid url');
    } else {
      console.log('✗ fail: unexpected error:', error.message);
    }
  }
  console.log('');

  // test 5: close_browser
  console.log('test 5: close_browser');
  try {
    await browser_session.close_browser(browser);
    console.log('✓ pass: browser closed successfully');
  } catch (error) {
    console.log('✗ fail:', error.message);
  }
  console.log('');

  console.log('=== browser_session.js tests complete ===');
}

run_tests().catch(error => {
  console.error('test suite failed:', error);
  process.exit(1);
});
