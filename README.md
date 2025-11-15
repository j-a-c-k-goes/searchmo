# wyauth (wya) -- where is your auth?

search operator trainer for web security awareness.

program was inspired from two things:
  - the web 2.0 vulnerabilities section of `hacking expoed: web applications (third edition)`
  - this search string ->  `filetype:<file> (inurl:admin OR inurl:login)`

## disclaimer

educational use only. 

this build does not advocate:

  - credential testing
  - persistent storage
  - multiple file types per run


## quick start

```
npm install
node wya.js --tutorial
node wya.js --flavor php --output results.txt
```


## usage

* find php login pages
  - `node wya.js --flavor php --output php_logins.txt` 

* find aspx admin pages
  - `node wya.js --flavor aspx --output aspx_admins.txt` 

* dry run to view query
  - `node wya.js --flavor jsx --dry-run`

* tutorial on search operators
  - `node sya.js --tutorial`

* with all options
  ``` 
  node loginfinder.js --flavor php \
                      --output results.txt \
                      --max-pages 5 \
                      --max-results 100 \
                      --verbose \
                      --headless false ` # show browser for demo
  ```