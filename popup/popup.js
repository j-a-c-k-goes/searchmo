// popup.js
// module: extension popup ui logic
// purpose: handle user interactions and display extraction status

console.log('searchmo popup loaded');

// get ui elements
const extract_button = document.getElementById('extract');
const export_button = document.getElementById('export');
const count_display = document.getElementById('count');
const status_display = document.querySelector('#status p');

let current_results = [];

// extract button click handler
extract_button.addEventListener('click', async () => {
  status_display.textContent = 'extracting...';
  
  // get active tab
  const [tab] = await chrome.tabs.query({ active: true, currentWindow: true });
  
  // send message to content script
  chrome.tabs.sendMessage(tab.id, { action: 'extract' }, (response) => {
    if (response && response.success) {
      current_results = response.results;
      count_display.textContent = response.count;
      status_display.textContent = `extracted ${response.count} results`;
      
      // store in chrome.storage
      chrome.storage.local.get(['all_results'], (data) => {
        const existing = data.all_results || [];
        const updated = [...existing, ...current_results];
        chrome.storage.local.set({ all_results: updated });
      });
    } else {
      status_display.textContent = 'extraction failed';
    }
  });
});

// export button click handler
export_button.addEventListener('click', () => {
  chrome.storage.local.get(['all_results'], (data) => {
    const all_results = data.all_results || [];
    
    if (all_results.length === 0) {
      status_display.textContent = 'no results to export';
      return;
    }
    
    // format results as text
    const timestamp = new Date().toISOString().replace(/[:.]/g, '-');
    let content = `# searchmo results\n`;
    content += `# exported: ${new Date().toISOString()}\n`;
    content += `# total results: ${all_results.length}\n\n`;
    
    all_results.forEach((result, index) => {
      content += `[${result.timestamp}] ${result.url} - ${result.title}\n`;
    });
    
    // download as file
    const blob = new Blob([content], { type: 'text/plain' });
    const url = URL.createObjectURL(blob);
    
    chrome.downloads.download({
      url: url,
      filename: `${timestamp}_searchmo.txt`,
      saveAs: true
    });
    
    status_display.textContent = `exported ${all_results.length} results`;
  });
});

// load current count on popup open
chrome.storage.local.get(['all_results'], (data) => {
  const all_results = data.all_results || [];
  count_display.textContent = all_results.length;
});
