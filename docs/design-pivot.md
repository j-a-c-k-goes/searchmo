# design pivot

reality: running into CAPTCHA during testing is an impedance.

so? pivoting to a browser extension. 

this does require more manual operator involvement.

but keeps human-in-the-loop.


## reasons for pivoting

* solves CAPTCHA problem

  - problem: bot detection is strong
  - solution: extension runs in operator's (already) authenticated session
  - impact: interpreted as legitimate human behavior (which is true)

* offers better ux for operators

  - keeps human-in-the-loop
  - more interactive b/c now operator has to handle queries and real-time session duties
  - preserves education value
  - can capture more results
  - can experiment with a wider set of queries and advanced operators
  - applies to wider set of search engines

* incurs less friction

  - manual click always works
  - extension only needs to handle extraction
  - opens up tool to being usable on more browsers
  - stores to localStorage
  - simple exportation of results

* reduces legal/ethical surface

  - no queries automated means no terms of service violations
  - operator is in control for majority of experience
  - assistance tool not an automation

* simplifies the technical parts

  - reduces complete dependence on puppeteer
  - throws away all those node modules
  - reduces logic for rating limiting
  - avoids having to handle network and CAPTCHA errors
  - simplifies to DOM parsing + localStorage
  - makes node.js cli obsolete


## caveats to pivoting

* alternative tech stack (but more minimal)

  - browser extension consists of: manifest.json, content scripts
  - deployment model is different (from command-line to browser)

* manual pagination required

  - operator has to trigger next page of results
  - assumed to be more tedious yet more realistic

* localStorage limitations

  - limited to 5-10mb
    + text results should not cause bloat
    + (5mb = 5_000_000 bytes) < (average_result = 200 bytes)
  - data persists in browser
    + export partition|sub-directory of localStorage

* browser specific manifests
  - chrome/edge/brave uses manifestv3 (primary target)
  - firefox uses manifestv2 (secondary)
  - safari uses web extensions (quirkier v3, future)


## revised architecture

```
searchmo
├── manifest.json          # extension config
├── queries
│   ├── myqueries.txt      # port over queries from current build, expandable from here
├── popup/
│   ├── popup.html         # extension UI
│   ├── popup.js           # UI logic
│   └── popup.css          # styling
├── content/
│   ├── content.js         # runs on google.com pages
│   └── parser.js          # h3 + href extraction
├── background/
│   └── background.js      # service worker
├── preflight/
│   └── query_loader.js    # loads in premade queries
└── storage/
    └── results.js         # localStorage management
```

## operator circuit

```
|[START]*********************************************|
| ↓                                                  |
|browser session launches:                           |
| ↓ navigates to search engine                       |
| ↓ types/pastes query                               |
| ↓ reviews results pages query  ← ← ← ← ← ← ← ← ← ← |
| ↓ clicks extension icon                            ↑
| ↓ extension extracts h3+href pairs                 ↑
| ↓ shows count: "extracted n results"               ↑
| ↓/→ triggers next page → → → → → → → → → → → → → → ↑
| ↓ shows count: "extracted n results"               |
| ↓ triggers export                                  |
| → results available as timestamp_searchmo.txt      |
|***********************************************[END]|
```

## pivoting compared to original design

| aspect           | original  | pivot         | 
|------------------|-----------|---------------|
| CAPTCHA          | blocked   | non issue     |
| terms of service | violates  | compliant     |
| automation       | full      | semi          |
| educational      | moderate  | high          |
| complexity       | high      | low           |
| deployment       | npm based | browser store |
| testing          | difficult | easy          |


## salvaged from original design

* `query_builder.js` logic
  - ports to `preflight/query_loader.js`
  - generates query suggestions for operators

* `result_parser.js` logic
  - port to `content/parser.js`
  - h3+aref extraction functional


## scrapped from original design

* anything puppeteer based
* `tests/test_browser_session.js`


## success criteria (revised)

* extracts 50+ results per session
* works across 5+ filetypes
* handles pagination via operator
* no CAPTCHA blocking
* exports readable .txt format
* loads in chrome/edge without errors


## implementation phases (revised)

* phase 0: extension setup
  - 0a: manifest.json + directory structure
  - 0b: load unpacked extension in chrome

* phase 1: core extraction
  - 1a: content.js + parser.js (port result_parser logic)
  - 1b: test extraction on live google results

* phase 2: storage
  - 2a: results.js (localStorage management)
  - 2b: export mechanism (download .txt)

* phase 3: ui
  - 3a: popup.html + popup.js
  - 3b: query_loader.js (port query_builder logic)
  - 3c: styling

* phase 4: polish
  - 4a: README.md update
  - 4b: manifest.json finalization
  - 4c: testing across browsers


## deployment

* development: load unpacked extension
* distribution options:
  - chrome web store (public)
  - github releases (sideload .crx)
  - direct sharing (developer mode)
* recommendation: github releases (avoids store approval process)
