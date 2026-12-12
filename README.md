# Toddler to Turing

A from-scratch, offline **discrete-math on-ramp** — built for anyone who looks at
something like `∀x ∈ Σ*, …` and thinks *what on earth does that even mean?* It
builds gently, one rung at a time, from **decoding the scary symbols** all the way
up to **meeting a Turing machine** — so that a Theory of Computation course (or the
companion [Theory of Computation review app](https://penpro.github.io/theory-of-computation-review/))
actually makes sense.

## How to run

**Just double-click `index.html`.** It opens in your browser, works fully offline,
and saves your progress locally — no install, no server. Math is rendered with a
bundled copy of KaTeX; nothing goes online.

## The ladder (8 modules, gated so you can't get lost)

0. **Symbols & Notation** — variables, `∈`, `∀`/`∃`, and how to read math out loud
1. **Logic** — and · or · not, truth tables, and the `if…then` that confuses everyone
2. **Sets** — collections, subsets, union/intersection/complement, power sets, Venn diagrams
3. **Functions & Relations** — input→output rules; one-to-one, onto, and inverses
4. **Proofs & Induction** — what a proof *is*; contradiction, and induction as falling dominoes
5. **Strings & Languages** — alphabets, `ε`, `Σ*`, and "a language is just a set of strings"
6. **Graphs** — nodes, edges, paths, cycles, and trees
7. **Machines & Algorithms** — states, finite automata, and finally the **Turing machine**

**146 auto-graded questions** with instant feedback, guided module-by-module
unlocking, spaced repetition, real-world "discussion" walkthroughs, diagrams
(Venn, mappings, dominoes, graphs, state machines), a printable **cheat sheet**,
and a timed **quiz** mode. Finish the ladder and you're ready for Theory of
Computation.

## How it works

Same learning engine as the ToC review app — Leitner-box spaced repetition,
streak-based mastery (a question must be answered right several times in a row),
and Bloom-style gated progression (each module unlocks when you've mastered the
previous one). Progress lives in your browser (`localStorage`), separate from the
ToC app.

## Adding or fixing questions

Questions live in `js/questions/chN.js` (one `TOC.addQuestions([...])` per module).
Validate with `node tools/validate.js [N]` — it checks the schema and parses every
formula with the bundled KaTeX.

## Publishing (GitHub Pages)

Keep the empty `.nojekyll` file in the repo root. Without it GitHub Pages runs
Jekyll, which silently drops every path starting with `_` — including
`js/*/_registry.js` — and the live app opens with no questions. Before pushing,
and again once Pages has rebuilt:

```
node tools/check-site.js                                          # before pushing
node tools/check-site.js https://penpro.github.io/toddler-to-turing/   # after Pages rebuilds
```

## Credits

- Math rendered with **[KaTeX](https://katex.org/)**, bundled offline in
  [`vendor/katex/`](vendor/katex/) — © 2013–2020 Khan Academy and contributors,
  MIT License (see [`vendor/katex/LICENSE`](vendor/katex/LICENSE)).
- A companion on-ramp to the **Theory of Computation** review app.
