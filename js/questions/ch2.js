/* Module 2 — Sets. A set is just an unordered collection of things (no
   duplicates, order doesn't matter). Build up from "what is a set" through
   membership, subsets, the operations (union/intersection/difference/
   complement) with a Venn diagram, set-builder, cardinality, power sets, and
   Cartesian products. Beginner-first; read everything out loud. (Inner
   quotations use curly “ ” to avoid JS-string escaping.) */
TOC.addQuestions([

  { id: "ch2-what-is-set", chapter: 2, topic: "What is a set", type: "mc", rank: 0,
    prompt: "In math, a **set** is…",
    choices: [
      "a collection of things, with no particular order and no repeats",
      "a list where the order matters and items can repeat",
      "always a collection of numbers, nothing else",
      "a single number"
    ],
    answer: 0,
    explanation: "A set is just a **collection** of things (its **elements**). Two rules make it a *set* rather than a list: the **order doesn't matter**, and **duplicates don't count** — an item is either in or out. We write the members inside curly braces: \\(\\{2,4,6\\}\\).",
    whyMatters: "Sets are the single most-used idea in all of math and CS — languages, alphabets, states of a machine, and database tables are all sets. Everything ahead is built on this one word.",
    realWorld: "The set of apps installed on your phone: you either have an app or you don't, and listing it twice or reordering the list changes nothing.",
    source: "Sets" },

  { id: "ch2-order-dupes", chapter: 2, topic: "What is a set", type: "tf", rank: 10,
    prompt: "True or false: \\(\\{1,2,3\\}\\), \\(\\{3,2,1\\}\\), and \\(\\{1,2,2,3\\}\\) are all the **same set**.",
    answer: true,
    explanation: "True. Order doesn't matter, so \\(\\{1,2,3\\}=\\{3,2,1\\}\\). And duplicates don't matter — writing \\(2\\) twice adds nothing — so \\(\\{1,2,2,3\\}\\) is still just \\(\\{1,2,3\\}\\). A thing is either an element of a set or it isn't; there's no “how many times.”",
    whyMatters: "This is exactly what separates a **set** from a **list**. Mixing them up leads to wrong answers on almost every set problem that follows.",
    realWorld: "Guest list for a party: inviting Sam “twice” or reshuffling the names doesn't change who's coming.",
    source: "Sets" },

  { id: "ch2-in-notin", chapter: 2, topic: "What is a set", type: "mc", rank: 10,
    prompt: "Let \\(A=\\{2,4,6\\}\\). Which statement is **true**?",
    choices: [
      "\\(4\\in A\\) and \\(5\\notin A\\)",
      "\\(5\\in A\\) and \\(4\\notin A\\)",
      "\\(4\\notin A\\) and \\(6\\notin A\\)",
      "\\(2\\in A\\) and \\(6\\notin A\\)"
    ],
    answer: 0,
    explanation: "\\(\\in\\) reads “is an element of” (is in); \\(\\notin\\) is “is not in.” Since \\(A=\\{2,4,6\\}\\), the number \\(4\\) is in it (\\(4\\in A\\)) but \\(5\\) is not (\\(5\\notin A\\)).",
    whyMatters: "Membership is the most basic question you can ask about a set — “is this thing in or out?” Every operation ahead is defined in terms of \\(\\in\\).",
    realWorld: "Checking a whitelist: is this email address in the allowed set, or not?",
    source: "Sets" },

  { id: "ch2-empty-set", chapter: 2, topic: "What is a set", type: "mc", rank: 15,
    prompt: "The **empty set**, written \\(\\emptyset\\) (or \\(\\{\\}\\)), is…",
    choices: [
      "the set with no elements at all",
      "the set \\(\\{0\\}\\) containing the number zero",
      "a set that contains everything",
      "not a real set"
    ],
    answer: 0,
    explanation: "\\(\\emptyset=\\{\\}\\) is the set with **nothing inside** — zero elements. Careful: \\(\\emptyset\\) is *not* the same as \\(\\{0\\}\\); the set \\(\\{0\\}\\) has one element (the number \\(0\\)) and \\(\\{\\emptyset\\}\\) has one element (the empty set itself).",
    whyMatters: "The empty set is the “zero” of set theory — it shows up in nearly every proof and definition. Confusing \\(\\emptyset\\) with \\(\\{0\\}\\) or \\(\\{\\emptyset\\}\\) is a classic slip.",
    realWorld: "Your shopping cart before you add anything: a real, valid cart that happens to hold nothing.",
    source: "Sets" },

  { id: "ch2-cardinality", chapter: 2, topic: "What is a set", type: "fib", rank: 10,
    prompt: "The **cardinality** of \\(A=\\{7,8,9,10\\}\\), written \\(|A|\\), is the number of elements in \\(A\\). What is \\(|A|\\)?",
    accept: ["4", "four"],
    explanation: "\\(|A|\\) just means **how many elements** \\(A\\) has — count them. Here \\(A=\\{7,8,9,10\\}\\) has \\(4\\) elements, so \\(|A|=4\\). (The bars are the same-looking symbol as absolute value, but the meaning is “size of the set.”)",
    whyMatters: "Cardinality is how we measure the “size” of a set, and it powers big ideas later — like why the power set of an \\(n\\)-element set has \\(2^n\\) members.",
    realWorld: "The item count on your shopping cart badge: it's the cardinality of the set of things in your cart.",
    source: "Sets" },

  { id: "ch2-subset-def", chapter: 2, topic: "Subsets", type: "mc", rank: 15,
    prompt: "“\\(A\\subseteq B\\)” (A is a **subset** of B) means…",
    choices: [
      "every element of \\(A\\) is also an element of \\(B\\)",
      "\\(A\\) and \\(B\\) have no elements in common",
      "\\(A\\) is bigger than \\(B\\)",
      "\\(A\\) and \\(B\\) are exactly equal"
    ],
    answer: 0,
    explanation: "\\(A\\subseteq B\\) says **everything in \\(A\\) is also in \\(B\\)** — \\(A\\) sits entirely inside \\(B\\). For example \\(\\{1,2\\}\\subseteq\\{1,2,3\\}\\). It does *not* require them to be equal; \\(B\\) is allowed to have extra stuff.",
    whyMatters: "“Subset” is how we say one collection is contained in another — the backbone of comparing sets, and of proving two sets are equal (show each is a subset of the other).",
    realWorld: "Everyone in the “admins” group is also in the “users” group: admins \\(\\subseteq\\) users.",
    source: "Sets" },

  { id: "ch2-proper-subset", chapter: 2, topic: "Subsets", type: "mc", rank: 25,
    prompt: "What's the difference between \\(A\\subseteq B\\) and a **proper subset** \\(A\\subsetneq B\\) (also written \\(A\\subset B\\))?",
    choices: [
      "\\(A\\subsetneq B\\) means \\(A\\subseteq B\\) **and** \\(A\\neq B\\) (B has at least one extra element)",
      "they mean exactly the same thing",
      "\\(A\\subsetneq B\\) allows \\(A=B\\), but \\(A\\subseteq B\\) does not",
      "\\(A\\subsetneq B\\) means \\(A\\) and \\(B\\) are disjoint"
    ],
    answer: 0,
    explanation: "\\(A\\subseteq B\\) allows \\(A\\) to equal \\(B\\). A **proper** subset \\(A\\subsetneq B\\) rules that out: \\(A\\) is inside \\(B\\) *and* \\(B\\) has something \\(A\\) lacks, so \\(A\\neq B\\). Compare \\(\\le\\) (allows equal) versus \\(<\\) (strictly less) — same idea for sets.",
    whyMatters: "The “proper” distinction is exactly the set version of \\(<\\) vs \\(\\le\\). It matters whenever you need one set to be *strictly* smaller, not just contained.",
    realWorld: "“All fingers are body parts, but not all body parts are fingers” — fingers is a *proper* subset of body parts.",
    source: "Sets" },

  { id: "ch2-empty-subset", chapter: 2, topic: "Subsets", type: "tf", rank: 25,
    prompt: "True or false: the empty set \\(\\emptyset\\) is a subset of **every** set — including itself.",
    answer: true,
    explanation: "True. \\(\\emptyset\\subseteq B\\) asks “is every element of \\(\\emptyset\\) also in \\(B\\)?” Since \\(\\emptyset\\) has **no** elements, there's nothing that could fail the test, so it's automatically true (this is **vacuous truth** from the logic module). So \\(\\emptyset\\subseteq B\\) for any \\(B\\).",
    whyMatters: "This is the most common “wait, why?” in set theory, and it's a direct payoff of understanding vacuous truth. It also explains why \\(\\emptyset\\) always shows up in the power set.",
    realWorld: "An empty box fits inside any box — there's nothing sticking out that could stop it.",
    source: "Sets" },

  { id: "ch2-union", chapter: 2, topic: "Set operations", type: "mc", rank: 15,
    prompt: "The **union** \\(A\\cup B\\) is the set of elements that are…",
    choices: [
      "in \\(A\\), or in \\(B\\), or in both (everything from either set)",
      "in both \\(A\\) and \\(B\\) at the same time",
      "in \\(A\\) but not \\(B\\)",
      "in neither \\(A\\) nor \\(B\\)"
    ],
    answer: 0,
    explanation: "**Union = OR = combine everything.** \\(A\\cup B\\) collects every element that's in \\(A\\) or in \\(B\\) (or both). For example \\(\\{1,2,3\\}\\cup\\{3,4\\}=\\{1,2,3,4\\}\\) — the shared \\(3\\) is listed just once, because it's a set.",
    whyMatters: "Union is “pool it all together.” It pairs with the OR you met in logic — same word, applied to collections instead of true/false.",
    realWorld: "Merging two friends' playlists into one: you get every song that's on either list.",
    source: "Sets" },

  { id: "ch2-intersection", chapter: 2, topic: "Set operations", type: "mc", rank: 15,
    prompt: "The **intersection** \\(A\\cap B\\) is the set of elements that are…",
    choices: [
      "in both \\(A\\) and \\(B\\) at the same time",
      "in \\(A\\), or in \\(B\\), or in both",
      "in \\(A\\) but not in \\(B\\)",
      "in neither set"
    ],
    answer: 0,
    explanation: "**Intersection = AND = the overlap.** \\(A\\cap B\\) keeps only the elements found in **both** sets. For example \\(\\{1,2,3\\}\\cap\\{3,4\\}=\\{3\\}\\) — only the \\(3\\) is in both. If two sets share nothing, \\(A\\cap B=\\emptyset\\) and we call them **disjoint**.",
    whyMatters: "Intersection is “what do they have in common?” It pairs with the AND from logic and is the tool for finding overlap.",
    realWorld: "Friends you and a buddy have in common: the intersection of your two friend lists.",
    source: "Sets" },

  { id: "ch2-set-difference", chapter: 2, topic: "Set operations", type: "fib", rank: 20,
    prompt: "The **set difference** \\(A\\setminus B\\) (also written \\(A-B\\)) means “everything in \\(A\\) that is **not** in \\(B\\).” If \\(A=\\{1,2,3,4\\}\\) and \\(B=\\{3,4,5\\}\\), what is \\(A\\setminus B\\)? Write it like \\(\\{1,2\\}\\).",
    accept: ["{1,2}", "{1, 2}", "{2,1}", "1,2", "{1,2 }"],
    acceptRegex: "^\\{?\\s*1\\s*,\\s*2\\s*\\}?$",
    explanation: "**Difference = start with \\(A\\), then throw out anything that's in \\(B\\).** From \\(A=\\{1,2,3,4\\}\\) remove \\(3\\) and \\(4\\) (they're in \\(B\\)); the \\(5\\) in \\(B\\) is irrelevant since it isn't in \\(A\\). Left with \\(\\{1,2\\}\\). Note \\(A\\setminus B\\) is usually *not* the same as \\(B\\setminus A\\).",
    whyMatters: "Difference is “subtract one set from another” — the go-to for “what's in the first but not the second,” like finding items to remove.",
    realWorld: "Songs on your old playlist that aren't on the new one: old \\(\\setminus\\) new.",
    source: "Sets" },

  { id: "ch2-complement", chapter: 2, topic: "Set operations", type: "mc", rank: 25,
    prompt: "Working inside a fixed **universe** \\(U\\) (all the things under discussion), the **complement** \\(\\overline{A}\\) is…",
    choices: [
      "everything in \\(U\\) that is **not** in \\(A\\)",
      "everything in \\(A\\)",
      "the empty set",
      "everything in both \\(A\\) and \\(U\\)"
    ],
    answer: 0,
    explanation: "\\(\\overline{A}\\) (say “A-complement” or “not A”) is **everything outside \\(A\\)**, within the agreed universe \\(U\\). Formally \\(\\overline{A}=U\\setminus A\\). If \\(U=\\{1,2,3,4,5\\}\\) and \\(A=\\{1,2\\}\\), then \\(\\overline{A}=\\{3,4,5\\}\\). You must know \\(U\\) for complement to mean anything.",
    whyMatters: "Complement is the set version of NOT. It only makes sense relative to a universe — a subtlety that trips people up constantly.",
    realWorld: "In a deck of cards (the universe), the complement of “the hearts” is “all the non-hearts” (spades, clubs, diamonds).",
    source: "Sets" },

  { id: "ch2-venn-regions", chapter: 2, topic: "Set operations", type: "mc", rank: 30,
    prompt: "In this **Venn diagram**, two overlapping circles \\(A\\) and \\(B\\) split the space into regions. The shaded football-shaped middle is which set?",
    svg: "<svg viewBox=\"0 0 320 200\" xmlns=\"http://www.w3.org/2000/svg\" role=\"img\" font-family=\"Georgia, 'Times New Roman', serif\">\n  <rect x=\"6\" y=\"6\" width=\"308\" height=\"188\" rx=\"8\" fill=\"var(--panel)\" stroke=\"var(--line)\"/>\n  <text x=\"20\" y=\"26\" font-size=\"13\" fill=\"var(--muted)\">U</text>\n  <defs><clipPath id=\"ch2clipA\"><circle cx=\"128\" cy=\"104\" r=\"66\"/></clipPath></defs>\n  <circle cx=\"128\" cy=\"104\" r=\"66\" fill=\"var(--brand-soft)\" stroke=\"var(--brand)\" stroke-width=\"2\"/>\n  <circle cx=\"196\" cy=\"104\" r=\"66\" fill=\"var(--brand-soft)\" stroke=\"var(--brand)\" stroke-width=\"2\" fill-opacity=\"0.6\"/>\n  <circle cx=\"196\" cy=\"104\" r=\"66\" fill=\"var(--brand)\" fill-opacity=\"0.55\" stroke=\"none\" clip-path=\"url(#ch2clipA)\"/>\n  <text x=\"92\" y=\"110\" font-size=\"17\" font-style=\"italic\" fill=\"var(--ink)\">A</text>\n  <text x=\"228\" y=\"110\" font-size=\"17\" font-style=\"italic\" fill=\"var(--ink)\">B</text>\n</svg>",
    choices: [
      "the intersection \\(A\\cap B\\) — the elements in both",
      "the union \\(A\\cup B\\) — the elements in either",
      "the difference \\(A\\setminus B\\)",
      "the complement \\(\\overline{A}\\)"
    ],
    answer: 0,
    explanation: "The **overlap** (the lens/football shape where the circles cross) is exactly the elements shared by both, so it's the **intersection** \\(A\\cap B\\). The whole colored area of *both* circles together would be the **union** \\(A\\cup B\\); the left crescent alone (in \\(A\\) but not \\(B\\)) is \\(A\\setminus B\\).",
    whyMatters: "Venn diagrams turn abstract set operations into pictures — the fastest way to *see* what union, intersection, difference, and complement actually do.",
    realWorld: "Any “find the overlap” chart — e.g. people who like both coffee and tea sit in the middle lens of a Venn diagram.",
    source: "Sets" },

  { id: "ch2-setbuilder", chapter: 2, topic: "Set-builder", type: "mc", rank: 20,
    prompt: "Read this **set-builder** notation out loud: \\(\\{x \\mid x \\text{ is an even number between } 1 \\text{ and } 9\\}\\). Which set is it?",
    choices: [
      "\\(\\{2,4,6,8\\}\\)",
      "\\(\\{1,3,5,7,9\\}\\)",
      "\\(\\{1,2,3,4,5,6,7,8,9\\}\\)",
      "\\(\\{2,4,6,8,10\\}\\)"
    ],
    answer: 0,
    explanation: "Set-builder reads “the set of all \\(x\\) **such that** (that's the \\(\\mid\\)) some condition holds.” Here: all \\(x\\) that are even and strictly between \\(1\\) and \\(9\\) → \\(\\{2,4,6,8\\}\\). The part before \\(\\mid\\) is the *shape* of a member; the part after is the *rule* it must pass.",
    whyMatters: "Set-builder is how infinite or rule-based sets get written compactly — you can't list all evens, but \\(\\{x\\mid x\\text{ is even}\\}\\) nails them exactly. It's everywhere in CS.",
    realWorld: "A database query: `SELECT x WHERE x is even` is literally set-builder notation with a `WHERE` in place of the bar.",
    source: "Sets" },

  { id: "ch2-powerset-count", chapter: 2, topic: "Power sets", type: "mc", rank: 30,
    prompt: "The **power set** \\(\\mathcal{P}(A)\\) is the set of **all subsets** of \\(A\\). If \\(A=\\{a,b,c\\}\\) has \\(3\\) elements, how many subsets does it have — i.e. what is \\(|\\mathcal{P}(A)|\\)?",
    choices: [
      "\\(8\\), because \\(|\\mathcal{P}(A)|=2^{|A|}=2^3\\)",
      "\\(3\\), the same as \\(|A|\\)",
      "\\(6\\), which is \\(3\\times 2\\)",
      "\\(9\\), which is \\(3^2\\)"
    ],
    answer: 0,
    explanation: "For each element you make one yes/no choice — “in this subset or not?” With \\(3\\) elements that's \\(2\\times2\\times2=2^3=8\\) subsets. In general \\(|\\mathcal{P}(A)|=2^{|A|}\\). For \\(\\{a,b,c\\}\\) they are \\(\\emptyset,\\{a\\},\\{b\\},\\{c\\},\\{a,b\\},\\{a,c\\},\\{b,c\\},\\{a,b,c\\}\\) — don't forget \\(\\emptyset\\) and \\(A\\) itself.",
    whyMatters: "That \\(2^n\\) growth is the same explosion behind truth tables and, later, why brute-forcing all subsets is expensive — the seed of the whole P-vs-NP story.",
    realWorld: "Choosing which toppings to put on a pizza: with \\(n\\) toppings there are \\(2^n\\) possible pizzas (including the plain, no-topping one).",
    source: "Sets" },

  { id: "ch2-powerset-empty", chapter: 2, topic: "Power sets", type: "tf", rank: 30,
    prompt: "True or false: for **any** set \\(A\\), its power set \\(\\mathcal{P}(A)\\) always contains at least two elements: \\(\\emptyset\\) and \\(A\\) itself.",
    answer: false,
    explanation: "False — because when \\(A=\\emptyset\\), the two “both” collapse into one. \\(\\mathcal{P}(\\emptyset)=\\{\\emptyset\\}\\), a set with just **one** element (the empty set), since \\(\\emptyset\\) and “\\(A\\) itself” are the same thing here. For every *non-empty* \\(A\\) you do get at least two. Note \\(|\\mathcal{P}(\\emptyset)|=2^0=1\\), which checks out.",
    whyMatters: "Edge cases like \\(A=\\emptyset\\) are where sloppy reasoning breaks. This one also reinforces that \\(\\emptyset\\) is a genuine element you can put inside another set.",
    realWorld: "Pizza with zero available toppings: there's exactly one possible pizza — the plain one — matching \\(2^0=1\\).",
    source: "Sets" },

  { id: "ch2-cartesian", chapter: 2, topic: "Cartesian product", type: "mc", rank: 30,
    prompt: "The **Cartesian product** \\(A\\times B\\) is the set of all **ordered pairs** \\((a,b)\\) with \\(a\\in A\\) and \\(b\\in B\\). If \\(A=\\{1,2\\}\\) and \\(B=\\{x,y\\}\\), what is \\(A\\times B\\)?",
    choices: [
      "\\(\\{(1,x),(1,y),(2,x),(2,y)\\}\\)",
      "\\(\\{1,2,x,y\\}\\)",
      "\\(\\{(1,2),(x,y)\\}\\)",
      "\\(\\{(x,1),(y,2)\\}\\)"
    ],
    answer: 0,
    explanation: "\\(A\\times B\\) pairs **every** element of \\(A\\) with **every** element of \\(B\\), keeping the order (first from \\(A\\), second from \\(B\\)). That's \\(2\\times2=4\\) pairs: \\((1,x),(1,y),(2,x),(2,y)\\). In general \\(|A\\times B|=|A|\\cdot|B|\\). Unlike a set's elements, the *order inside a pair* matters: \\((1,x)\\neq(x,1)\\).",
    whyMatters: "Cartesian products build grids, coordinates, and tables — and they're how machine states, transition tables, and relations are defined later on.",
    realWorld: "A restaurant combo menu: every main paired with every drink. 3 mains × 4 drinks = 12 combos — that's a Cartesian product.",
    source: "Sets" },

  { id: "ch2-ops-notin-order", chapter: 2, topic: "Set operations", type: "order", rank: 25,
    prompt: "Let \\(A=\\{1,2,3,4\\}\\) and \\(B=\\{3,4,5,6\\}\\). Order these results from the **smallest** set (fewest elements) to the **largest**.",
    items: [
      "\\(A\\cap B=\\{3,4\\}\\) — 2 elements (the overlap)",
      "\\(A\\setminus B=\\{1,2\\}\\) — 2 elements, tie broken by listing next",
      "\\(A=\\{1,2,3,4\\}\\) — 4 elements",
      "\\(A\\cup B=\\{1,2,3,4,5,6\\}\\) — 6 elements (everything)"
    ],
    explanation: "The overlap \\(A\\cap B\\) is smallest, and \\(A\\setminus B\\) (in \\(A\\) but not \\(B\\)) also has \\(2\\); \\(A\\) alone has \\(4\\); and the union — everything from either set — is biggest at \\(6\\). Union is always at least as big as either set; intersection is always at most as big as either set.",
    whyMatters: "Seeing how the operations compare in size builds intuition: \\(\\cap\\) can only shrink or tie, \\(\\cup\\) can only grow or tie. That ordering sense catches a lot of mistakes.",
    source: "Sets" },

  /* ---- discussion: union vs intersection, "students taking Math and/or CS" ---- */
  { id: "disc-ch2-union-intersection", chapter: 2, topic: "Set operations", type: "discussion", rank: 25,
    prompt: "A class has these students. Let \\(M\\) = students taking **Math** and \\(C\\) = students taking **CS**.\n\n\\(M=\\{\\text{Ana, Ben, Cal, Dee}\\}\\)\n\\(C=\\{\\text{Cal, Dee, Eve}\\}\\)\n\nLet's work out who's in each combined group, step by step.",
    steps: [
      { prompt: "Who is taking **Math AND CS** — that is, \\(M\\cap C\\)?", type: "mc",
        choices: [
          "{Cal, Dee} — the students in both lists",
          "{Ana, Ben, Cal, Dee, Eve} — everyone in either list",
          "{Ana, Ben} — the Math-only students"
        ], answer: 0,
        explain: "Intersection = AND = the overlap. Scan for names in **both** lists: Cal and Dee are on each, so \\(M\\cap C=\\{\\text{Cal, Dee}\\}\\)." },
      { prompt: "Who is taking **Math OR CS** (or both) — that is, \\(M\\cup C\\)?", type: "mc",
        choices: [
          "{Ana, Ben, Cal, Dee, Eve} — everyone in either list, each listed once",
          "{Cal, Dee} — only the students in both",
          "{Ana, Ben, Cal, Dee, Eve, Cal, Dee} — with Cal and Dee listed twice"
        ], answer: 0,
        explain: "Union = OR = pool everyone together. Take every name from either list; Cal and Dee appear in both but you write each **once** (it's a set): \\(M\\cup C=\\{\\text{Ana, Ben, Cal, Dee, Eve}\\}\\)." },
      { prompt: "How big is the union — what is \\(|M\\cup C|\\)?", type: "mc",
        choices: [
          "5 — and note it's NOT \\(|M|+|C|=4+3=7\\), because Cal and Dee were double-counted",
          "7 — just add the two sizes, \\(4+3\\)",
          "2 — the size of the overlap"
        ], answer: 0,
        explain: "The union has \\(5\\) names. Adding \\(|M|+|C|=7\\) counts Cal and Dee twice, so you subtract the \\(2\\) shared students: \\(5=4+3-2\\). That correction is the **inclusion–exclusion** idea: \\(|M\\cup C|=|M|+|C|-|M\\cap C|\\)." },
      { prompt: "Who is taking **Math but NOT CS** — the difference \\(M\\setminus C\\)?", type: "mc",
        choices: [
          "{Ana, Ben} — start with M, remove anyone also in C",
          "{Cal, Dee} — the students in both",
          "{Eve} — the CS-only student"
        ], answer: 0,
        explain: "Difference = start with \\(M=\\{\\text{Ana, Ben, Cal, Dee}\\}\\) and drop everyone who's also in \\(C\\) (Cal, Dee). Left with \\(\\{\\text{Ana, Ben}\\}\\). (Eve would be in \\(C\\setminus M\\), the other direction.)" }
    ],
    explanation: "**Intersection** \\(M\\cap C\\) is the overlap (in both); **union** \\(M\\cup C\\) pools everyone (in either), listing shared names once; **difference** \\(M\\setminus C\\) is “in the first, minus the second.” And \\(|M\\cup C|=|M|+|C|-|M\\cap C|\\) so you don't double-count the overlap.",
    whyMatters: "AND vs OR is the exact place beginners mix up \\(\\cap\\) and \\(\\cup\\). Anchoring them to a concrete roster — and seeing why you subtract the overlap — makes the difference stick.",
    realWorld: "Every CRM, email tool, or ad platform does this: “people who opened AND clicked” (intersection) vs “opened OR clicked” (union), with de-duping so nobody is counted twice.",
    source: "Sets" }

]);
