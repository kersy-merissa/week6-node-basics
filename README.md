# Week 6: Node.js Basics

Five small programs that run in the terminal with Node.js, from the Week 6 Day 4 classwork.

## Requirements

- Node.js 22 or newer (check with `node -v`)
- No packages to install

## Project structure

| File | Purpose |
|---|---|
| `sysinfo.js` | Shows information about the computer |
| `greet.js` | Greets a person in English or Kinyarwanda |
| `wordcount.js` | Counts lines, words and characters in a file |
| `notes.js` | A small notes app |
| `kigali-weather.js` | Shows the current temperature in Kigali |
| `essay.txt` | Sample text for `wordcount.js` |
| `package.json` | Project settings; `"type": "module"` enables `import` |
| `.gitignore` | Keeps `node_modules/`, `notes.json` and `.env` out of Git |

## How to run

### System information

    node sysinfo.js

Uses `node:os` and `process`.

### Greeting

    node greet.js Aline --lang=rw
    node greet.js Aline --lang=en

Uses `parseArgs`. Without a name it shows the usage message and exits with code 1.

### Word count

    node wordcount.js essay.txt

Uses `readFile`. A missing file gives a friendly error.

### Notes

    node notes.js add "Buy airtime"
    node notes.js list
    node notes.js remove 1
    node notes.js clear

Notes are saved in `notes.json`, next to the script. An unknown command shows help and exits with code 1.

### Kigali weather

    node kigali-weather.js

Uses `fetch` with the free Open-Meteo API. Needs an internet connection.

## What I learned

- Node runs JavaScript outside the browser, so there is no DOM.
- `process.argv` holds the command-line arguments.
- `path.join()` builds file paths that work on every operating system.
- Exit code 0 means success; any other code means an error.
