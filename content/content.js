// content.js
// module: content script for search engine pages
// purpose: coordinate extraction and communicate with popup

console.log('searchmo content script loaded');

// listen for messages from popup
chrome.runtime.onMessage.addListener((request, sender, sendResponse) => {
  if (request.action === 'extract') {
    console.log('extraction requested');
    
    // call parser to extract results
    const results = extract_results();
    
    console.log('extracted', results.length, 'results');
    
    // send results back to popup
    sendResponse({ 
      success: true, 
      count: results.length,
      results: results 
    });
  }
  
  return true; // keep message channel open for async response
});
