/* Module 1 — Logic. AND/OR/NOT, the truth table, and the one that confuses
   everyone: implication ("if...then"). Beginner-first. */
TOC.addQuestions([

  { id: "ch1-and", chapter: 1, topic: "And / Or / Not", type: "mc", rank: 0,
    prompt: "“\\(p\\wedge q\\)” (p AND q) is true when…",
    choices: ["both p and q are true", "at least one is true", "exactly one is true", "neither is true"],
    answer: 0,
    explanation: "\\(\\wedge\\) = AND: true **only if both** sides are true. “It's raining AND I have an umbrella” holds only when both are.",
    source: "Propositional logic" },

  { id: "ch1-or-inclusive", chapter: 1, topic: "And / Or / Not", type: "mc", rank: 10,
    prompt: "“\\(p\\vee q\\)” (p OR q) in logic is true when… *(careful — this is the classic gotcha)*",
    choices: [
      "at least one of p, q is true — including when BOTH are",
      "exactly one is true, but not both",
      "only when both are true",
      "only when both are false"
    ],
    answer: 0,
    explanation: "Logical OR is **inclusive**: true if p, or q, or **both**. It's *not* the everyday “either…or (but not both).” “Free with coffee OR tea” in logic-land is fine with both.",
    whyMatters: "Confusing inclusive vs exclusive OR causes real bugs and proof slips. In logic — and most code — `||` is inclusive.",
    realWorld: "`if (isAdmin || isOwner)` fires when either OR both are true.",
    source: "Propositional logic" },

  { id: "ch1-not", chapter: 1, topic: "And / Or / Not", type: "tf", rank: 0,
    prompt: "\\(\\neg p\\) (NOT p) is true exactly when \\(p\\) is false.",
    answer: true,
    explanation: "\\(\\neg\\) just flips true↔false. \\(\\neg(\\text{it is raining})\\) is true precisely when it isn't raining.",
    source: "Propositional logic" },

  { id: "ch1-implication-false", chapter: 1, topic: "Implication", type: "mc", rank: 20,
    prompt: "“\\(p\\Rightarrow q\\)” (if p then q) is FALSE in only one case. Which?",
    choices: ["p is true but q is false", "p is false but q is true", "both are true", "both are false"],
    answer: 0,
    explanation: "An implication only **breaks** when the promise is violated: the hypothesis \\(p\\) holds but the conclusion \\(q\\) fails. Every other case counts as true (including when \\(p\\) is false — “vacuous truth”).",
    whyMatters: "Implication is the backbone of every theorem (“if the hypotheses hold, then the conclusion does”). Knowing its one false case is essential for reading and writing proofs.",
    realWorld: "“If you pass, I'll pay you $10.” You only *broke* the promise if you passed and I didn't pay.",
    source: "Propositional logic" },

  { id: "ch1-truthtable-rows", chapter: 1, topic: "Truth tables", type: "mc", rank: 20,
    prompt: "A truth table for a formula with \\(n\\) variables has how many rows?",
    choices: ["\\(2^n\\)", "\\(2n\\)", "\\(n^2\\)", "\\(n\\)"],
    answer: 0,
    explanation: "Each variable is true or false (2 options) and they're independent, so there are \\(2^n\\) combinations — one row each. 3 variables → 8 rows.",
    whyMatters: "That \\(2^n\\) blow-up is exactly why checking all cases gets expensive — it's the seed of the whole P-vs-NP story you'll meet at the top of the ladder.",
    source: "Truth tables" },

  { id: "ch1-contrapositive", chapter: 1, topic: "Implication", type: "mc", rank: 25,
    prompt: "The **contrapositive** of “\\(p\\Rightarrow q\\)” is…",
    choices: [
      "\\(\\neg q\\Rightarrow\\neg p\\) — and it has the SAME truth value",
      "\\(q\\Rightarrow p\\)",
      "\\(\\neg p\\Rightarrow\\neg q\\)",
      "\\(p\\wedge q\\)"
    ],
    answer: 0,
    explanation: "Flip and negate both sides: \\(p\\Rightarrow q\\) is **logically equivalent** to \\(\\neg q\\Rightarrow\\neg p\\). (Watch out: \\(q\\Rightarrow p\\) is the *converse*, which is NOT equivalent.)",
    whyMatters: "Proof by contrapositive is a workhorse — sometimes \\(\\neg q\\Rightarrow\\neg p\\) is far easier to prove than \\(p\\Rightarrow q\\) head-on.",
    realWorld: "“If it's a dog, it's a mammal” ⇔ “if it's not a mammal, it's not a dog.” Same fact.",
    source: "Propositional logic" },

  { id: "ch1-converse-tf", chapter: 1, topic: "Implication", type: "tf", rank: 25,
    prompt: "True or false: “\\(p\\Rightarrow q\\)” and its **converse** “\\(q\\Rightarrow p\\)” always have the same truth value.",
    answer: false,
    explanation: "False. The converse is a *different* claim. “If it rains, the ground is wet” doesn't give you “if the ground is wet, it rained” (someone could've used a hose). Don't confuse converse with contrapositive.",
    source: "Propositional logic" },

  { id: "ch1-demorgan", chapter: 1, topic: "De Morgan", type: "mc", rank: 25,
    prompt: "By **De Morgan's law**, \\(\\neg(p\\wedge q)\\) equals…",
    choices: ["\\(\\neg p\\vee\\neg q\\)", "\\(\\neg p\\wedge\\neg q\\)", "\\(p\\vee q\\)", "\\(\\neg p\\Rightarrow q\\)"],
    answer: 0,
    explanation: "Push the NOT inside and **flip the connective**: \\(\\neg(p\\wedge q)=\\neg p\\vee\\neg q\\), and \\(\\neg(p\\vee q)=\\neg p\\wedge\\neg q\\). “Not (both)” means “at least one is not.”",
    whyMatters: "De Morgan is how you negate compound conditions correctly — in proofs and in code (`!(a && b)` is `!a || !b`).",
    realWorld: "“It's not true that it's cheap AND fast” = “it's expensive OR slow.”",
    source: "Propositional logic" },

  { id: "ch1-quant-neg", chapter: 1, topic: "Quantifiers", type: "mc", rank: 30,
    prompt: "What is the negation of “\\(\\forall x\\,P(x)\\)” (“everything has property P”)?",
    choices: [
      "\\(\\exists x\\,\\neg P(x)\\) — “something does NOT have P”",
      "\\(\\forall x\\,\\neg P(x)\\) — “nothing has P”",
      "\\(\\exists x\\,P(x)\\)",
      "it can't be negated"
    ],
    answer: 0,
    explanation: "To knock down “everything is P,” you just need **one counterexample**: \\(\\neg\\forall x\\,P(x)=\\exists x\\,\\neg P(x)\\). Flip the quantifier, push the negation in. Likewise \\(\\neg\\exists x\\,P(x)=\\forall x\\,\\neg P(x)\\).",
    whyMatters: "Negating quantified statements is *the* move behind proof by contradiction and finding counterexamples — you'll do it constantly.",
    realWorld: "“Not all swans are white” means “there exists a swan that isn't white” — one black swan settles it.",
    source: "Predicate logic" },

  { id: "ch1-and-or-order", chapter: 1, topic: "Truth tables", type: "order", rank: 20,
    prompt: "Order these from **hardest-to-satisfy** to **easiest-to-satisfy** (fewest true rows to most), for two variables p, q.",
    items: [
      "\\(p\\wedge q\\) — true in 1 of 4 rows (both true)",
      "\\(p\\Leftrightarrow q\\) — true in 2 of 4 rows (they match)",
      "\\(p\\vee q\\) — true in 3 of 4 rows (at least one)",
      "\\(p\\vee\\neg p\\) — true in all 4 rows (always)"
    ],
    explanation: "AND needs both (1 row); “iff” needs them to agree (2 rows); OR needs just one (3 rows); \\(p\\vee\\neg p\\) is a tautology (always true, 4 rows). Counting true rows is how you compare logical strength.",
    source: "Truth tables" },

  /* ---- discussion: when is "if...then" broken? ---- */
  { id: "disc-ch1-implication", chapter: 1, topic: "Implication", type: "discussion", rank: 25,
    prompt: "**“If it rains, I'll bring an umbrella.”** When exactly have I *broken* this promise? This is the single most confusing thing in intro logic, so let's pin it down.",
    steps: [
      { prompt: "It rains, and I bring the umbrella. Promise kept or broken?", type: "mc",
        choices: ["Kept — I did what I said", "Broken", "Can't tell"], answer: 0,
        explain: "Kept: the condition happened and I followed through. \\(p\\) true, \\(q\\) true → the implication is **true**." },
      { prompt: "It rains, and I DON'T bring the umbrella. Kept or broken?", type: "mc",
        choices: ["Broken — that's the one way to break it", "Kept", "Vacuously true"], answer: 0,
        explain: "Broken! \\(p\\) true but \\(q\\) false — the **only** case where \\(p\\Rightarrow q\\) is false." },
      { prompt: "It does NOT rain (umbrella or not — doesn't matter). Kept or broken?", type: "mc",
        choices: ["Kept — I never promised anything about dry days", "Broken", "Undefined"], answer: 0,
        explain: "Kept. The promise only covered *rainy* days, so no rain means I can't have broken it. This is **vacuous truth**: when \\(p\\) is false, \\(p\\Rightarrow q\\) is automatically true." },
      { prompt: "So across the four true/false combinations, \\(p\\Rightarrow q\\) is false in how many?", type: "mc",
        choices: ["Exactly one (p true, q false)", "Two", "Three", "All four"], answer: 0,
        explain: "Just one. True, true, true, and false only in the “promise made, promise not honored” row — that's the entire truth table of implication." }
    ],
    explanation: "\\(p\\Rightarrow q\\) is a promise broken **only** when \\(p\\) is true and \\(q\\) is false. When \\(p\\) is false it's *vacuously* true — you never promised anything.",
    whyMatters: "Every theorem is an implication. Vacuous truth is also why “every element of the empty set is purple” is technically true — a fact that baffles everyone until this clicks.",
    realWorld: "Contracts, warranties, and `if` statements all behave this way: the obligation only kicks in when the condition holds.",
    source: "Propositional logic" }

]);
