// query_builder.js
// module: construct search queries for login/admin page discovery
// purpose: generate filetype-based search queries with inurl operators

const supported_filetypes = [
  'php', 'aspx', 'html', 'jsx', 'tsx', 'py', 'rb', 'go',
  'vue', 'jsp', 'xml', 'cgi', 'pl', 'do', 'action'
];

// build_query: construct search query from filetype
function build_query(filetype) {
  if (!filetype) {
    throw new Error('filetype is required');
  }

  const normalized_type = filetype.toLowerCase().trim();
  
  if (!supported_filetypes.includes(normalized_type)) {
    throw new Error(`unsupported filetype: ${filetype}. supported: ${supported_filetypes.join(', ')}`);
  }

  return `filetype:${normalized_type} (inurl:admin OR inurl:login)`;
}

// is_supported: check if filetype is supported
function is_supported(filetype) {
  if (!filetype) return false;
  return supported_filetypes.includes(filetype.toLowerCase().trim());
}

// get_supported_types: return list of supported filetypes
function get_supported_types() {
  return [...supported_filetypes];
}

module.exports = {
  build_query,
  is_supported,
  get_supported_types
};
