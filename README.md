<p align="center">
  <img src="assets/logo.svg" alt="regexpel" width="96" height="96" />
</p>

<h1 align="center">regexpel</h1>

<p align="center"><b>Describe what you want by example. Get the regex.</b></p>

<p align="center">
  <img alt="license" src="https://img.shields.io/badge/license-MIT-34D399" />
  <img alt="deps" src="https://img.shields.io/badge/deps-zero-34D399" />
  <a href="https://ryanda9910.github.io/regexpel/"><img alt="live" src="https://img.shields.io/badge/try%20it-live-34D399" /></a>
</p>

<p align="center"><b><a href="https://ryanda9910.github.io/regexpel/">→ Try it live</a></b></p>

<p align="center">
  <img src="assets/demo.gif" alt="regexpel turning match/reject examples into a regex with a live test grid" width="760" />
</p>

Nobody enjoys writing regex. So don't — **describe it by example.** Paste a few
strings that should match and a few that shouldn't. regexpel writes the pattern,
explains it in plain English, and shows a **live test grid** so you can see, line
by line, that it actually does what you meant. One static page, no build, no
account, nothing leaves your browser.

## What it does

- **Generates** a regex from your positive and negative examples (character
  classes, exact counts, length ranges, alternation for mixed shapes).
- **Tests transparently** — every example is checked against the result with a
  green/red grid, so it's honest about what it caught. Add more examples to refine.
- **Explains** the pattern in plain English.
- **Anchors / ignore-case** toggles, copy button, and a "try your own string" box.

## Use it

- **Online:** [ryanda9910.github.io/regexpel](https://ryanda9910.github.io/regexpel/)
- **Local:** clone and open `index.html` — single static file, zero dependencies.

## Honest about it

A regex inferred from examples is a best guess, not a proof. That's exactly why
the **test grid is front and center**: it shows you precisely which examples the
pattern satisfies, so you stay in control. Give it a couple of tricky negatives
and it tightens up.

## License

MIT.
