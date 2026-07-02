/* Module 4 — Proofs & Induction. The big fear-buster: a proof is just an
   airtight chain of reasons from what you're given to what you want — enough to
   convince a stubborn skeptic. We meet the four everyday moves (direct,
   contrapositive, contradiction, counterexample) and then dominoes: induction.
   Module 1 already taught contrapositive/contradiction at the logic level; here
   they're PROOF STRATEGIES you pick up and use. Beginner-first; read aloud.
   (Inner quotations use curly “ ” to avoid JS-string escaping.) */
TOC.addQuestions([

  /* =============================== What is a proof =============================== */

  { id: "ch4-what-is-proof", chapter: 4, topic: "What is a proof", type: "mc", rank: 0,
    prompt: "In math, a **proof** is basically…",
    choices: [
      "an airtight chain of reasoning from what you're given to what you want — every step justified",
      "a very strong feeling that something is true",
      "trying a few examples and seeing they all work",
      "a fancy calculation only experts can follow"
    ],
    answer: 0,
    explanation: "A proof is a **chain of justified steps**: start from the givens (and things already known), and move one airtight step at a time to the conclusion. Nothing hand-wavy — each link has to hold.",
    whyMatters: "This is the whole game. Once you see a proof as “a sequence of small, obvious steps” rather than magic, writing one becomes doable instead of terrifying.",
    realWorld: "Like a debugger stack trace or a legal argument: each line follows from the ones before, so a skeptic can't find a gap.",
    source: "What is a proof" },

  { id: "ch4-skeptic", chapter: 4, topic: "What is a proof", type: "mc", rank: 5,
    prompt: "A handy mental image: a proof has to convince **a stubborn skeptic** who agrees with nothing unless forced. What does that skeptic demand at each step?",
    choices: [
      "a reason — “why does this follow?” — that they can't argue with",
      "that you tested at least 100 examples first",
      "that the result feels obvious to you",
      "a picture instead of words"
    ],
    answer: 0,
    explanation: "The skeptic pushes back on **every** step with “why does this follow?” A proof survives only if each step has a rock-solid reason (a given, a definition, or something already proved). If any step is just “trust me,” the skeptic wins.",
    whyMatters: "“Would this convince a skeptic?” is the single best test for your own proofs. If you can hear the objection, you've found the gap to fix.",
    realWorld: "It's the same bar as a code review: “this works on my machine” isn't enough — reviewers want a reason it works in general.",
    source: "What is a proof" },

  { id: "ch4-examples-not-proof", chapter: 4, topic: "What is a proof", type: "tf", rank: 8,
    prompt: "True or false: checking that a claim holds for the numbers \\(1,2,3,\\dots,1000\\) **proves** it holds for every number.",
    answer: false,
    explanation: "False. Examples can build confidence, but a \\(\\forall\\) (“for all”) claim covers **infinitely many** cases — you can never test them all. The next number might break it. (Induction, later, is the honest way to cover them all.)",
    whyMatters: "Confusing “lots of examples” with “proof” is the most common beginner slip. Examples suggest; only an argument settles.",
    realWorld: "A test suite passing 1000 cases doesn't prove a function is bug-free — the 1001st input might crash it.",
    source: "What is a proof" },

  /* =============================== Direct & contrapositive =============================== */

  { id: "ch4-direct-shape", chapter: 4, topic: "Direct & contrapositive", type: "mc", rank: 12,
    prompt: "Most theorems have the shape “**if \\(p\\), then \\(q\\)**.” In a **direct proof**, how do you start?",
    choices: [
      "assume \\(p\\) is true, then reason forward step by step until you reach \\(q\\)",
      "assume \\(q\\) is true and work backward to \\(p\\)",
      "assume \\(q\\) is false and hope for the best",
      "test some examples of \\(p\\)"
    ],
    answer: 0,
    explanation: "A direct proof **takes the hypothesis \\(p\\) as given** and marches forward — using definitions and known facts — until \\(q\\) drops out. It's the most natural strategy; reach for it first.",
    whyMatters: "Direct proof is your default tool. When it flows, you're done; when it stalls, that's your cue to try contrapositive or contradiction.",
    realWorld: "Like following a recipe from the ingredients you were handed to the finished dish, one instruction at a time.",
    source: "Direct & contrapositive" },

  { id: "ch4-direct-even", chapter: 4, topic: "Direct & contrapositive", type: "discussion", rank: 14,
    prompt: "Let's build a tiny **direct proof** together: **“If \\(n\\) is even, then \\(n^2\\) is even.”** We just follow the definitions.",
    steps: [
      { prompt: "“\\(n\\) is even” means we can write \\(n\\) as…", type: "mc",
        choices: ["\\(n=2k\\) for some whole number \\(k\\)", "\\(n=k^2\\)", "\\(n=k/2\\)"], answer: 0,
        explain: "By definition, **even** means “\\(2\\) times a whole number”: \\(n=2k\\). Turning the word into this equation is the key move — now we can compute." },
      { prompt: "Square it: if \\(n=2k\\), then \\(n^2=\\)…", type: "mc",
        choices: ["\\(4k^2\\)", "\\(2k^2\\)", "\\(2k\\)"], answer: 0,
        explain: "\\(n^2=(2k)^2=4k^2\\). Just algebra — square the \\(2\\) and square the \\(k\\)." },
      { prompt: "Now show \\(4k^2\\) is even by writing it as \\(2\\times(\\text{something whole})\\). Which works?", type: "mc",
        choices: ["\\(4k^2 = 2(2k^2)\\), and \\(2k^2\\) is a whole number", "\\(4k^2 = 2k^2\\)", "\\(4k^2\\) can't be written that way"], answer: 0,
        explain: "\\(4k^2 = 2\\cdot(2k^2)\\). Since \\(2k^2\\) is a whole number, \\(n^2\\) is \\(2\\times(\\text{whole})\\) — the definition of even. Done!" },
      { prompt: "What made this proof work?", type: "mc",
        choices: ["We unpacked the definition of “even,” did algebra, and repacked the definition at the end",
                  "We tried \\(n=2,4,6\\) and they worked", "We assumed the opposite"], answer: 0,
        explain: "The pattern of a direct proof: **translate the word into math, manipulate, translate back.** No examples, no contradiction — just definitions and a straight line to the goal." }
    ],
    explanation: "Direct proof of “\\(p\\Rightarrow q\\)”: assume \\(p\\), unfold its definition, do the algebra, and land on \\(q\\). Here even (\\(n=2k\\)) led straight to \\(n^2=2(2k^2)\\), which is even.",
    whyMatters: "Nearly every first proof you write is exactly this: swap words for their definitions, push symbols around, and recognize the goal when it appears.",
    realWorld: "It's refactoring: expand a definition inline, simplify the expression, and read off the result.",
    source: "Direct & contrapositive" },

  { id: "ch4-contrapositive-strategy", chapter: 4, topic: "Direct & contrapositive", type: "mc", rank: 18,
    prompt: "**Proof by contrapositive**: to prove “\\(p\\Rightarrow q\\),” you instead prove…",
    choices: [
      "\\(\\neg q\\Rightarrow\\neg p\\) — assume the conclusion fails, and show the hypothesis must fail too",
      "\\(q\\Rightarrow p\\) — the converse",
      "\\(p\\wedge q\\) — both at once",
      "\\(\\neg p\\Rightarrow\\neg q\\)"
    ],
    answer: 0,
    explanation: "Module 1 showed \\(p\\Rightarrow q\\) is **logically equivalent** to its contrapositive \\(\\neg q\\Rightarrow\\neg p\\). So proving one proves the other — and sometimes \\(\\neg q\\Rightarrow\\neg p\\) is the far easier direction. (Careful: the **converse** \\(q\\Rightarrow p\\) is a different claim.)",
    whyMatters: "This is a strategy choice, not new logic. When the hypothesis \\(p\\) is awkward to work with but \\(\\neg q\\) is concrete, flipping to the contrapositive can turn a hard proof into an easy one.",
    realWorld: "“If it's a dog, it's a mammal” is easier to argue as “if it's not a mammal, it's not a dog.” Same fact, comfier angle.",
    source: "Direct & contrapositive" },

  { id: "ch4-contrapositive-pick", chapter: 4, topic: "Direct & contrapositive", type: "mc", rank: 20,
    prompt: "To prove “**if \\(n^2\\) is odd, then \\(n\\) is odd**,” a direct start is clumsy (what's an odd square, exactly?). The **contrapositive** you'd prove instead is:",
    choices: [
      "“if \\(n\\) is even, then \\(n^2\\) is even”",
      "“if \\(n\\) is odd, then \\(n^2\\) is odd”",
      "“if \\(n^2\\) is even, then \\(n\\) is even”",
      "“if \\(n\\) is not a number, then \\(n^2\\) is not a number”"
    ],
    answer: 0,
    explanation: "Negate and swap: \\(p=\\)“\\(n^2\\) odd,” \\(q=\\)“\\(n\\) odd.” The contrapositive \\(\\neg q\\Rightarrow\\neg p\\) is “if \\(n\\) is **even**, then \\(n^2\\) is **even**” — which we already proved directly! So the original follows for free.",
    whyMatters: "Recognizing that a hard “if…then” is secretly a contrapositive of something easy is a real proof superpower — it's reuse, not extra work.",
    realWorld: "You already wrote the “even ⇒ even” function; contrapositive lets you call it to settle the odd version instead of writing new code.",
    source: "Direct & contrapositive" },

  /* =============================== Contradiction =============================== */

  { id: "ch4-contradiction-move", chapter: 4, topic: "Contradiction", type: "mc", rank: 24,
    prompt: "**Proof by contradiction** starts with a bold move. Which one?",
    choices: [
      "assume the statement is FALSE, then reason until you hit something impossible",
      "assume the statement is true and celebrate",
      "check every example one by one",
      "rewrite the statement as its converse"
    ],
    answer: 0,
    explanation: "You **assume the opposite** of what you want, follow the logic honestly, and crash into an impossibility (a contradiction — something that can't be true). Since the reasoning was valid, the only culprit is your assumption, so it was wrong — the original must be true.",
    whyMatters: "Contradiction is the escape hatch when direct and contrapositive both stall. It's also how many famous impossibility results (including big ones in computation) are proved.",
    realWorld: "Detectives use it: “suppose the butler is innocent… then no one could've locked the door — impossible. So the butler did it.”",
    source: "Contradiction" },

  { id: "ch4-sqrt2-disc", chapter: 4, topic: "Contradiction", type: "discussion", rank: 28,
    prompt: "The most famous contradiction proof: **\\(\\sqrt2\\) is irrational** (it can't be written as a fraction). We'll sketch it gently — the **shape** matters more than every detail.",
    steps: [
      { prompt: "Contradiction starts by assuming the opposite. So we assume…", type: "mc",
        choices: ["\\(\\sqrt2\\) IS a fraction: \\(\\sqrt2=\\tfrac{a}{b}\\) in lowest terms (no common factors)",
                  "\\(\\sqrt2\\) is irrational (what we want)", "\\(\\sqrt2 = 2\\)"], answer: 0,
        explain: "Assume the very thing we doubt: that \\(\\sqrt2=\\tfrac{a}{b}\\) as a fully reduced fraction. “Lowest terms” means \\(a\\) and \\(b\\) share no common factor — remember that, it's the trap." },
      { prompt: "Square both sides of \\(\\sqrt2=\\tfrac{a}{b}\\) and clear the fraction. You get:", type: "mc",
        choices: ["\\(2b^2 = a^2\\)", "\\(2b = a\\)", "\\(b^2 = 2a^2\\)"], answer: 0,
        explain: "Squaring gives \\(2=\\tfrac{a^2}{b^2}\\), so \\(a^2=2b^2\\). The right side is \\(2\\times(\\text{whole})\\), so \\(a^2\\) is even — and (from our earlier proof) that forces \\(a\\) itself to be even." },
      { prompt: "So \\(a\\) is even, say \\(a=2c\\). Substitute back into \\(2b^2=a^2=(2c)^2=4c^2\\). Dividing by \\(2\\): \\(b^2=2c^2\\). What does that make \\(b\\)?", type: "mc",
        choices: ["also even — so \\(a\\) AND \\(b\\) are both even", "odd", "equal to \\(c\\)"], answer: 0,
        explain: "\\(b^2=2c^2\\) is even, so \\(b\\) is even too. Now **both** \\(a\\) and \\(b\\) are even — they share the factor \\(2\\)." },
      { prompt: "But we assumed \\(\\tfrac{a}{b}\\) was in **lowest terms** (no shared factors). Both even means a shared factor of \\(2\\). What's the verdict?", type: "mc",
        choices: ["Contradiction! The assumption was impossible, so \\(\\sqrt2\\) is NOT a fraction — it's irrational",
                  "No problem; both being even is fine", "We should test more fractions"], answer: 0,
        explain: "“Lowest terms” and “both even” **can't both hold** — that's the impossibility. Since every step was valid, the original assumption (that \\(\\sqrt2\\) is a fraction) was false. Therefore \\(\\sqrt2\\) is irrational. That's the whole shape." }
    ],
    explanation: "Assume \\(\\sqrt2=\\tfrac{a}{b}\\) in lowest terms; algebra forces both \\(a\\) and \\(b\\) to be even; but then the fraction wasn't in lowest terms — a contradiction. So no such fraction exists: \\(\\sqrt2\\) is irrational.",
    whyMatters: "This proof stunned the ancient Greeks — it shows some quantities simply aren't fractions. The **method** (assume it's false, derive nonsense) is one of the most powerful tools in all of math and CS.",
    realWorld: "The identical “assume it exists, derive an impossibility” move later proves that some problems **cannot** be solved by any program — the ceiling of the whole Theory-of-Computation ladder.",
    source: "Contradiction (classical proof)" },

  { id: "ch4-contradiction-order", chapter: 4, topic: "Contradiction", type: "order", rank: 30,
    prompt: "Put the steps of a **proof by contradiction** in order.",
    items: [
      "Assume the statement you want to prove is FALSE",
      "Reason forward using valid steps, definitions, and known facts",
      "Arrive at something impossible (a contradiction)",
      "Conclude the assumption was wrong — so the original statement is TRUE"
    ],
    explanation: "The skeleton is always the same: negate the goal, argue honestly until you hit an impossibility, then blame the only free choice you made — the assumption — and declare the original true.",
    whyMatters: "Memorizing this four-beat skeleton means you're never staring at a blank page: you always know the first line (“Suppose not…”) and the last (“…contradiction, so the claim holds”).",
    source: "Contradiction" },

  /* =============================== Counterexamples =============================== */

  { id: "ch4-counterexample-def", chapter: 4, topic: "Counterexamples", type: "mc", rank: 34,
    prompt: "A **counterexample** is…",
    choices: [
      "a single specific case where a claim fails — enough to disprove a “for all” statement",
      "a very convincing example that a claim is true",
      "a proof written backwards",
      "another word for a theorem"
    ],
    answer: 0,
    explanation: "To kill a claim “**for all** \\(x\\), \\(P(x)\\),” you need just **one** \\(x\\) where \\(P(x)\\) is false. That single case is a counterexample — and it settles the matter completely.",
    whyMatters: "Disproving is often far easier than proving: you don't argue about all cases, you just exhibit one that breaks. Always try a few examples first — you might find a counterexample and save yourself a doomed proof.",
    realWorld: "One reproducible failing input is a counterexample to “the code works for all inputs” — a single bug report closes the claim.",
    source: "Counterexamples" },

  { id: "ch4-counterexample-forall", chapter: 4, topic: "Counterexamples", type: "tf", rank: 36,
    prompt: "True or false: to disprove “**every** odd number is prime,” it's enough to point at \\(9\\).",
    answer: true,
    explanation: "True. \\(9\\) is odd but \\(9=3\\times3\\) is **not** prime — a single counterexample. One failing case is all it takes to sink a \\(\\forall\\) claim; you don't owe anyone a second.",
    whyMatters: "This connects to Module 1: the negation of \\(\\forall x\\,P(x)\\) is \\(\\exists x\\,\\neg P(x)\\) — “there's one that fails.” Finding that one witness **is** the disproof.",
    realWorld: "You don't need to test every car to disprove “all cars start” — one that won't turn over ends the debate.",
    source: "Counterexamples" },

  { id: "ch4-counterexample-limits", chapter: 4, topic: "Counterexamples", type: "mc", rank: 38,
    prompt: "Which can a single counterexample do?",
    choices: [
      "disprove a “for all” claim — but it can NOT prove one",
      "both prove and disprove a “for all” claim",
      "prove a “for all” claim but not disprove it",
      "nothing useful"
    ],
    answer: 0,
    explanation: "One failing case **destroys** “for all” (it only takes one crack). But one **working** case can't **prove** “for all” — there are still infinitely many untested cases. Counterexamples are a demolition tool, not a construction tool.",
    whyMatters: "Knowing what a tool **can't** do prevents the classic error of “I found an example that works, so it's proved.” To build “for all,” you need a general argument — often induction.",
    source: "Counterexamples" },

  /* =============================== Induction =============================== */

  { id: "ch4-induction-dominoes", chapter: 4, topic: "Induction", type: "mc", rank: 42,
    prompt: "**Mathematical induction** proves a statement for **every** natural number \\(n\\). The classic picture is a line of falling dominoes:",
    svg: "<svg viewBox=\"0 0 640 210\" xmlns=\"http://www.w3.org/2000/svg\" font-family=\"Georgia, 'Times New Roman', serif\" role=\"img\">\n  <text x=\"320\" y=\"22\" text-anchor=\"middle\" font-size=\"14\" fill=\"var(--ink)\">A finger tips the first domino; each falling one knocks the next; so they all fall.</text>\n  <line x1=\"30\" y1=\"170\" x2=\"610\" y2=\"170\" stroke=\"var(--line)\" stroke-width=\"2\"/>\n  <!-- finger / push arrow -->\n  <line x1=\"36\" y1=\"78\" x2=\"70\" y2=\"92\" stroke=\"var(--brand)\" stroke-width=\"3\" marker-end=\"url(#ar)\"/>\n  <text x=\"20\" y=\"70\" text-anchor=\"start\" font-size=\"12\" fill=\"var(--brand)\">push</text>\n  <defs><marker id=\"ar\" markerWidth=\"9\" markerHeight=\"9\" refX=\"7\" refY=\"3\" orient=\"auto\"><path d=\"M0,0 L7,3 L0,6 Z\" fill=\"var(--brand)\"/></marker></defs>\n  <!-- domino 1: already tipping -->\n  <g transform=\"rotate(24 96 168)\"><rect x=\"84\" y=\"96\" width=\"24\" height=\"72\" rx=\"3\" fill=\"var(--brand-soft)\" stroke=\"var(--brand)\" stroke-width=\"2\"/></g>\n  <text x=\"96\" y=\"190\" text-anchor=\"middle\" font-size=\"12\" fill=\"var(--muted)\">1</text>\n  <!-- domino 2: leaning -->\n  <g transform=\"rotate(12 176 168)\"><rect x=\"164\" y=\"96\" width=\"24\" height=\"72\" rx=\"3\" fill=\"var(--brand-soft)\" stroke=\"var(--brand)\" stroke-width=\"2\"/></g>\n  <text x=\"176\" y=\"190\" text-anchor=\"middle\" font-size=\"12\" fill=\"var(--muted)\">2</text>\n  <!-- dominoes 3,4,5: standing -->\n  <rect x=\"252\" y=\"96\" width=\"24\" height=\"72\" rx=\"3\" fill=\"var(--panel)\" stroke=\"var(--ink-soft)\" stroke-width=\"2\"/>\n  <text x=\"264\" y=\"190\" text-anchor=\"middle\" font-size=\"12\" fill=\"var(--muted)\">3</text>\n  <rect x=\"332\" y=\"96\" width=\"24\" height=\"72\" rx=\"3\" fill=\"var(--panel)\" stroke=\"var(--ink-soft)\" stroke-width=\"2\"/>\n  <text x=\"344\" y=\"190\" text-anchor=\"middle\" font-size=\"12\" fill=\"var(--muted)\">4</text>\n  <rect x=\"412\" y=\"96\" width=\"24\" height=\"72\" rx=\"3\" fill=\"var(--panel)\" stroke=\"var(--ink-soft)\" stroke-width=\"2\"/>\n  <text x=\"424\" y=\"190\" text-anchor=\"middle\" font-size=\"12\" fill=\"var(--muted)\">5</text>\n  <text x=\"520\" y=\"140\" text-anchor=\"middle\" font-size=\"20\" fill=\"var(--ink-soft)\">…</text>\n  <rect x=\"560\" y=\"96\" width=\"24\" height=\"72\" rx=\"3\" fill=\"var(--panel)\" stroke=\"var(--ink-soft)\" stroke-width=\"2\"/>\n  <text x=\"572\" y=\"190\" text-anchor=\"middle\" font-size=\"12\" fill=\"var(--muted)\">n</text>\n</svg>",
    choices: [
      "prove it for the first case, and prove “if it holds at \\(n\\), it holds at \\(n{+}1\\)” — then it holds for all",
      "test the first 1000 dominoes and assume the rest fall",
      "prove it only for the biggest \\(n\\)",
      "prove the last domino falls, which pushes the earlier ones"
    ],
    answer: 0,
    explanation: "Two jobs. **Base case:** tip the first domino (show the claim holds at the start, usually \\(n=1\\)). **Inductive step:** show each domino knocks the next — “if the claim holds at \\(n\\), it holds at \\(n{+}1\\).” Together they guarantee **every** domino falls.",
    whyMatters: "Induction is how we honestly prove “for all \\(n\\)” without testing infinitely many cases — two finite checks cover an infinite line. It underlies correctness proofs for loops, recursion, and much of computer science.",
    realWorld: "Recursion is induction in code: a base case, plus each call handing off to the next — trust the smaller call, build the bigger result.",
    source: "Induction" },

  { id: "ch4-base-case", chapter: 4, topic: "Induction", type: "mc", rank: 44,
    prompt: "In the dominoes picture, the **base case** corresponds to…",
    choices: [
      "tipping the first domino — checking the claim is true at the starting value",
      "the promise that each domino knocks over the next",
      "the last domino in the line",
      "the gap between two dominoes"
    ],
    answer: 0,
    explanation: "The **base case** is the initial push: verify the statement directly for the smallest value (often \\(n=1\\) or \\(n=0\\)). Skip it and nothing starts — a perfect chain of dominoes that's never tipped just stands there.",
    whyMatters: "Forgetting the base case is a classic broken proof: the inductive step alone proves nothing, like a knock-on rule with no first push. Both halves are mandatory.",
    realWorld: "It's the base case of a recursive function — without `if (n == 0) return …`, the recursion never bottoms out.",
    source: "Induction" },

  { id: "ch4-inductive-step", chapter: 4, topic: "Induction", type: "mc", rank: 46,
    prompt: "The **inductive step** asks you to prove which implication?",
    choices: [
      "“if the statement holds for \\(n\\) (the inductive hypothesis), then it holds for \\(n{+}1\\)”",
      "“the statement holds for \\(n=1\\)”",
      "“the statement holds for all \\(n\\)” directly",
      "“if it holds for \\(n{+}1\\), then it holds for \\(n\\)”"
    ],
    answer: 0,
    explanation: "You **assume** the claim at \\(n\\) — this assumption is the **inductive hypothesis** — and use it to **prove** the claim at \\(n{+}1\\). That's the “each domino knocks the next” link. You're not assuming what you want for all \\(n\\); just borrowing one rung to reach the next.",
    whyMatters: "The inductive hypothesis feels like cheating (“aren't I assuming the thing?”) but it's not — you assume it for one \\(n\\) to prove the **next** one. That single move is the heart of induction; nail it and the rest is bookkeeping.",
    realWorld: "In recursion you trust that the smaller call `f(n-1)` already works, and use its result to compute `f(n)`. Same leap of faith, and it's justified.",
    source: "Induction" },

  { id: "ch4-induction-sum-disc", chapter: 4, topic: "Induction", type: "discussion", rank: 48,
    prompt: "Let's run a full induction: prove **\\(1+2+3+\\dots+n=\\dfrac{n(n+1)}{2}\\)** for every \\(n\\ge 1\\). (This is the famous “sum of the first \\(n\\) numbers” formula.)",
    steps: [
      { prompt: "**Base case** \\(n=1\\): the left side is just \\(1\\). Does the formula \\(\\dfrac{n(n+1)}{2}\\) also give \\(1\\)?", type: "mc",
        choices: ["Yes: \\(\\dfrac{1\\cdot 2}{2}=1\\) — both sides match", "No, it gives \\(2\\)", "The formula doesn't apply at \\(n=1\\)"], answer: 0,
        explain: "\\(\\dfrac{1\\cdot(1+1)}{2}=\\dfrac{2}{2}=1\\). Left side \\(=1\\), right side \\(=1\\). The first domino is tipped." },
      { prompt: "**Inductive hypothesis:** assume it holds at \\(n=k\\), i.e. \\(1+2+\\dots+k=\\dfrac{k(k+1)}{2}\\). Now we want the \\(n=k{+}1\\) case. The left side for \\(k{+}1\\) is \\((1+2+\\dots+k)+(k{+}1)\\). Using the hypothesis, replace the parenthesized part:", type: "mc",
        choices: ["\\(\\dfrac{k(k+1)}{2}+(k{+}1)\\)", "\\(\\dfrac{(k+1)(k+2)}{2}\\) already", "\\((k{+}1)^2\\)"], answer: 0,
        explain: "The hypothesis lets us swap \\(1+\\dots+k\\) for \\(\\dfrac{k(k+1)}{2}\\). So the sum up to \\(k{+}1\\) becomes \\(\\dfrac{k(k+1)}{2}+(k{+}1)\\). This is the “use the previous domino” move." },
      { prompt: "Combine \\(\\dfrac{k(k+1)}{2}+(k{+}1)\\) over a common denominator and factor out \\((k{+}1)\\). You get:", type: "mc",
        choices: ["\\(\\dfrac{(k+1)(k+2)}{2}\\)", "\\(\\dfrac{k(k+2)}{2}\\)", "\\(\\dfrac{(k+1)^2}{2}\\)"], answer: 0,
        explain: "\\(\\dfrac{k(k+1)}{2}+(k{+}1)=\\dfrac{k(k+1)+2(k+1)}{2}=\\dfrac{(k+1)(k+2)}{2}\\). Factor \\((k{+}1)\\) out of the top." },
      { prompt: "Is \\(\\dfrac{(k+1)(k+2)}{2}\\) exactly the original formula with \\(n=k{+}1\\) plugged in?", type: "tf", answer: true,
        explain: "Yes! The formula at \\(n=k{+}1\\) is \\(\\dfrac{(k+1)\\big((k+1)+1\\big)}{2}=\\dfrac{(k+1)(k+2)}{2}\\) — an exact match. So the \\(k\\) case forces the \\(k{+}1\\) case. Base case plus this step give: true for **all** \\(n\\ge1\\). Every domino falls." }
    ],
    explanation: "Induction in full: the **base case** (\\(n=1\\)) checks out, and the **inductive step** turns the assumption at \\(k\\) into the result at \\(k{+}1\\) by algebra. Those two together prove \\(1+2+\\dots+n=\\tfrac{n(n+1)}{2}\\) for every \\(n\\).",
    whyMatters: "This is the template for essentially every induction you'll ever write: verify the start, then show “\\(k\\) implies \\(k{+}1\\)” with the inductive hypothesis doing the heavy lifting. Story goes that young Gauss found this sum in seconds; induction lets **anyone** prove it airtight.",
    realWorld: "Proving a loop is correct works exactly this way: the invariant holds before the loop (base case) and each iteration preserves it (inductive step), so it holds at the end.",
    source: "Induction (Gauss's sum)" },

  { id: "ch4-induction-order", chapter: 4, topic: "Induction", type: "order", rank: 50,
    prompt: "Put the parts of a **proof by induction** in the order you'd write them.",
    items: [
      "State what you're proving for each \\(n\\) (the claim \\(P(n)\\))",
      "Base case: prove \\(P(1)\\) (or \\(P(0)\\)) directly — tip the first domino",
      "Inductive hypothesis: assume \\(P(k)\\) holds for some \\(k\\)",
      "Inductive step: using that assumption, prove \\(P(k{+}1)\\) — each domino knocks the next",
      "Conclude: by induction, \\(P(n)\\) holds for all \\(n\\) — every domino falls"
    ],
    explanation: "The five beats of an induction write-up: name the claim, tip the first domino (base case), assume one domino falls (hypothesis), show it knocks the next (step), and conclude they all fall.",
    whyMatters: "Following this fixed skeleton means an induction proof is mostly fill-in-the-blanks — the only creative part is the algebra in the inductive step.",
    source: "Induction" },

  { id: "ch4-strong-induction", chapter: 4, topic: "Induction", type: "tf", rank: 54,
    prompt: "True or false: in the inductive step you're allowed to **assume the statement for smaller values** and use that to prove the next one.",
    answer: true,
    explanation: "True — that's the whole engine. Ordinary induction assumes \\(P(k)\\); a beefed-up version called **strong induction** assumes \\(P\\) for **all** values up to \\(k\\). Either way, you lean on earlier cases (dominoes already fallen) to topple the next.",
    whyMatters: "Recognizing induction as “I get to use the earlier cases” demystifies recursion and many algorithm-correctness proofs — you build the big result on trusted smaller ones.",
    realWorld: "Merge sort's correctness: assume it sorts the two smaller halves correctly, then show merging them yields a sorted whole. That's (strong) induction.",
    source: "Induction" }

]);
