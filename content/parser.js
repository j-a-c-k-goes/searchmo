// parser.js
// module: extract search results from page
// purpose: parse h3 + href pairs from search engine results

// extract_results: find all h3 elements and traverse to parent anchor tags
function extract_results() {
  const parsed = [];
  const h3_elements = document.querySelectorAll('h3');

  h3_elements.forEach(h3 => {
    // traverse up to find parent anchor tag
    let current = h3.parentElement;
    while (current && current.tagName !== 'A') {
      current = current.parentElement;
    }

    if (current && current.href && current.tagName === 'A') {
      parsed.push({
        url: current.href,
        title: h3.innerText,
        timestamp: new Date().toISOString()
      });
    }
  });

  // deduplicate by url
  const seen = new Set();
  return parsed.filter(item => {
    if (seen.has(item.url)) return false;
    seen.add(item.url);
    return true;
  });
}

// export for use in content.js
if (typeof module !== 'undefined' && module.exports) {
  module.exports = { extract_results };
}
