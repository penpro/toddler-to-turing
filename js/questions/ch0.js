/* Module 0 — Symbols & Notation. Goal: decode the scary symbols so nothing
   later looks like hieroglyphics. Beginner-first; read everything out loud in
   plain English. (Inner quotations use curly “ ” to avoid JS-string escaping.) */
TOC.addQuestions([

  { id: "ch0-var-what", chapter: 0, topic: "Symbols & variables", type: "mc", rank: 0,
    prompt: "In math, a **variable** like \\(x\\) is…",
    choices: [
      "a placeholder name for some value — it can stand for whatever the problem says",
      "the letter x, which always means the number 24",
      "a typo for the multiplication sign \\(\\times\\)",
      "always an unknown you have to solve for"
    ],
    answer: 0,
    explanation: "A variable is just a **name for a value** — like a labeled box that can hold whatever the problem puts in it. It isn't always an “unknown to solve for”; very often it just means “any value”.",
    whyMatters: "Almost every definition ahead is written with variables standing for “any input.” Reading \\(x\\) as “some value, could be anything” is the very first unlock.",
    realWorld: "In code, `x = 5` is the same idea: a name bound to a value.",
    source: "Reading math" },

  { id: "ch0-in-symbol", chapter: 0, topic: "Reading math", type: "fib", rank: 0,
    prompt: "The symbol \\(\\in\\) — as in \\(3\\in\\{1,2,3\\}\\) — reads “is a(n) ___ of.” Fill in the word.",
    accept: ["element", "member"],
    explanation: "\\(\\in\\) means **“is an element of”** (or just “is in”). So \\(3\\in\\{1,2,3\\}\\) says “3 is in the set \\(\\{1,2,3\\}\\).” The slashed version \\(\\notin\\) means “is not in.”",
    source: "Reading math" },

  { id: "ch0-forall", chapter: 0, topic: "Quantifiers", type: "mc", rank: 0,
    prompt: "The upside-down A, \\(\\forall\\), means…",
    choices: ["“for all” / “for every”", "“there exists”", "“and”", "“approximately”"],
    answer: 0,
    explanation: "\\(\\forall\\) = **“for all”** (think **A** for All). \\(\\forall x\\,(\\dots)\\) means “for every \\(x\\), the following holds.”",
    whyMatters: "\\(\\forall\\) and \\(\\exists\\) are the two quantifiers that *everything* in logic, sets, and computation is built from. Nail these two and half the scary symbols melt away.",
    realWorld: "“All users must have a password” is a \\(\\forall\\); “there is at least one admin” is an \\(\\exists\\).",
    source: "Quantifiers" },

  { id: "ch0-exists", chapter: 0, topic: "Quantifiers", type: "mc", rank: 0,
    prompt: "The backwards E, \\(\\exists\\), means…",
    choices: ["“there exists” / “there is at least one”", "“for all”", "“is empty”", "“equals”"],
    answer: 0,
    explanation: "\\(\\exists\\) = **“there exists”** (think **E** for Exists). \\(\\exists x\\,(\\dots)\\) means “there is at least one \\(x\\) that makes this true.”",
    source: "Quantifiers" },

  { id: "ch0-neq", chapter: 0, topic: "Reading math", type: "mc", rank: 0,
    prompt: "What does \\(a\\neq b\\) say?",
    choices: ["\\(a\\) is not equal to \\(b\\)", "\\(a\\) is much bigger than \\(b\\)", "\\(a\\) approximately equals \\(b\\)", "\\(a\\) is an element of \\(b\\)"],
    answer: 0,
    explanation: "\\(\\neq\\) is “not equal.” Neighbors: \\(\\le\\) is “less than or equal,” \\(\\ge\\) is “greater than or equal,” \\(\\approx\\) is “approximately.”",
    source: "Reading math" },

  { id: "ch0-iff", chapter: 0, topic: "Reading math", type: "mc", rank: 10,
    prompt: "“**iff**” (and the symbol \\(\\Leftrightarrow\\)) is shorthand for…",
    choices: ["“if and only if”", "“if”", "“in fact”", "“for infinity”"],
    answer: 0,
    explanation: "“iff” = **“if and only if”** — both directions hold: \\(p\\) is true exactly when \\(q\\) is. It is **not** a typo for “if.”",
    source: "Reading math" },

  { id: "ch0-such-that", chapter: 0, topic: "Reading math", type: "mc", rank: 10,
    prompt: "In set-builder notation \\(\\{x \\mid x>0\\}\\), the vertical bar \\(\\mid\\) (sometimes written as a colon) reads as…",
    choices: ["“such that”", "“or”", "“divides”", "“absolute value”"],
    answer: 0,
    explanation: "\\(\\{x \\mid x>0\\}\\) reads “the set of all \\(x\\) **such that** \\(x>0\\)” — i.e. the positive numbers. The bar separates the *shape* of a member from the *condition* it must satisfy.",
    whyMatters: "Set-builder is how nearly every language/problem in CS is defined. “Such that” is the hinge — get it and those \\(\\{\\,\\cdot \\mid \\cdot\\,\\}\\) definitions stop being scary.",
    realWorld: "A SQL `WHERE` clause is exactly this: `SELECT x ... WHERE x > 0` is \\(\\{x \\mid x>0\\}\\).",
    source: "Reading math" },

  { id: "ch0-nat", chapter: 0, topic: "Number sets", type: "mc", rank: 10,
    prompt: "\\(\\mathbb{N}\\) is the set of **natural numbers**. Which set is it?",
    choices: ["\\(\\{0,1,2,3,\\dots\\}\\) — the counting numbers", "\\(\\{\\dots,-2,-1,0,1,2,\\dots\\}\\)", "all fractions", "all decimals"],
    answer: 0,
    explanation: "\\(\\mathbb{N}=\\{0,1,2,\\dots\\}\\), the counting numbers (some books start at 1). The blackboard-bold letters name the standard number sets.",
    source: "Number sets" },

  { id: "ch0-numbersets", chapter: 0, topic: "Number sets", type: "mc", rank: 15,
    prompt: "The symbol \\(\\mathbb{Z}\\) stands for…",
    choices: ["the integers \\(\\{\\dots,-1,0,1,\\dots\\}\\)", "the reals", "the rationals (fractions)", "the naturals"],
    answer: 0,
    explanation: "\\(\\mathbb{Z}\\) = integers (from German *Zahlen*), \\(\\mathbb{Q}\\) = rationals (fractions), \\(\\mathbb{R}\\) = reals (the whole number line). They nest: \\(\\mathbb{N}\\subseteq\\mathbb{Z}\\subseteq\\mathbb{Q}\\subseteq\\mathbb{R}\\).",
    source: "Number sets" },

  { id: "ch0-sub-super", chapter: 0, topic: "Symbols & variables", type: "mc", rank: 10,
    prompt: "In \\(x_1\\) and \\(x^2\\), the little numbers do different jobs. Which is right?",
    choices: [
      "\\(x_1\\) is a subscript (a label — “the first x”); \\(x^2\\) is a superscript (an exponent — x squared)",
      "both are exponents",
      "both are labels",
      "\\(x_1\\) means x times 1"
    ],
    answer: 0,
    explanation: "**Subscripts label** — \\(x_1, x_2, x_3\\) are three different variables. **Superscripts usually mean powers** — \\(x^2 = x\\cdot x\\). Context can bend this, but that's the default.",
    source: "Symbols & variables" },

  { id: "ch0-why-symbols", chapter: 0, topic: "Reading math", type: "tf", rank: 10,
    prompt: "True or false: the weird symbols are just **shorthand** — anything written with \\(\\forall,\\exists,\\in,\\Rightarrow\\) could be said in plain English, just longer.",
    answer: true,
    explanation: "True. The notation is compression, not magic. \\(\\forall x\\in\\mathbb{N}\\,\\exists y\\,(y>x)\\) is just “every natural number has a bigger one.” Translating to English is a totally legit way to understand it.",
    whyMatters: "The #1 reason people bounce off theory is thinking the symbols mean something deeper than they do. They don't — they're abbreviations. Read them out loud.",
    realWorld: "Like `&&`, `||`, `!` in code — terse symbols for and/or/not. Same idea, math edition.",
    source: "Reading math" },

  { id: "ch0-therefore", chapter: 0, topic: "Reading math", type: "mc", rank: 15,
    prompt: "The symbols \\(\\therefore\\) and \\(\\because\\) (seen in proofs) mean…",
    choices: ["“therefore” and “because”", "“sum” and “product”", "“true” and “false”", "“for all” and “there exists”"],
    answer: 0,
    explanation: "\\(\\therefore\\) = “therefore” (the conclusion), \\(\\because\\) = “because” (the reason). They're just punctuation for the logic of an argument.",
    source: "Reading math" },

  /* ---- discussion: decode a scary statement ---- */
  { id: "disc-ch0-decode", chapter: 0, topic: "Reading math", type: "discussion", rank: 20,
    prompt: "Let's **decode a scary-looking statement** together, one symbol at a time:\n\n\\(\\forall n\\in\\mathbb{N}\\;\\;\\exists m\\in\\mathbb{N}\\;\\;(m>n)\\)",
    steps: [
      { prompt: "First chunk, \\(\\forall n\\in\\mathbb{N}\\). What's it saying?", type: "mc",
        choices: ["“for every natural number \\(n\\)”", "“there is a natural number \\(n\\)”", "“\\(n\\) is not a natural number”"], answer: 0,
        explain: "\\(\\forall\\) = for every, \\(\\in\\mathbb{N}\\) = that's a natural number. So: “for every natural number \\(n\\)…”" },
      { prompt: "Next chunk, \\(\\exists m\\in\\mathbb{N}\\). What does it add?", type: "mc",
        choices: ["“…there exists some natural number \\(m\\)…”", "“…for all natural numbers \\(m\\)…”", "“…\\(m\\) equals \\(n\\)…”"], answer: 0,
        explain: "\\(\\exists\\) = there exists. Now we have “for every \\(n\\), there is some \\(m\\)…”" },
      { prompt: "Finally \\((m>n)\\). Put the whole thing in one plain-English sentence:", type: "mc",
        choices: ["“Every natural number has some natural number bigger than it.”", "“There is a biggest natural number.”", "“All natural numbers are equal.”"], answer: 0,
        explain: "“For every \\(n\\), there's an \\(m\\) with \\(m>n\\)” = **every number has a bigger one** (just take \\(m=n+1\\))." },
      { prompt: "Is the statement **true**?", type: "tf", answer: true,
        explain: "True — there's no biggest natural number, since \\(n+1\\) always beats \\(n\\). You just read a real theorem and checked it, purely by translating symbols into English." }
    ],
    explanation: "Reading math = translating left to right, symbol by symbol, into English: \\(\\forall\\) “for every,” \\(\\exists\\) “there exists,” \\(\\in\\) “in,” and the parenthesized part is the claim.",
    whyMatters: "This *is* the core skill for everything ahead — every definition and theorem is a chain of these symbols. Slow, literal translation beats panic every time.",
    realWorld: "Same move as reading a dense line of code: name each piece, then say what the whole line does.",
    source: "Reading math" }

]);
