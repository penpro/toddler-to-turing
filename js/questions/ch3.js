/* Module 3 — Functions & Relations. A function is an input→output rule where
   each input has EXACTLY ONE output (the vending-machine test). Then domain /
   codomain / range, and the three big shapes: injective (one-to-one), surjective
   (onto), bijective (both → invertible). Finally relations as sets of ordered
   pairs, and equivalence relations (sorting things into buckets).
   Beginner-first; analogy-driven. Mapping pictures are raw <svg> with CSS-var
   colors so they adapt to light/dark. Inner quotes use curly “ ” to avoid
   escaping. */
TOC.addQuestions([

  /* =========================  What is a function  ========================= */

  { id: "ch3-function-what", chapter: 3, topic: "What is a function", type: "mc", rank: 0,
    prompt: "A **function** is a rule that takes an input and gives back an output. The one rule it must obey is…",
    choices: [
      "each input has **exactly one** output — same input, same result, every time",
      "each input can give several different outputs",
      "every output must come from exactly one input",
      "the inputs and outputs have to be numbers"
    ],
    answer: 0,
    explanation: "A function is the **vending-machine** promise: press button B3, you always get the *same* snack. One input is never allowed to map to two different outputs. (Inputs and outputs don't have to be numbers — they can be anything.)",
    whyMatters: "“Exactly one output per input” is the whole definition. Almost everything ahead — injective, onto, inverses — is just asking finer questions about this one rule.",
    realWorld: "A function is like a program with no randomness: same arguments in, same value out, every call.",
    source: "Functions" },

  { id: "ch3-function-notation", chapter: 3, topic: "What is a function", type: "fib", rank: 10,
    prompt: "We write \\(f:A\\to B\\) for a function from \\(A\\) to \\(B\\), and \\(f(a)=b\\) to say “\\(f\\) sends input \\(a\\) to output ___.” Fill in the blank with the letter.",
    accept: ["b", "B"],
    explanation: "\\(f(a)=b\\) reads “\\(f\\) of \\(a\\) equals \\(b\\)” — feed in \\(a\\), get out \\(b\\). And \\(f:A\\to B\\) says the inputs live in \\(A\\) and the outputs live in \\(B\\); the arrow points from the input side to the output side.",
    whyMatters: "This is the standard way every function is introduced. Once \\(A\\to B\\) reads as “inputs \\(\\to\\) outputs,” the definitions of domain, codomain, and range fall right out of it.",
    source: "Functions" },

  { id: "ch3-vending-test", chapter: 3, topic: "What is a function", type: "tf", rank: 10,
    prompt: "A machine where pressing the **same** button sometimes drops chips and sometimes drops a candy bar still counts as a function.",
    answer: false,
    explanation: "False. That breaks the one rule: the same input (button) gave two different outputs. A function must be **deterministic** — one input, one fixed output. A machine that behaves unpredictably is not a function.",
    realWorld: "It's the difference between a reliable API endpoint and a flaky one that returns different things for the identical request.",
    source: "Functions" },

  { id: "ch3-is-it-a-function-svg", chapter: 3, topic: "What is a function", type: "mc", rank: 20,
    prompt: "Look at the mapping below. Input \\(a\\) has **two** arrows leaving it (to \\(1\\) and to \\(2\\)). Is this a function from the left set to the right set?",
    svg: '<svg viewBox="0 0 300 190" xmlns="http://www.w3.org/2000/svg" role="img" font-family="Georgia, \'Times New Roman\', serif">\
<text x="80" y="24" text-anchor="middle" font-size="13" fill="var(--muted)">inputs</text>\
<text x="220" y="24" text-anchor="middle" font-size="13" fill="var(--muted)">outputs</text>\
<line x1="92" y1="60" x2="208" y2="60" stroke="var(--brand)" stroke-width="2" marker-end="url(#a3)"/>\
<line x1="92" y1="60" x2="208" y2="110" stroke="var(--brand)" stroke-width="2" marker-end="url(#a3)"/>\
<line x1="92" y1="110" x2="208" y2="160" stroke="var(--ink-soft)" stroke-width="2" marker-end="url(#a3)"/>\
<circle cx="80" cy="60" r="16" fill="var(--panel)" stroke="var(--ink)" stroke-width="2"/>\
<text x="80" y="65" text-anchor="middle" font-size="15" font-style="italic" fill="var(--ink)">a</text>\
<circle cx="80" cy="110" r="16" fill="var(--panel)" stroke="var(--ink)" stroke-width="2"/>\
<text x="80" y="115" text-anchor="middle" font-size="15" font-style="italic" fill="var(--ink)">b</text>\
<circle cx="220" cy="60" r="16" fill="var(--panel)" stroke="var(--ink)" stroke-width="2"/>\
<text x="220" y="65" text-anchor="middle" font-size="15" fill="var(--ink)">1</text>\
<circle cx="220" cy="110" r="16" fill="var(--panel)" stroke="var(--ink)" stroke-width="2"/>\
<text x="220" y="115" text-anchor="middle" font-size="15" fill="var(--ink)">2</text>\
<circle cx="220" cy="160" r="16" fill="var(--panel)" stroke="var(--ink)" stroke-width="2"/>\
<text x="220" y="165" text-anchor="middle" font-size="15" fill="var(--ink)">3</text>\
<defs><marker id="a3" viewBox="0 0 10 10" refX="8.5" refY="5" markerWidth="7" markerHeight="7" orient="auto-start-reverse"><path d="M0,0 L10,5 L0,10 z" fill="var(--ink-soft)"/></marker></defs>\
</svg>',
    choices: [
      "No — \\(a\\) points to two outputs, so the “exactly one output” rule is broken",
      "Yes — every output is used, so it's fine",
      "Yes — as long as every input has *at least* one arrow",
      "No — because \\(3\\) has no arrow coming in"
    ],
    answer: 0,
    explanation: "The killer is on the **input** side: \\(a\\) has two arrows leaving it, so \\(a\\) has two outputs — not allowed. (An unused output like \\(3\\) is perfectly fine; functions only forbid an input from having two outputs, never an output from being skipped.)",
    whyMatters: "The “is this a function?” check always looks at the inputs: **each input needs exactly one arrow out.** Skipped or doubled-up *outputs* are somebody else's problem (that's onto / one-to-one).",
    source: "Functions" },

  /* =====================  Domain, codomain, range  ===================== */

  { id: "ch3-domain-def", chapter: 3, topic: "Domain & range", type: "mc", rank: 10,
    prompt: "For \\(f:A\\to B\\), the **domain** is…",
    choices: [
      "\\(A\\) — the set of all allowed inputs",
      "\\(B\\) — the set of all allowed outputs",
      "only the outputs that actually get hit",
      "the single input you happen to be plugging in"
    ],
    answer: 0,
    explanation: "The **domain** is the input set \\(A\\) — everything you're allowed to feed in. Think of it as the full list of buttons on the vending machine.",
    whyMatters: "Domain (inputs), codomain (allowed outputs), and range (outputs actually used) are three different sets that beginners constantly blur together — pinning them down now saves a lot of confusion later.",
    source: "Functions" },

  { id: "ch3-codomain-range", chapter: 3, topic: "Domain & range", type: "mc", rank: 20,
    prompt: "The **codomain** and the **range** of \\(f:A\\to B\\) differ how?",
    choices: [
      "codomain = all of \\(B\\) (every output *allowed*); range = only the outputs actually *hit* by some input",
      "they're two words for exactly the same set",
      "codomain is the inputs; range is the outputs",
      "range is bigger than the codomain"
    ],
    answer: 0,
    explanation: "The **codomain** \\(B\\) is the whole “menu” of possible outputs you declared. The **range** is the part of that menu that actually gets ordered — the set \\(\\{f(a)\\mid a\\in A\\}\\). The range always sits **inside** the codomain, and can be smaller.",
    whyMatters: "This exact gap is what “onto” (surjective) is about: a function is onto precisely when its range fills up the *entire* codomain — nothing on the menu goes unused.",
    realWorld: "Codomain = every color the printer *could* print; range = the colors that actually showed up on your page.",
    source: "Functions" },

  { id: "ch3-range-compute", chapter: 3, topic: "Domain & range", type: "fib", rank: 20,
    prompt: "Let \\(f:\\{1,2,3\\}\\to\\{1,2,3,4,5\\}\\) be given by \\(f(1)=2,\\ f(2)=4,\\ f(3)=2\\). Write the **range** of \\(f\\) as a set (e.g. `{a,b}`).",
    accept: ["{2,4}", "{4,2}", "{2, 4}", "{4, 2}", "2,4", "4,2"],
    explanation: "The range is the set of outputs that actually appear: \\(f\\) hits \\(2\\) (twice) and \\(4\\). So the range is \\(\\{2,4\\}\\). The codomain was \\(\\{1,2,3,4,5\\}\\), so \\(1,3,5\\) are allowed but never used — the range is a strict subset of the codomain.",
    whyMatters: "Listing the range is a concrete, do-it-by-hand skill: sweep every input, collect the outputs, drop duplicates. It makes the codomain-vs-range distinction click.",
    source: "Functions" },

  /* ===================  Injective (one-to-one)  =================== */

  { id: "ch3-injective-def", chapter: 3, topic: "Injective / surjective / bijective", type: "mc", rank: 20,
    prompt: "A function is **injective** (one-to-one) when…",
    choices: [
      "different inputs always give different outputs — no two inputs collide on the same output",
      "every output is used at least once",
      "every input has exactly one output",
      "the domain and codomain are the same set"
    ],
    answer: 0,
    explanation: "**Injective = no collisions.** If \\(a\\neq a'\\) then \\(f(a)\\neq f(a')\\). Equivalently: whenever two outputs are equal, the inputs must have been equal too. (“Every input has exactly one output” is just the definition of *function* — every function has that.)",
    whyMatters: "Injective is the “no two things share a slot” property. It's the mathematical heart of assigning unique IDs, and it's exactly what lets a function be **undone**.",
    realWorld: "Social-security numbers are meant to be injective: no two different people get the same number.",
    source: "Injective" },

  { id: "ch3-injective-svg", chapter: 3, topic: "Injective / surjective / bijective", type: "mc", rank: 30,
    prompt: "Is the mapping below **injective** (one-to-one)?",
    svg: '<svg viewBox="0 0 300 200" xmlns="http://www.w3.org/2000/svg" role="img" font-family="Georgia, \'Times New Roman\', serif">\
<text x="80" y="22" text-anchor="middle" font-size="13" fill="var(--muted)">inputs</text>\
<text x="220" y="22" text-anchor="middle" font-size="13" fill="var(--muted)">outputs</text>\
<line x1="92" y1="55" x2="208" y2="80" stroke="var(--ink-soft)" stroke-width="2" marker-end="url(#a3b)"/>\
<line x1="92" y1="105" x2="208" y2="130" stroke="var(--ink-soft)" stroke-width="2" marker-end="url(#a3b)"/>\
<line x1="92" y1="155" x2="208" y2="130" stroke="var(--brand)" stroke-width="2" marker-end="url(#a3b)"/>\
<circle cx="80" cy="55" r="16" fill="var(--panel)" stroke="var(--ink)" stroke-width="2"/>\
<text x="80" y="60" text-anchor="middle" font-size="15" font-style="italic" fill="var(--ink)">a</text>\
<circle cx="80" cy="105" r="16" fill="var(--panel)" stroke="var(--ink)" stroke-width="2"/>\
<text x="80" y="110" text-anchor="middle" font-size="15" font-style="italic" fill="var(--ink)">b</text>\
<circle cx="80" cy="155" r="16" fill="var(--panel)" stroke="var(--ink)" stroke-width="2"/>\
<text x="80" y="160" text-anchor="middle" font-size="15" font-style="italic" fill="var(--ink)">c</text>\
<circle cx="220" cy="55" r="16" fill="var(--panel)" stroke="var(--ink)" stroke-width="2"/>\
<text x="220" y="60" text-anchor="middle" font-size="15" fill="var(--ink)">1</text>\
<circle cx="220" cy="105" r="16" fill="var(--panel)" stroke="var(--ink)" stroke-width="2"/>\
<text x="220" y="110" text-anchor="middle" font-size="15" fill="var(--ink)">2</text>\
<circle cx="220" cy="155" r="16" fill="var(--panel)" stroke="var(--ink)" stroke-width="2"/>\
<text x="220" y="160" text-anchor="middle" font-size="15" fill="var(--ink)">3</text>\
<defs><marker id="a3b" viewBox="0 0 10 10" refX="8.5" refY="5" markerWidth="7" markerHeight="7" orient="auto-start-reverse"><path d="M0,0 L10,5 L0,10 z" fill="var(--ink-soft)"/></marker></defs>\
</svg>',
    choices: [
      "No — inputs \\(b\\) and \\(c\\) both point to output \\(2\\), so two inputs collide",
      "Yes — every input has exactly one arrow",
      "Yes — because output \\(1\\) is used",
      "No — because output \\(3\\) is never hit"
    ],
    answer: 0,
    explanation: "Injective means **no two inputs share an output**. Here \\(b\\) and \\(c\\) both land on \\(2\\) — a collision — so it is **not** injective. (Output \\(3\\) being skipped is about *onto*, not one-to-one.)",
    whyMatters: "The visual test for injective is simple: look at the output dots and make sure **no dot has two arrows arriving.** One double-arrow-in and injectivity is dead.",
    source: "Injective" },

  /* ===================  Surjective (onto)  =================== */

  { id: "ch3-surjective-def", chapter: 3, topic: "Injective / surjective / bijective", type: "mc", rank: 20,
    prompt: "A function \\(f:A\\to B\\) is **surjective** (onto) when…",
    choices: [
      "every element of the codomain \\(B\\) is hit by at least one input — nothing on the menu is left unused",
      "different inputs always give different outputs",
      "every input has exactly one output",
      "the range is smaller than the codomain"
    ],
    answer: 0,
    explanation: "**Surjective = every output gets hit.** For each \\(b\\in B\\) there's at least one \\(a\\) with \\(f(a)=b\\). Said another way: the **range equals the whole codomain**. (Choice about different inputs → different outputs is *injective*, a separate property.)",
    whyMatters: "Onto is the “nothing wasted / full coverage” property. Injective and surjective are the two independent halves that combine into a bijection.",
    realWorld: "A seating plan is onto if **every seat** ends up occupied — no empty chairs left in the room.",
    source: "Surjective" },

  { id: "ch3-surjective-svg", chapter: 3, topic: "Injective / surjective / bijective", type: "mc", rank: 30,
    prompt: "Is the mapping below **surjective** (onto)? (Both outputs on the right are the entire codomain.)",
    svg: '<svg viewBox="0 0 300 200" xmlns="http://www.w3.org/2000/svg" role="img" font-family="Georgia, \'Times New Roman\', serif">\
<text x="80" y="22" text-anchor="middle" font-size="13" fill="var(--muted)">inputs</text>\
<text x="220" y="22" text-anchor="middle" font-size="13" fill="var(--muted)">outputs</text>\
<line x1="92" y1="55" x2="208" y2="75" stroke="var(--ink-soft)" stroke-width="2" marker-end="url(#a3c)"/>\
<line x1="92" y1="105" x2="208" y2="75" stroke="var(--ink-soft)" stroke-width="2" marker-end="url(#a3c)"/>\
<line x1="92" y1="155" x2="208" y2="135" stroke="var(--ink-soft)" stroke-width="2" marker-end="url(#a3c)"/>\
<circle cx="80" cy="55" r="16" fill="var(--panel)" stroke="var(--ink)" stroke-width="2"/>\
<text x="80" y="60" text-anchor="middle" font-size="15" font-style="italic" fill="var(--ink)">a</text>\
<circle cx="80" cy="105" r="16" fill="var(--panel)" stroke="var(--ink)" stroke-width="2"/>\
<text x="80" y="110" text-anchor="middle" font-size="15" font-style="italic" fill="var(--ink)">b</text>\
<circle cx="80" cy="155" r="16" fill="var(--panel)" stroke="var(--ink)" stroke-width="2"/>\
<text x="80" y="160" text-anchor="middle" font-size="15" font-style="italic" fill="var(--ink)">c</text>\
<circle cx="220" cy="75" r="16" fill="var(--panel)" stroke="var(--ink)" stroke-width="2"/>\
<text x="220" y="80" text-anchor="middle" font-size="15" fill="var(--ink)">1</text>\
<circle cx="220" cy="135" r="16" fill="var(--panel)" stroke="var(--ink)" stroke-width="2"/>\
<text x="220" y="140" text-anchor="middle" font-size="15" fill="var(--ink)">2</text>\
<defs><marker id="a3c" viewBox="0 0 10 10" refX="8.5" refY="5" markerWidth="7" markerHeight="7" orient="auto-start-reverse"><path d="M0,0 L10,5 L0,10 z" fill="var(--ink-soft)"/></marker></defs>\
</svg>',
    choices: [
      "Yes — both outputs \\(1\\) and \\(2\\) get hit, so the whole codomain is covered",
      "No — \\(1\\) has two arrows arriving, which is not allowed",
      "No — the sets are different sizes",
      "Yes — but only because it is also injective"
    ],
    answer: 0,
    explanation: "Onto just asks: **is every output dot hit at least once?** Output \\(1\\) is hit (by \\(a\\) and \\(b\\)) and \\(2\\) is hit (by \\(c\\)), so yes — surjective. It's *not* injective (\\(a,b\\) collide on \\(1\\)), but injectivity isn't what onto is checking.",
    whyMatters: "Visual test for onto: look at the **output** side and confirm **every dot has at least one arrow coming in.** Multiple arrows into one dot is totally fine for onto.",
    source: "Surjective" },

  { id: "ch3-inj-sur-independent", chapter: 3, topic: "Injective / surjective / bijective", type: "tf", rank: 30,
    prompt: "Injective and surjective are the same property said two different ways.",
    answer: false,
    explanation: "False — they're **independent**. Injective is about the *input* side (no two inputs collide); surjective is about the *output* side (no output is skipped). A function can be one, both, or neither. When it's **both**, we call it *bijective*.",
    whyMatters: "Keeping these two straight — inputs-don't-collide vs outputs-don't-get-skipped — is the single most common stumbling block with functions. They live on opposite sides of the arrows.",
    source: "Functions" },

  /* ===================  Bijective + inverse  =================== */

  { id: "ch3-bijective-def", chapter: 3, topic: "Injective / surjective / bijective", type: "mc", rank: 30,
    prompt: "A **bijective** function (a bijection) is one that is…",
    choices: [
      "both injective and surjective — a perfect one-to-one pairing with nothing skipped and nothing doubled",
      "injective but not surjective",
      "surjective but not injective",
      "neither injective nor surjective"
    ],
    answer: 0,
    explanation: "**Bijective = injective AND surjective.** Every input maps to its own private output (no collisions) *and* every output is used (nothing skipped) — a flawless pairing of the two sets.",
    whyMatters: "A bijection is exactly the condition for a function to have an **inverse** — you can run it backwards unambiguously. It's also how we say two sets are “the same size.”",
    realWorld: "A well-run coat check is a bijection: every coat ↔ exactly one ticket, no coat unticketed, no ticket unclaimed.",
    source: "Bijective" },

  { id: "ch3-property-checklist", chapter: 3, topic: "Injective / surjective / bijective", type: "order", rank: 30,
    prompt: "You're handed a mapping and asked “is it a bijection?” Put these checks in a sensible order, from the most basic thing to confirm to the final verdict.",
    items: [
      "First confirm it's even a **function**: every input has exactly one arrow out.",
      "Check **injective**: no output dot has two arrows arriving (no collisions).",
      "Check **surjective**: every output dot has at least one arrow arriving (nothing skipped).",
      "If both held, declare it a **bijection** (and therefore invertible)."
    ],
    explanation: "You can't ask about one-to-one or onto until you know it's a function at all, so that's the gate. Then injective (inputs don't collide) and surjective (outputs aren't skipped) are the two independent halves; passing both earns the “bijection” label and guarantees an inverse.",
    whyMatters: "This is a reusable checklist for any mapping question: function first, then the two side-checks, then the verdict. It keeps the input-side test and the output-side test from blurring together.",
    source: "Bijective" },

  { id: "ch3-bijective-inverse", chapter: 3, topic: "Injective / surjective / bijective", type: "tf", rank: 30,
    prompt: "A function has a well-defined **inverse** (you can undo it) exactly when it is a **bijection**.",
    answer: true,
    explanation: "True. To reverse a function, every output needs **one** input to send it back to — that requires *onto* (every output has a source) and *one-to-one* (that source is unique). Both together = bijection. Miss either and the “undo” is ambiguous or undefined.",
    whyMatters: "This is why encoders/decoders, encryption, and any reversible transform must be bijections: if two inputs mapped to the same output, decoding couldn't know which one you meant.",
    realWorld: "A lossless format (like a reversible file compressor) must be a bijection — otherwise unzip couldn't recover the exact original.",
    source: "Bijective" },

  { id: "ch3-bijective-svg", chapter: 3, topic: "Injective / surjective / bijective", type: "mc", rank: 30,
    prompt: "The mapping below pairs each left dot with its own right dot, using every dot on both sides. What is it?",
    svg: '<svg viewBox="0 0 300 200" xmlns="http://www.w3.org/2000/svg" role="img" font-family="Georgia, \'Times New Roman\', serif">\
<text x="80" y="22" text-anchor="middle" font-size="13" fill="var(--muted)">inputs</text>\
<text x="220" y="22" text-anchor="middle" font-size="13" fill="var(--muted)">outputs</text>\
<line x1="92" y1="55" x2="208" y2="55" stroke="var(--ink-soft)" stroke-width="2" marker-end="url(#a3d)"/>\
<line x1="92" y1="105" x2="208" y2="105" stroke="var(--ink-soft)" stroke-width="2" marker-end="url(#a3d)"/>\
<line x1="92" y1="155" x2="208" y2="155" stroke="var(--ink-soft)" stroke-width="2" marker-end="url(#a3d)"/>\
<circle cx="80" cy="55" r="16" fill="var(--panel)" stroke="var(--ink)" stroke-width="2"/>\
<text x="80" y="60" text-anchor="middle" font-size="15" font-style="italic" fill="var(--ink)">a</text>\
<circle cx="80" cy="105" r="16" fill="var(--panel)" stroke="var(--ink)" stroke-width="2"/>\
<text x="80" y="110" text-anchor="middle" font-size="15" font-style="italic" fill="var(--ink)">b</text>\
<circle cx="80" cy="155" r="16" fill="var(--panel)" stroke="var(--ink)" stroke-width="2"/>\
<text x="80" y="160" text-anchor="middle" font-size="15" font-style="italic" fill="var(--ink)">c</text>\
<circle cx="220" cy="55" r="16" fill="var(--panel)" stroke="var(--ink)" stroke-width="2"/>\
<text x="220" y="60" text-anchor="middle" font-size="15" fill="var(--ink)">1</text>\
<circle cx="220" cy="105" r="16" fill="var(--panel)" stroke="var(--ink)" stroke-width="2"/>\
<text x="220" y="110" text-anchor="middle" font-size="15" fill="var(--ink)">2</text>\
<circle cx="220" cy="155" r="16" fill="var(--panel)" stroke="var(--ink)" stroke-width="2"/>\
<text x="220" y="160" text-anchor="middle" font-size="15" fill="var(--ink)">3</text>\
<defs><marker id="a3d" viewBox="0 0 10 10" refX="8.5" refY="5" markerWidth="7" markerHeight="7" orient="auto-start-reverse"><path d="M0,0 L10,5 L0,10 z" fill="var(--ink-soft)"/></marker></defs>\
</svg>',
    choices: [
      "A bijection — injective (no collisions) and surjective (every output hit)",
      "Injective but not surjective",
      "Surjective but not injective",
      "Not even a function"
    ],
    answer: 0,
    explanation: "Each input has exactly one arrow out (it's a function), no output dot receives two arrows (injective), and every output dot is hit (surjective). Both properties hold, so it's a **bijection** — a clean one-to-one-and-onto pairing that could be run backwards.",
    whyMatters: "This “straight-across, one-each” picture is the mental image of a bijection: a perfect matching between two sets, which is exactly what makes them the same size and makes the function invertible.",
    source: "Bijective" },

  /* ===========================  Relations  =========================== */

  { id: "ch3-relation-def", chapter: 3, topic: "Relations", type: "mc", rank: 10,
    prompt: "A **relation** on a set is, at bottom, just…",
    choices: [
      "a set of **ordered pairs** — a list of which things are connected to which",
      "a rule that must give exactly one output per input",
      "the same thing as a function, no difference",
      "a single number that measures similarity"
    ],
    answer: 0,
    explanation: "A relation is simply a **collection of ordered pairs** \\((a,b)\\), each saying “\\(a\\) is related to \\(b\\).” No “exactly one” rule — one thing can relate to many, or none. So “\\(<\\)”, “is a sibling of”, and “has the same color as” are all relations.",
    whyMatters: "Relations are the loosest, most general way to record connections. Functions are just the special, well-behaved relations where each input relates to exactly one output — so relations are the bigger container.",
    realWorld: "A “friends” list in a social network is a relation: a big set of pairs \\((\\text{person},\\text{friend})\\).",
    source: "Relations" },

  { id: "ch3-function-is-relation", chapter: 3, topic: "Relations", type: "tf", rank: 20,
    prompt: "Every function is a relation, but not every relation is a function.",
    answer: true,
    explanation: "True. A function *is* a set of pairs \\((\\text{input},\\text{output})\\) — so it's a relation. The extra thing a function demands is that no input appears as the first coordinate of two different pairs (exactly one output). Relations that violate that are still relations, just not functions.",
    whyMatters: "This nesting — functions live *inside* relations — is why we study relations first: they're the general notion, and functions are the disciplined special case.",
    source: "Relations" },

  { id: "ch3-relation-pairs-fib", chapter: 3, topic: "Relations", type: "fib", rank: 20,
    prompt: "On the set \\(\\{1,2,3\\}\\), the relation “**is less than**” collects all pairs \\((a,b)\\) with \\(a<b\\). One such pair is \\((1,2)\\). How many pairs are in this relation in total?",
    accept: ["3", "three"],
    explanation: "List them: \\((1,2),(1,3),(2,3)\\) — that's **3** pairs. (Order matters: \\((2,1)\\) is *not* included because \\(2<1\\) is false.) A relation is exactly this kind of explicit list of connected pairs.",
    whyMatters: "Counting the pairs makes “a relation is a set of ordered pairs” concrete and reminds you that order matters — \\((a,b)\\) and \\((b,a)\\) are different pairs.",
    source: "Relations" },

  /* =====================  Equivalence relations  ===================== */

  { id: "ch3-equiv-three", chapter: 3, topic: "Equivalence relations", type: "multi", rank: 30,
    prompt: "An **equivalence relation** is one satisfying three properties at once. Select all three.",
    choices: [
      "Reflexive — everything is related to itself",
      "Symmetric — if \\(a\\) relates to \\(b\\), then \\(b\\) relates to \\(a\\)",
      "Transitive — if \\(a\\) relates to \\(b\\) and \\(b\\) to \\(c\\), then \\(a\\) relates to \\(c\\)",
      "Injective — different inputs give different outputs"
    ],
    answers: [0, 1, 2],
    explanation: "Equivalence relation = **reflexive + symmetric + transitive**. The classic example is “**has the same birthday month as**”: everyone shares a month with themselves (reflexive), if you match me I match you (symmetric), and if you match me and I match her, you match her too (transitive). Injective is a *function* property and has nothing to do with it.",
    whyMatters: "These three properties are exactly what it takes to sort a set cleanly into **buckets** (equivalence classes) with no overlaps — the foundation of “grouping things that count as the same.”",
    realWorld: "“Same area code” splits phone numbers into non-overlapping regional buckets — a textbook equivalence relation.",
    source: "Equivalence relations" },

  { id: "ch3-equiv-buckets", chapter: 3, topic: "Equivalence relations", type: "mc", rank: 30,
    prompt: "The big payoff of an equivalence relation is that it **partitions** a set. That means…",
    choices: [
      "it splits everything into non-overlapping **buckets**, where each item lands in exactly one bucket",
      "it puts the items in numerical order",
      "it throws away items that aren't related to anything",
      "it merges every item into one single group"
    ],
    answer: 0,
    explanation: "An equivalence relation carves the set into **equivalence classes** (buckets) that don't overlap and together cover everything — every element sits in exactly one. “Same birthday month” gives 12 buckets; each person is in precisely one.",
    whyMatters: "“Partition into clean buckets” is the whole point: it's how math formalizes treating different things as *interchangeable* for a purpose — and it echoes later when states of a machine get merged into equivalent groups.",
    realWorld: "Sorting laundry into piles by color: every item goes in one pile, piles don't overlap, together they're all the laundry.",
    source: "Equivalence relations" },

  { id: "ch3-not-equiv", chapter: 3, topic: "Equivalence relations", type: "mc", rank: 40,
    prompt: "Which relation is **NOT** an equivalence relation, and why?",
    choices: [
      "“is less than” \\((<)\\) — it fails reflexive (no number is \\(<\\) itself) and symmetric (\\(1<2\\) but not \\(2<1\\))",
      "“has the same birthday month as” — reflexive, symmetric, transitive",
      "“lives in the same city as” — reflexive, symmetric, transitive",
      "“is equal to” \\((=)\\) — the simplest equivalence relation of all"
    ],
    answer: 0,
    explanation: "“Less than” is **not** an equivalence relation: nothing is less than itself (fails **reflexive**) and \\(1<2\\) doesn't give \\(2<1\\) (fails **symmetric**). The other three all sort things into clean buckets and satisfy all three properties — with “\\(=\\)” being the purest example.",
    whyMatters: "Ordering relations like \\(<\\) are a *different* important family (partial/total orders). Telling “groups things as the same” (equivalence) apart from “ranks things” (order) is a key conceptual split.",
    source: "Equivalence relations" },

  /* =====================  Discussion: coat check  ===================== */

  { id: "disc-ch3-coat-check", chapter: 3, topic: "Injective / surjective / bijective", type: "discussion", rank: 40,
    prompt: "Let's use a **coat check** to feel out injective, surjective, and bijective. Coats come in on the left; numbered tickets are the outputs on the right. The rule “each coat → its ticket” is our function.",
    steps: [
      { prompt: "Two different coats accidentally get stapled to the **same** ticket number. Which property just failed?",
        type: "mc",
        choices: [
          "Injective — two different inputs collided on one output",
          "Surjective — some ticket went unused",
          "It's no longer a function at all",
          "Nothing failed; this is fine"
        ],
        answer: 0,
        explain: "Two coats sharing one ticket = two inputs, one output = a **collision**. That's the failure of **injective** (one-to-one). At pickup you couldn't tell whose coat is whose — which is exactly why injectivity matters." },
      { prompt: "Now every coat has its own unique ticket, but there's a spare ticket \\(\\#7\\) that no coat ever got. Which property fails?",
        type: "mc",
        choices: [
          "Surjective — an output (ticket \\(\\#7\\)) is never hit",
          "Injective — two coats share a ticket",
          "Reflexive",
          "Nothing — a leftover ticket breaks the function"
        ],
        answer: 0,
        explain: "A ticket nobody was assigned means an **output is skipped**, so the map isn't **onto** (surjective). Note this does *not* stop it from being a function or from being injective — leftover outputs only hurt surjectivity." },
      { prompt: "Finally: every coat gets its own ticket **and** every ticket is used — no collisions, no leftovers. What do we call this?",
        type: "mc",
        choices: [
          "A bijection — injective and surjective together",
          "Only injective",
          "Only surjective",
          "Not a function"
        ],
        answer: 0,
        explain: "No collisions (injective) **and** no leftover tickets (surjective) = a **bijection**: a perfect coat-to-ticket pairing." },
      { prompt: "Because it's a bijection, can the coat-check run **in reverse** — hand in any ticket and get back exactly one specific coat?",
        type: "tf", answer: true,
        explain: "Yes! That reverse operation is the **inverse function**. It exists precisely because the forward map was a bijection: every ticket traces back to one and only one coat. Miss either property and “give me my coat” would be ambiguous or impossible." }
    ],
    explanation: "Injective = no two coats share a ticket (no input collisions). Surjective = no ticket goes unused (every output hit). Bijective = both, which is exactly what lets you reverse the process and reclaim the right coat.",
    whyMatters: "Injective, surjective, bijective, and inverse are the load-bearing ideas of this whole module — and “bijective ⇔ reversible” is the reason they matter far beyond coats.",
    realWorld: "Any reversible pairing — coats↔tickets, seats↔ticketholders, usernames↔accounts — has to be a bijection, or the reverse lookup breaks.",
    source: "Bijective" }

]);
