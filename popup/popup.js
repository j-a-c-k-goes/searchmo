// popup.js
// module: extension popup ui logic
// purpose: handle user interactions and display extraction status

console.log('searchmo popup loaded');

// get ui elements
const extract_button = document.getElementById('extract');
const export_button = document.getElementById('export');
const clear_button = document.getElementById('clear');
const count_display = document.getElementById('count');
const status_display = document.querySelector('#status p');
const filetype_select = document.getElementById('filetype-select');
const query_display = document.getElementById('query-display');
const copy_query_button = document.getElementById('copy-query');

let current_results = [];

// populate filetype dropdown
const all_queries = get_all_queries();
all_queries.forEach(item => {
  const option = document.createElement('option');
  option.value = item.filetype;
  option.textContent = item.filetype;
  filetype_select.appendChild(option);
});

// filetype selection handler
filetype_select.addEventListener('change', (e) => {
  const filetype = e.target.value;
  if (filetype) {
    const query = build_query(filetype);
    query_display.value = query;
  } else {
    query_display.value = '';
  }
});

// copy query button handler
copy_query_button.addEventListener('click', () => {
  const query = query_display.value;
  if (query) {
    navigator.clipboard.writeText(query);
    status_display.textContent = 'query copied to clipboard';
    setTimeout(() => {
      status_display.textContent = 'ready to extract results';
    }, 2000);
  }
});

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
      content += `[${result.timestamp}] ${result.title} --> ${result.url}\n`;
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

// clear results button handler
clear_button.addEventListener('click', () => {
  if (confirm('clear all stored results?')) {
    chrome.storage.local.set({ all_results: [] }, () => {
      count_display.textContent = '0';
      status_display.textContent = 'results cleared';
    });
  }
});

// load current count on popup open
chrome.storage.local.get(['all_results'], (data) => {
  const all_results = data.all_results || [];
  count_display.textContent = all_results.length;
});
