# wyauth (wya) -- where is your auth?

search operator trainer for web security awareness.

program was inspired from two things:
  - the web 2.0 vulnerabilities section of `hacking exposed: web applications (third edition)`
  - this search string ->  `filetype:<file> (inurl:admin OR inurl:login)`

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

**warning**: automating browser sessions may violate search engine Terms of Service. use responsibly for learning purposes only. not intended for reconnaissance or unauthorized security testing.

## documentation

* [experiment-concept.txt](experiment-concept.txt) - complete design document
* [test-plan.md](docs/test-plan.md) - testing strategy (coming soon)

## license

personal experimental project.

## features

* search operator training with tutorial mode
* 15 supported file types (php, aspx, jsx, py, rb, go, etc.)
* human-like rate limiting (788ms-6s delays)
* dry-run mode for query preview
* verbose logging for learning
* friction-by-design .txt output
* self-correcting file extensions
* no credential testing
* no persistent storage

## success criteria

* parses 50+ results
* demos 5+ filetypes
* handles pagination across 3+ pages
* executes w/o captcha triggers
* generates readable .txt output

## supported file types

| filetype          | extension |
|-------------------|-----------|
| php               | .php      |
| dotnet pages      | .aspx     |
| hypertext         | .html     |
| react             | .jsx      |
| typescript        | .tsx      |
| python            | .py       |
| ruby              | .rb       |
| go                | .go       |
| vue               | .vue      |
| java servlets     | .jsp      |
| extensible markup | .xml      |
| common gateway    | .cgi      |
| perl              | .pl       |
| apache struts     | .do       |
| struts            | .action   |

## output format

results saved to `output/` directory as `.txt` files.

## quick start

### prerequisites
- node.js >= 14.0
- npm

### installation and first run
```bash
npm install                                    # base install
node wya.js --tutorial                         # view the tutorial
node wya.js --flavor php --dry-run             # run w/o execution
node wya.js --flavor php --output results.txt  # execute a search
```

## usage

### learning modes
* dry run to view query
  - `node wya.js --flavor jsx --dry-run`

* tutorial on search operators
  - `node wya.js --tutorial`

### basic searches
* find php login pages
  - `node wya.js --flavor php --output php_logins.txt` 

* find aspx admin pages
  - `node wya.js --flavor aspx --output aspx_admins.txt` 

### advanced searches
* with all options
  ``` 
  node wya.js --flavor php \
                      --output results.txt \
                      --max-pages 5 \
                      --max-results 100 \
                      --verbose \
                      --headless false ` # show browser for demo
  ```

  ## project structure
  ```
  wyauth/
├── tests/
├── src/
│ ├── query_builder.js # construct search queries
│ ├── browser_session.js # puppeteer wrapper
│ ├── result_parser.js # extract url/title
│ ├── rate_limiter.js # human-like delays
│ ├── error_handler.js # handle failures
│ ├── output_writer.js # .txt generation
│ ├── startup_warning.js # disclaimer display
│ ├── tutorial.js # search operator education
│ ├── verbose_logger.js # verbose mode
│ └── dry_runner.js # query preview
├── output/ # results directory
├── logs/ # execution logs
├── wya.js # main entry point
└── package.json
```