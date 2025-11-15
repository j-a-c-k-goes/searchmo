// test_query_builder.js
// module: test query_builder functionality
// purpose: verify query construction logic and validation

const query_builder = require('../src/query_builder');

console.log('=== testing query_builder.js ===\n');

// test 1: build_query with valid filetype
console.log('test 1: build_query with valid filetype (php)');
try {
  const query = query_builder.build_query('php');
  const expected = 'filetype:php (inurl:admin OR inurl:login)';
  if (query === expected) {
    console.log('✓ pass:', query);
  } else {
    console.log('✗ fail: expected', expected, 'got', query);
  }
} catch (error) {
  console.log('✗ fail:', error.message);
}
console.log('');

// test 2: build_query with uppercase filetype
console.log('test 2: build_query with uppercase filetype (ASPX)');
try {
  const query = query_builder.build_query('ASPX');
  const expected = 'filetype:aspx (inurl:admin OR inurl:login)';
  if (query === expected) {
    console.log('✓ pass:', query);
  } else {
    console.log('✗ fail: expected', expected, 'got', query);
  }
} catch (error) {
  console.log('✗ fail:', error.message);
}
console.log('');

// test 3: build_query with whitespace (should trim)
console.log('test 3: build_query with whitespace ( jsx ) - should trim');
try {
  const query = query_builder.build_query(' jsx ');
  const expected = 'filetype:jsx (inurl:admin OR inurl:login)';
  if (query === expected) {
    console.log('✓ pass: whitespace trimmed correctly ->', query);
  } else {
    console.log('✗ fail: whitespace not trimmed. expected', expected, 'got', query);
  }
} catch (error) {
  console.log('✗ fail:', error.message);
}
console.log('');

// test 4: build_query with unsupported filetype
console.log('test 4: build_query with unsupported filetype (exe)');
try {
  const query = query_builder.build_query('exe');
  console.log('✗ fail: should have thrown error');
} catch (error) {
  if (error.message.includes('unsupported filetype')) {
    console.log('✓ pass: correctly rejected unsupported filetype');
  } else {
    console.log('✗ fail: wrong error message:', error.message);
  }
}
console.log('');

// test 5: build_query with empty string
console.log('test 5: build_query with empty string');
try {
  const query = query_builder.build_query('');
  console.log('✗ fail: should have thrown error');
} catch (error) {
  if (error.message.includes('required')) {
    console.log('✓ pass: correctly rejected empty string');
  } else {
    console.log('✗ fail: wrong error message:', error.message);
  }
}
console.log('');

// test 6: is_supported with valid filetype
console.log('test 6: is_supported with valid filetype (py)');
const is_py_supported = query_builder.is_supported('py');
if (is_py_supported === true) {
  console.log('✓ pass: py is supported');
} else {
  console.log('✗ fail: py should be supported');
}
console.log('');

// test 7: is_supported with invalid filetype
console.log('test 7: is_supported with invalid filetype (exe)');
const is_exe_supported = query_builder.is_supported('exe');
if (is_exe_supported === false) {
  console.log('✓ pass: exe is not supported');
} else {
  console.log('✗ fail: exe should not be supported');
}
console.log('');

// test 8: get_supported_types
console.log('test 8: get_supported_types returns array');
const types = query_builder.get_supported_types();
if (Array.isArray(types) && types.length === 15) {
  console.log('✓ pass: returned 15 supported types');
  console.log('  types:', types.join(', '));
} else {
  console.log('✗ fail: expected array of 15 types, got', types);
}
console.log('');

console.log('=== query_builder.js tests complete ===');
