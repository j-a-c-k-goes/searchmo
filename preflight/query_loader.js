// query_loader.js
// module: load and manage premade search queries
// purpose: provide query suggestions to operators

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
    throw new Error(`unsupported filetype: ${filetype}`);
  }

  return `filetype:${normalized_type} (inurl:admin OR inurl:login)`;
}

// get_all_queries: return all premade queries
function get_all_queries() {
  return supported_filetypes.map(type => ({
    filetype: type,
    query: build_query(type)
  }));
}

// get_random_query: return random query suggestion
function get_random_query() {
  const random_index = Math.floor(Math.random() * supported_filetypes.length);
  const filetype = supported_filetypes[random_index];
  return {
    filetype: filetype,
    query: build_query(filetype)
  };
}

// is_supported: check if filetype is supported
function is_supported(filetype) {
  if (!filetype) return false;
  return supported_filetypes.includes(filetype.toLowerCase().trim());
}
