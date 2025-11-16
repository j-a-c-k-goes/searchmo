# wyauth (wya) -- experiment concept

wya (where is your auth?) is a search operator trainer for demo/educational purposes.

also, an exploration of:
  - advanced search operators
  - niche web exploration
  - diving into potential web vulnerabilites
    + observable no actions taken


## run as script:

scripts runs as `wya`, an acronym from 'where is your auth?'

the program shold run as a command line script:

* find php login pages
  - `node wya.js --flavor php --output php_logins.txt` 

* find aspx admin pages
  - `node wya.js --flavor aspx --output aspx_admins.txt` 

* dry run to view query
  - `node wya.js --flavor jsx --dry-run

* tutorial on search operators
  - `node wya.js --tutorial`

* with all options
  - 
  ```
  node loginfinder.js --flavor php \
                      --output results.txt \
                      --max-pages 5 \
                      --max-results 100 \
                      --verbose \
                      --headless false ` # show browser for demo
  ```



## architecture

* caching not as applicable here. each run is a one-off.
* error handling at each step of circuit is default. 

## success criteria

* parses 50+ results
* demos 5+ filetypes
* handles pagination across 3+ pages
* executes w/o captcha triggers
* generates readable .txt output


## implementation details

### error handling

* network timeout
* no results
* pagination end
* siilently correct --output extension to .txt (self-correction)

### rate limiting
* randomized to human-like speed (high milliseconds (>=788) to practical seconds (<=6) bounds)
* consider at:
  - initial load (788,6000)
  - between pages (2000,6000)
  - max pages (13)
  - max results (232)
  - cooldown (150000) # 2.5 minutes

### output format

```
# login-finder results
# query: filetype:php (inurl:admin OR inurl:login)
# timestamp: 2024-01-15 14:23:45
# results: 47
# pages: 5

[2024-01-15 14:23:50] https://example.com/admin.php - admin login panel
[2024-01-15 14:23:51] https://site.org/login.php - user authentication
[2024-01-15 14:23:52] https://app.net/admin/index.php - dashboard login

# first 10 results:
1. https://example.com/admin.php - admin login panel
2. https://site.org/login.php - user authentication
3. https://app.net/admin/index.php - dashboard login
```

## circuit (ladder logic)

```
|START-------------------------------------------------|
| choose login flavor:                                 |
|   php,html,jsx,jsp,xml,aspx,cfm,rb,py,go,vue,tsx     |
| ↓                                                    |
| prepare search query:                                |
|   filetype:<login_flavor> \                          |
|   (inurl:admin OR inurl:login)                       | 
| ↓                                                    |
| prepare search implementation:                       |
|   → header preparation                               |
|   → randomized delays                                |  
|   → randomize common browser user-agent header       |
|   → pagination handling needed                       |
| ↓                                                    |
| log/track implementation:                            |
|   → [timestamp]: URL TITLE LAST_MODIFIED             |
|   → store results to output destination              |
| ↓                                                    |
| summarize iplementation:                             |  
|   → number of results                                |
|   → print first 10 formatted results                 |
|---------------------------------------------------END|
```

## questions:

* tradeoff/benefits b/t Selenium and Puppeteer?
  - puppeteer more idela for this restricted use case.
  - selenium ideal for post-tested versions

* what are realtive filetypes to this build case?
  | filetype          | extension |
  |-------------------|-----------|
  | dotnet pages      | .aspx     |
  | hypertext         | .html     |
  | react             | .jsx      |
  | typescript        | .tsx      |
  | php               | .php      |
  | python            | .py       |
  | ruby              | .rb       |
  | go                | .go       |
  | extensible markup | .xml      |
  | vue               | .vue      | 
  | java servlets     | .jsp      |
  | common gateway    | .cgi      |
  | perl              | .pl     |
  | apache struts     | .do       |
  | struts            | .action   |

* is `cURL` the best means to carry out search query?
  - blocking wise? no.
  - economically? yes.
    + apis cost for even a limited amount of searches.
    + paying to search an already searchable internet? 
      > makes sense if you cannot design self-defiend tool. 
    + other servies (shodan, Censys, etc.) also cost. the economic value here is a self-defined tool.
  - so. pivot?
    + utilize selenium/puppeteer. automate browser session against needed actions. 
    + avoid web scraping
    + achieves more/less same result w/ more accuracy
    + more manual than cURL
    + removes headers, GET|POST; only looking for html elements: title, url
* if results return w/ multiple pages, how to get all results?
  - can handle via Selenium/Puppeteer. click to next page until at end page.
* what are benefits of exploring the web in this manner?
  - vulnerability disclosure
  - web exploration
  - benefits of advanced search operators
  - demoing benefits of automated web sessions


## language options:

* php (assumed to be preferred, actually not ideal here)
* python (fallback alternative, also supports selenium)
* js/node (also ideal, even more so b/c puppeteer)


## coding style

* avoid single character variable
* prefer small modules over monoliths
* lowercase (even documentation)
* `<verb><delimiter=':'> <description>`
  + applies to self-documenting functions and actual comments
* ascii characters only, no emojiis
  + applies to code, documentation, all files
* use module header comments w/ details on context and module impact


## legal/ethical/technical issues
* selenium execution w/ aggressive rate limiting.
* limited to 200 max results by search engine.
  + for experiment, this is fine.
* google kinda auto crawls entire internet, doesn't makes crawling itself difficult? weird paradox.
* deduplication is not needed.
  + program never 'clicks' any links.
  + only parases html 
  + then 'clicks' next page. html reloads. program follows same process.
* output to program's local /output directory as .txt
  + makes it harder to re-inject results elsewhere by design.
* slower than cURL is ok. this is not a time-dependent operation.
* downloading of browser drivers is trivial. testing on edge/firefox.
* pagination is not problematic
  + searchquery entered..
  + total pages are at search footer
  + delay and click next page..
* run never enumerates on all file types. one file type per run. 
* not designed for recon. rather demoing web vulnerabilites and web exploration.
* program never attempts to 'login' anywhere. 
* search results are never cached, stored in a database.
  - operates as static list generator


## also design

* disclaimers
  - educational use only
  - no credential testing
  - no persistent storage
  - single file type per run
* warnings:
  - startup warning
* logging
  - verbose logging
* summary stats


## implementation phases

notes:
  - all phases broken down into sub-phases (milestone like)
  - each sub-phase should test its module for logic, integration

| phase | item | purpose                                                   |
|-------|------|-----------------------------------------------------------|
|0      | a    | project directory                                         |
|0      | b    | `npm init` and puppeteer install                          |
|1      | a    | query_builder.js constructs core query                    |
|1      | b    | browser_session.js puppeteer wrapper()                    |
|1      | c    | result_parser.js  extracts urls/title from html           |
|1      | d    | wya.js is main entry                                      |
|2      | a    | rate_limiter.js controls rate limiting w/ delay management|
|2      | b    | error_handler.js handles assumed errors                   |
|2      | c    | startup_warning.js main disclaimers, warnings pre use     |
|3      | a    | tutorial.js tutorial mode content                         |
|3      | b    | verbo_logger.js verbose logger                            |
|3      | c    | output_writer.js txt file generation                      |
|3      | d    | dry_runner.js test run of program, search query           |
|4      | a    | README.md finalization                                    |
|4      | b    | package.json finalization                                 |
|4      | c    | complete testing and verification                         |