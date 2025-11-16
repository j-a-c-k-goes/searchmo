# packaging instructions for searchmo v1.0.0

## files to include in release zip

### required files
```
searchmo/
├── manifest.json
├── README.md
├── RELEASE_NOTES.md
├── queries/
│   └── myqueries.txt
├── popup/
│   ├── popup.html
│   ├── popup.js
│   └── popup.css
├── content/
│   ├── content.js
│   └── parser.js
├── background/
│   └── background.js
├── preflight/
│   └── query_loader.js
└── docs/
    ├── design-pivot.md
    ├── experiment-concept.txt
    ├── PHASE_0_COMPLETE.md
    └── PHASE_4_COMPLETE.md
```

### files to exclude
```
.git/
.gitignore
node_modules/ (if exists)
output/
logs/
icons/ (empty, only .gitkeep)
storage/ (unused)
PACKAGING.md (this file)
```

## creating the release zip

### windows (powershell)
```powershell
# navigate to project directory
cd k:\PROJECTS\searchmo

# create zip excluding unnecessary files
Compress-Archive -Path manifest.json,README.md,RELEASE_NOTES.md,queries,popup,content,background,preflight,docs -DestinationPath searchmo-v1.0.0.zip
```

### windows (command prompt)
```cmd
# use 7-zip or winrar
7z a searchmo-v1.0.0.zip manifest.json README.md RELEASE_NOTES.md queries popup content background preflight docs
```

### manual method
1. create new folder: `searchmo`
2. copy required files/folders into it
3. right-click folder → "send to" → "compressed (zipped) folder"
4. rename to `searchmo-v1.0.0.zip`

## verification checklist

after creating zip:
- [ ] extract zip to test directory
- [ ] verify all required files present
- [ ] verify no excluded files present
- [ ] load unpacked extension in chrome
- [ ] test basic functionality
- [ ] verify version in manifest.json is 1.0.0

## github release steps

1. go to repository releases page
2. click "create a new release"
3. select tag: `v1.0.0`
4. release title: `searchmo v1.0.0`
5. description: paste from RELEASE_NOTES.md
6. attach: `searchmo-v1.0.0.zip`
7. publish release

## distribution

users can:
1. download `searchmo-v1.0.0.zip` from github releases
2. extract zip file
3. load unpacked extension in chrome://extensions
4. start using searchmo

---

**package size estimate**: ~50kb (all text files, no images)
