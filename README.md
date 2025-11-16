# searchmo

**search operator trainer for web security awareness**

browser extension for extracting and exporting search results with human-in-the-loop control.


## what it does

searchmo helps operators:
- learn advanced search operators
- extract search results from google/bing/duckduckgo
- accumulate results across multiple pages
- export results to timestamped .txt files

**no automation. no captcha. human-in-the-loop.**

## features

* 15 supported filetypes (php, aspx, jsx, py, rb, go, vue, jsp, xml, cgi, pl, do, action, html, tsx)
* query suggestion dropdown
* copy query to clipboard
* extract results from current page
* accumulate results across pages
* export to .txt file
* clear stored results
* men in black aesthetic (bold minimal black/white/gray)

## installation

### chrome/edge/brave
1. download or clone this repository
2. open `chrome://extensions`
3. enable "developer mode" (top right)
4. click "load unpacked"
5. select the `login-finder` directory
6. extension loads with default icon

### firefox
coming soon (manifest v2 version)

## usage

### basic workflow
1. navigate to google.com
2. click extension icon
3. select filetype from dropdown
4. click "copy query"
5. paste into google search
6. review results
7. click "extract results"
8. navigate to next page (if needed)
9. repeat extraction
10. click "export to file" when done

### example queries

```
filetype:php (inurl:admin OR inurl:login)
filetype:aspx (inurl:admin OR inurl:login)
filetype:jsx (inurl:admin OR inurl:login)
```

### output format

results exported as `YYYY-MM-DDTHH-MM-SS_searchmo.txt`:

```
# searchmo results
# exported: 2024-01-15T14:23:45.123Z
# total results: 47

[2024-01-15T14:23:50.000Z] https://example.com/admin.php - admin login panel
[2024-01-15T14:23:51.000Z] https://site.org/login.php - user authentication
...
```

## supported filetypes

| filetype | extension | description |
|----------|-----------|-------------|
| php      | .php | php scripts |
| aspx     | .aspx | asp.net pages |
| html     | .html | html pages |
| jsx      | .jsx | react components |
| tsx      | .tsx | typescript react |
| py       | .py | python scripts |
| rb       | .rb | ruby scripts |
| go       | .go | go programs |
| vue      | .vue | vue components |
| jsp      | .jsp | java server pages |
| xml      | .xml | xml files |
| cgi      | .cgi | cgi scripts |
| pl       | .pl | perl scripts |
| do       | .do | struts actions |
| action   | .action | struts framework |

## architecture

```
searchmo/
├── manifest.json          # extension config
├── queries/
│   └── myqueries.txt      # query library
├── popup/
│   ├── popup.html         # ui
│   ├── popup.js           # logic
│   └── popup.css          # mib styling
├── content/
│   ├── content.js         # page coordination
│   └── parser.js          # h3+href extraction
├── background/
│   └── background.js      # service worker
├── preflight/
│   └── query_loader.js    # query suggestions
└── storage/
    └── results.js         # (unused - using chrome.storage)
```

## design pivot

this project started as a puppeteer-based cli tool but pivoted to a browser extension due to captcha blocking. see [docs/design-pivot.md](docs/design-pivot.md) for full reasoning.

**why extension?**
- no captcha blocking (runs in authenticated session)
- human-in-the-loop (operator controls everything)
- no tos violations (no automated queries)
- simpler implementation (no puppeteer, no rate limiting)

## documentation

* [design-pivot.md](docs/design-pivot.md) - pivot reasoning and architecture
* [experiment-concept.md](docs/experiment-concept.txt) - original concept (archived)
* [design-appendix.md](docs/experiment-concept.txt) - v1.0.0 wrapup

## disclaimer

**educational use only.**

this tool is designed for:
* learning advanced search operators
* understanding web security awareness
* demonstrating information exposure risks

this tool does NOT:
* test credentials or attempt logins
* store results in databases
* enumerate multiple file types per run
* bypass security measures

**warning**: use responsibly for learning purposes only. not intended for reconnaissance or unauthorized security testing.

## inspiration

* hacking exposed: web applications (third edition) - web 2.0 vulnerabilities
* advanced google search operators
* men in black aesthetic (bold minimal design)

## license

personal experimental project.

---

**searchmo**
