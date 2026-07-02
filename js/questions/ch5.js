/* Module 5 — Strings & Languages. The bridge to computer science: an alphabet
   is a set of symbols, a string is a finite sequence of them, and a LANGUAGE is
   just a SET of strings (straight back to Module 2 — languages are sets!). This
   is the doorway to Theory of Computation. Beginner-first; grid tape-strips show
   strings as rows of symbol cells. (Inner quotes use curly “ ” to dodge JS
   escaping; grid cell text is plain, so ε is written as the literal character.) */
TOC.addQuestions([

  /* ---------- Alphabets ---------- */
  { id: "ch5-alphabet-what", chapter: 5, topic: "Alphabets", type: "mc", rank: 0,
    prompt: "An **alphabet**, written \\(\\Sigma\\) (Greek capital sigma), is…",
    choices: [
      "a finite set of symbols — the “pieces” you're allowed to use",
      "an infinite list of every possible word",
      "always the 26 letters A–Z",
      "a single special symbol"
    ],
    answer: 0,
    explanation: "An alphabet is just a **finite set of symbols** you build with — like \\(\\Sigma=\\{0,1\\}\\) or \\(\\Sigma=\\{a,b,c\\}\\). Nothing more mysterious than the tiles in a Scrabble bag.",
    whyMatters: "Everything in this module — strings, \\(\\Sigma^*\\), languages — is built on top of a chosen alphabet. Fix the symbols first, and the rest follows.",
    realWorld: "A keyboard's key-set, a DNA alphabet \\(\\{A,C,G,T\\}\\), or the bits \\(\\{0,1\\}\\) your computer runs on — each is a \\(\\Sigma\\).",
    source: "Sipser §0.1 (strings & languages)" },

  { id: "ch5-alphabet-binary", chapter: 5, topic: "Alphabets", type: "fib", rank: 0,
    prompt: "The alphabet \\(\\Sigma=\\{0,1\\}\\) has how many symbols in it? (Write the number.)",
    accept: ["2", "two"],
    explanation: "\\(\\Sigma=\\{0,1\\}\\) contains exactly the two symbols \\(0\\) and \\(1\\). This is the **binary** alphabet — the one your computer secretly speaks.",
    source: "Sipser §0.1" },

  { id: "ch5-alphabet-finite", chapter: 5, topic: "Alphabets", type: "tf", rank: 10,
    prompt: "True or false: an alphabet \\(\\Sigma\\) is allowed to be infinite — for example, all the whole numbers \\(\\{0,1,2,3,\\dots\\}\\).",
    answer: false,
    explanation: "False. By definition an alphabet is **finite** — a fixed, limited bag of symbols. (The *strings* you build from it can be as long as you like, and there can be infinitely many of them, but the symbol-set itself stays finite.)",
    whyMatters: "The finiteness of \\(\\Sigma\\) is what makes machines that read input one symbol at a time even possible. It's a small rule with big consequences later.",
    source: "Sipser §0.1" },

  /* ---------- Strings ---------- */
  { id: "ch5-string-what", chapter: 5, topic: "Strings", type: "mc", rank: 0,
    prompt: "A **string** over an alphabet \\(\\Sigma\\) is…",
    grid: { cells: [["0", "1", "1", "0"]], title: "a string: 0110", note: "four symbols in a row, each drawn from Σ = {0,1}", cellW: 40 },
    choices: [
      "a finite sequence of symbols from \\(\\Sigma\\), written left to right",
      "any set of symbols, in no particular order",
      "a single symbol from \\(\\Sigma\\)",
      "an infinitely long list of symbols"
    ],
    answer: 0,
    explanation: "A string is a **finite sequence** of symbols from \\(\\Sigma\\), like `0110`. Order matters and repeats are allowed — that's what makes it a *sequence*, not a set.",
    whyMatters: "Strings are the **input** to every machine you'll meet in Theory of Computation. A program's source code, a password, a DNA strand — all just strings.",
    realWorld: "The text you're reading is a string over the alphabet of characters your font can draw.",
    source: "Sipser §0.1" },

  { id: "ch5-string-order", chapter: 5, topic: "Strings", type: "tf", rank: 10,
    prompt: "True or false: the strings `01` and `10` (over \\(\\Sigma=\\{0,1\\}\\)) are the **same** string.",
    answer: false,
    explanation: "False. A string is an *ordered* sequence, so `01` and `10` are different — position matters. (A **set** like \\(\\{0,1\\}\\) ignores order, but a string does not.)",
    whyMatters: "This is exactly why “dog” and “god” are different words: same symbols, different order. Order-sensitivity is the whole point of a string.",
    source: "Sipser §0.1" },

  { id: "ch5-string-vs-set", chapter: 5, topic: "Strings", type: "mc", rank: 15,
    prompt: "How does a **string** `aab` differ from the **set** \\(\\{a,b\\}\\)?",
    choices: [
      "The string keeps order and repeats (a, then a, then b); the set has no order and no duplicates",
      "They're the same thing written two ways",
      "The set keeps order; the string does not",
      "Strings can't contain repeated symbols"
    ],
    answer: 0,
    explanation: "In the string `aab`, order and repetition both matter. In the set \\(\\{a,b\\}\\), neither does — \\(\\{a,b\\}=\\{b,a\\}=\\{a,a,b\\}\\). Same symbols, totally different objects.",
    whyMatters: "Mixing up “sequence” and “set” is a top beginner slip. Strings are sequences; languages (coming up) are sets *of* those sequences.",
    source: "Sipser §0.1" },

  /* ---------- Length ---------- */
  { id: "ch5-length-what", chapter: 5, topic: "Strings", type: "fib", rank: 10,
    prompt: "The **length** of the string `0110`, written \\(|0110|\\), is ___. (Write the number.)",
    grid: { cells: [["0", "1", "1", "0"]], colHeaders: ["1", "2", "3", "4"], note: "count the symbols", cellW: 40 },
    accept: ["4", "four"],
    explanation: "Length \\(|w|\\) just **counts the symbols**: `0110` has 4 of them, so \\(|0110|=4\\). The vertical bars mean “length of,” much like they mean “size of” for a set.",
    whyMatters: "Length is how we talk about “how big” an input is — and the running time of algorithms is measured against it (that's the \\(n\\) in Big-O).",
    source: "Sipser §0.1" },

  { id: "ch5-length-symbol", chapter: 5, topic: "Strings", type: "mc", rank: 15,
    prompt: "For a string \\(w\\), the notation \\(|w|\\) means…",
    choices: [
      "the length of \\(w\\) — how many symbols it has",
      "the absolute value of \\(w\\)",
      "the number of distinct symbols in \\(w\\)",
      "whether \\(w\\) is positive"
    ],
    answer: 0,
    explanation: "\\(|w|\\) is the **length** — the total count of symbols, including repeats. So \\(|aaa|=3\\), not 1. (It reuses the same bars as set-size, which is a handy hint: both mean “how many.”)",
    source: "Sipser §0.1" },

  /* ---------- The empty string ---------- */
  { id: "ch5-eps-length", chapter: 5, topic: "The empty string", type: "fib", rank: 10,
    prompt: "The **empty string** \\(\\varepsilon\\) is the string with no symbols at all. What is its length \\(|\\varepsilon|\\)? (Write the number.)",
    accept: ["0", "zero"],
    explanation: "\\(|\\varepsilon|=0\\) — the empty string has **length zero** because it contains no symbols. It's the string-world version of the number 0.",
    whyMatters: "\\(\\varepsilon\\) shows up everywhere in Theory of Computation — as a valid input, a starting point, and a special case in almost every proof. Get comfortable with it now.",
    realWorld: "An empty text box or a blank search bar — you've submitted \\(\\varepsilon\\).",
    source: "Sipser §0.1" },

  { id: "ch5-eps-vs-emptyset", chapter: 5, topic: "The empty string", type: "mc", rank: 25,
    prompt: "The empty **string** \\(\\varepsilon\\) and the empty **set** \\(\\emptyset\\) are famously confused. What's the difference?",
    choices: [
      "\\(\\varepsilon\\) is a string (a sequence with 0 symbols); \\(\\emptyset\\) is a set with 0 members — different *kinds* of thing",
      "They're two symbols for the exact same object",
      "\\(\\varepsilon\\) is bigger than \\(\\emptyset\\)",
      "\\(\\emptyset\\) is a string and \\(\\varepsilon\\) is a set"
    ],
    answer: 0,
    explanation: "Different species entirely. \\(\\varepsilon\\) is a **string** that happens to be empty (length 0). \\(\\emptyset\\) is a **set** that happens to be empty (0 elements). A set *containing* the empty string, \\(\\{\\varepsilon\\}\\), even has size 1 — so \\(\\{\\varepsilon\\}\\neq\\emptyset\\).",
    whyMatters: "This exact distinction trips up almost everyone in a first theory course. Nailing “empty string vs empty set” now saves real confusion later.",
    realWorld: "An envelope with a blank sheet inside (\\(\\varepsilon\\)) is not the same as no envelope at all (\\(\\emptyset\\)).",
    source: "Sipser §0.1" },

  { id: "ch5-eps-vs-space", chapter: 5, topic: "The empty string", type: "tf", rank: 20,
    prompt: "True or false: the empty string \\(\\varepsilon\\) is the same as a single blank **space** character.",
    answer: false,
    explanation: "False. A space is a real symbol — a string of length 1 — if the space is in your alphabet. \\(\\varepsilon\\) has length **0**: literally *nothing* is there. “Nothing” and “a blank” are not the same.",
    whyMatters: "In code this is the difference between `\"\"` (empty string) and `\" \"` (one space) — a classic source of bugs. Same trap, math edition.",
    source: "Sipser §0.1" },

  /* ---------- Concatenation ---------- */
  { id: "ch5-concat-what", chapter: 5, topic: "Strings", type: "mc", rank: 15,
    prompt: "**Concatenation** glues two strings together. If \\(x=\\texttt{01}\\) and \\(y=\\texttt{10}\\), then \\(xy\\) is…",
    grid: { cells: [["0", "1", "1", "0"]], title: "xy = 01·10 = 0110", note: "x = 01 on the left, y = 10 on the right", cellW: 40 },
    choices: [
      "`0110` — the symbols of \\(x\\) followed by the symbols of \\(y\\)",
      "`0011` — sorted into order",
      "`11` — only the shared symbols",
      "`01` — just the first string"
    ],
    answer: 0,
    explanation: "Concatenation \\(xy\\) writes \\(x\\), then \\(y\\), with nothing in between: `01` then `10` gives `0110`. No sorting, no merging — just glue. Lengths add: \\(|xy|=|x|+|y|\\).",
    whyMatters: "Concatenation is the one basic operation on strings — building longer inputs from shorter ones. It's also how \\(\\Sigma^*\\) and regular expressions get built up.",
    realWorld: "In most languages `\"01\" + \"10\"` gives `\"0110\"` — string `+` *is* concatenation.",
    source: "Sipser §0.1" },

  { id: "ch5-concat-eps", chapter: 5, topic: "The empty string", type: "tf", rank: 20,
    prompt: "True or false: gluing the empty string on doesn't change anything — \\(\\varepsilon w = w\\) and \\(w\\varepsilon = w\\) for every string \\(w\\).",
    answer: true,
    explanation: "True. Concatenating with \\(\\varepsilon\\) adds no symbols, so \\(w\\) comes back unchanged. \\(\\varepsilon\\) is the **identity** for concatenation — exactly like adding 0 or multiplying by 1 leaves a number alone.",
    whyMatters: "This “does nothing” property is why \\(\\varepsilon\\) is the natural starting point for building strings up, one symbol at a time.",
    source: "Sipser §0.1" },

  /* ---------- Sigma-star ---------- */
  { id: "ch5-sigmastar-what", chapter: 5, topic: "Sigma-star", type: "mc", rank: 25,
    prompt: "\\(\\Sigma^*\\) (“sigma-star”) is the set of…",
    choices: [
      "ALL strings over \\(\\Sigma\\) — every finite sequence of symbols, including the empty string \\(\\varepsilon\\)",
      "only the strings of length exactly 1",
      "only the infinitely long strings",
      "the symbols in \\(\\Sigma\\), nothing more"
    ],
    answer: 0,
    explanation: "\\(\\Sigma^*\\) collects **every** string you can form over \\(\\Sigma\\), of every finite length, and it always includes \\(\\varepsilon\\). For \\(\\Sigma=\\{0,1\\}\\): \\(\\Sigma^*=\\{\\varepsilon,0,1,00,01,10,11,000,\\dots\\}\\).",
    whyMatters: "\\(\\Sigma^*\\) is the universe of all possible inputs. Every language lives *inside* it — so it's the backdrop for the entire theory.",
    realWorld: "Every possible text file, of any length, over your character set — that whole space is a \\(\\Sigma^*\\).",
    source: "Sipser §0.1" },

  { id: "ch5-sigmastar-eps", chapter: 5, topic: "Sigma-star", type: "tf", rank: 25,
    prompt: "True or false: the empty string \\(\\varepsilon\\) is a member of \\(\\Sigma^*\\) for every alphabet \\(\\Sigma\\).",
    answer: true,
    explanation: "True. \\(\\varepsilon\\) is always in \\(\\Sigma^*\\) — even the empty alphabet gives \\(\\emptyset^*=\\{\\varepsilon\\}\\). The star **always** throws in the length-0 string for free.",
    whyMatters: "Forgetting that \\(\\varepsilon\\in\\Sigma^*\\) is a classic off-by-one in proofs. It's the “base case” string that everything else builds on.",
    source: "Sipser §0.1" },

  { id: "ch5-sigmastar-infinite", chapter: 5, topic: "Sigma-star", type: "mc", rank: 30,
    prompt: "If \\(\\Sigma\\) has at least one symbol, how many strings are in \\(\\Sigma^*\\)?",
    choices: [
      "Infinitely many — you can always make a longer string",
      "Exactly as many as there are symbols in \\(\\Sigma\\)",
      "A finite number that depends on \\(\\Sigma\\)",
      "Zero"
    ],
    answer: 0,
    explanation: "Infinitely many. With even one symbol \\(a\\), you get \\(\\varepsilon, a, aa, aaa, \\dots\\) forever — there's no longest string. So \\(\\Sigma^*\\) is infinite, even though each individual string is finite.",
    whyMatters: "An infinite space of inputs, each one finite — that tension is the setting for every question about what machines can and can't do.",
    source: "Sipser §0.1" },

  /* ---------- Languages (the payoff — languages are sets of strings) ---------- */
  { id: "ch5-language-what", chapter: 5, topic: "Languages", type: "mc", rank: 20,
    prompt: "A **language** \\(L\\) over \\(\\Sigma\\) is…",
    choices: [
      "a set of strings — any collection you choose from \\(\\Sigma^*\\) (i.e. a subset \\(L\\subseteq\\Sigma^*\\))",
      "a single string over \\(\\Sigma\\)",
      "the alphabet \\(\\Sigma\\) itself",
      "a spoken language like English or Spanish"
    ],
    answer: 0,
    explanation: "A language is simply a **set of strings** — any subset \\(L\\subseteq\\Sigma^*\\) you care to pick out. This is the big reveal: languages are *sets*, exactly the sets from Module 2, whose elements happen to be strings.",
    whyMatters: "This one definition is the doorway to Theory of Computation. Asking “does this machine accept this input?” is asking “is this string in the machine's language?” — a pure set-membership question.",
    realWorld: "“All valid passwords,” “all correctly-spelled English words,” “all even binary numbers” — each is a language: a set of the strings that qualify.",
    source: "Sipser §0.1" },

  { id: "ch5-language-subset", chapter: 5, topic: "Languages", type: "tf", rank: 25,
    prompt: "True or false: every language over \\(\\Sigma\\) is a **subset** of \\(\\Sigma^*\\).",
    answer: true,
    explanation: "True. A language is *defined* as a subset of \\(\\Sigma^*\\): \\(L\\subseteq\\Sigma^*\\). Its members are strings, and every string over \\(\\Sigma\\) already lives in \\(\\Sigma^*\\), so a language can never escape it.",
    whyMatters: "Picturing \\(\\Sigma^*\\) as the whole universe and a language as a region inside it is *the* mental model for everything ahead.",
    source: "Sipser §0.1" },

  { id: "ch5-language-empty", chapter: 5, topic: "Languages", type: "mc", rank: 30,
    prompt: "Which of these is a **valid** language over \\(\\Sigma=\\{0,1\\}\\)?",
    choices: [
      "All of them below are valid languages",
      "\\(\\emptyset\\) — the empty language (no strings at all)",
      "\\(\\{\\varepsilon\\}\\) — the language whose only member is the empty string",
      "\\(\\{0,01,011,0111,\\dots\\}\\) — an infinite set of strings"
    ],
    answer: 0,
    explanation: "All are languages, because each is a subset of \\(\\Sigma^*\\). Note \\(\\emptyset\\) (no strings) and \\(\\{\\varepsilon\\}\\) (one string, the empty one) are **different** languages — the classic gotcha. A language may be empty, finite, or infinite.",
    whyMatters: "Being fluent with these edge cases — empty language vs the language containing only \\(\\varepsilon\\) — separates people who *get* the theory from people who guess.",
    source: "Sipser §0.1" },

  { id: "ch5-language-membership", chapter: 5, topic: "Languages", type: "multi", rank: 25,
    prompt: "Let \\(L\\) be “all binary strings that **start with 1**.” Which strings are members of \\(L\\)? *(Select all.)*",
    choices: [
      "`1`",
      "`101`",
      "`0110`",
      "`10`",
      "\\(\\varepsilon\\) (the empty string)"
    ],
    answers: [0, 1, 3],
    explanation: "A string is in \\(L\\) exactly when its first symbol is `1`: `1`, `101`, and `10` qualify. `0110` starts with `0`, and \\(\\varepsilon\\) has no first symbol at all, so both are out. Membership is the one question every language asks.",
    whyMatters: "Deciding “is \\(w\\in L\\)?” by a fixed rule is precisely what a computer/automaton does. This tiny example is the seed of the whole subject.",
    source: "Sipser §0.1" },

  /* ---------- Discussion 1: the empty string vs the empty set ---------- */
  { id: "disc-ch5-empty", chapter: 5, topic: "The empty string", type: "discussion", rank: 30,
    prompt: "Three things sound alike but are **not** the same: the empty string \\(\\varepsilon\\), the empty set \\(\\emptyset\\), and the set \\(\\{\\varepsilon\\}\\). Let's separate them once and for all.",
    steps: [
      { prompt: "What *kind* of object is \\(\\varepsilon\\), and how long is it?", type: "mc",
        choices: ["A string, of length 0 (no symbols)", "A set, with 0 members", "A single blank-space symbol, of length 1"], answer: 0,
        explain: "\\(\\varepsilon\\) is a **string** — a sequence with nothing in it, so \\(|\\varepsilon|=0\\). It is not a set, and it's not a space (a space would have length 1)." },
      { prompt: "What kind of object is \\(\\emptyset\\), and how many members does it have?", type: "mc",
        choices: ["A set, with 0 members", "A string, of length 0", "The number zero"], answer: 0,
        explain: "\\(\\emptyset\\) is a **set** with no elements. Different species from \\(\\varepsilon\\): one is a set, the other is a string." },
      { prompt: "Now consider \\(\\{\\varepsilon\\}\\) — a set that *contains* the empty string. How big is it?", type: "mc",
        choices: ["Size 1 — it has exactly one member (namely \\(\\varepsilon\\))", "Size 0 — it's empty", "It's the same as \\(\\varepsilon\\)"], answer: 0,
        explain: "\\(\\{\\varepsilon\\}\\) holds one thing — the empty string — so its size is **1**. A box with an empty sheet inside is not an empty box." },
      { prompt: "So is \\(\\{\\varepsilon\\}=\\emptyset\\)?", type: "tf", answer: false,
        explain: "No! \\(\\{\\varepsilon\\}\\) has 1 member and \\(\\emptyset\\) has 0. As languages, \\(\\{\\varepsilon\\}\\) accepts exactly the empty string while \\(\\emptyset\\) accepts nothing — genuinely different." }
    ],
    explanation: "Three distinct objects: \\(\\varepsilon\\) is a length-0 **string**; \\(\\emptyset\\) is a 0-element **set**; \\(\\{\\varepsilon\\}\\) is a set of size **1** whose lone member is \\(\\varepsilon\\). Kind matters (string vs set), and “empty” vs “contains the empty thing” matters.",
    whyMatters: "These three get muddled constantly at the start of a theory course, and the confusion quietly wrecks proofs. Sorting them now is one of the highest-leverage things in this whole module.",
    realWorld: "In code: `\"\"` is \\(\\varepsilon\\) (empty string), `[]` is \\(\\emptyset\\) (empty list/set), and `[\"\"]` is \\(\\{\\varepsilon\\}\\) (a list holding one empty string). Three different values.",
    source: "Sipser §0.1" },

  /* ---------- Discussion 2: a language is a set of strings (doorway to ToC) ---------- */
  { id: "disc-ch5-language-is-set", chapter: 5, topic: "Languages", type: "discussion", rank: 35,
    prompt: "Here's the idea that turns math into computer science: **a language is just a set of strings.** Let's build one and see why it's the doorway to Theory of Computation.",
    steps: [
      { prompt: "First, the raw material. Over \\(\\Sigma=\\{0,1\\}\\), what is \\(\\Sigma^*\\)?", type: "mc",
        choices: ["The set of ALL binary strings — \\(\\varepsilon,0,1,00,01,\\dots\\)", "Just the two symbols \\(0\\) and \\(1\\)", "Only strings of even length"], answer: 0,
        explain: "\\(\\Sigma^*\\) is the whole universe of binary strings, every finite length, \\(\\varepsilon\\) included. Every language we pick will be a slice of this." },
      { prompt: "Now pick a rule: “**even binary numbers** — strings that end in \\(0\\).” Which set of strings is that?", type: "mc",
        choices: ["A subset of \\(\\Sigma^*\\): \\(\\{0,10,100,110,\\dots\\}\\)", "A single string", "The alphabet \\(\\Sigma\\) itself"], answer: 0,
        explain: "The rule carves out a **subset** of \\(\\Sigma^*\\) — exactly the strings ending in \\(0\\). That subset *is* the language. A rule in, a set of strings out." },
      { prompt: "So what makes something a “language” in this subject?", type: "mc",
        choices: ["It's any set of strings — any subset \\(L\\subseteq\\Sigma^*\\)", "It has to be a human language like English", "It must be a finite set of strings"], answer: 0,
        explain: "A language is **any** set of strings over \\(\\Sigma\\). Finite or infinite, it just has to be a subset of \\(\\Sigma^*\\). This reuses sets from Module 2 — the elements are simply strings now." },
      { prompt: "Last step — the payoff. A machine “**recognizes**” a language \\(L\\) when it says *yes* to a string \\(w\\) exactly when…", type: "mc",
        choices: ["\\(w\\in L\\) — the string is a member of the set", "\\(w\\) is longer than every string in \\(L\\)", "\\(L\\) is empty"], answer: 0,
        explain: "A machine accepts \\(w\\) precisely when \\(w\\in L\\). So the entire subject boils down to a **set-membership** question — and that's the doorway to Theory of Computation." }
    ],
    explanation: "A **language** is a set of strings — any subset \\(L\\subseteq\\Sigma^*\\), like all valid passwords, all even binary numbers, or all correctly-spelled words. The whole of Theory of Computation is then one question asked over and over: **is \\(w\\in L\\)?** — and *which machines can answer it?*",
    whyMatters: "This is the hinge of the entire course. Sets (Module 2) + strings (this module) = languages, and “what can a machine decide about a language?” is Theory of Computation in one sentence. You've just walked through the front door.",
    realWorld: "A spell-checker recognizes the language of correctly-spelled words; a login screen recognizes the language of valid passwords; a compiler recognizes the language of well-formed programs. Every one is a set-membership test.",
    source: "Sipser §0.1 (bridge to Ch 1)" }

]);
