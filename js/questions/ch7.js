/* Module 7 — Machines & Algorithms. THE PAYOFF. Everything so far — symbols,
   logic, sets, functions, proofs, strings/languages, graphs — was runway. Here
   we build the machines those ideas describe, climb the ladder switch → DFA →
   Turing machine, and hand the reader straight to Theory of Computation.
   Diagrams are real state diagrams via TOC.automaton (see js/automaton.js);
   the Turing-machine sketch is hand-drawn SVG using the theme CSS variables.
   Beginner-first: read everything out loud, plain English. */
TOC.addQuestions([

  /* ============ WHAT IS AN ALGORITHM ============ */

  { id: "ch7-algo-what", chapter: 7, topic: "What is an algorithm", type: "mc", rank: 0,
    prompt: "Plainest possible definition: an **algorithm** is…",
    choices: [
      "a finite, step-by-step recipe with unambiguous steps that always makes progress toward an answer",
      "any clever idea a computer might have",
      "a mathematical formula, like \\(a^2+b^2=c^2\\)",
      "a piece of hardware inside a computer"
    ],
    answer: 0,
    explanation: "An **algorithm** is a recipe: a **finite** list of steps, each one **unambiguous** (no “use your judgment”), that from any allowed input marches step by step to an output. Long division and a cake recipe both qualify.",
    whyMatters: "This is the hero word of the whole subject. Theory of Computation is, at heart, the study of *which problems have an algorithm at all* — so pinning down what “algorithm” means is where it all begins.",
    realWorld: "A recipe, IKEA instructions, or the steps you follow to tie your shoes — all algorithms, no computer required.",
    source: "Algorithms" },

  { id: "ch7-algo-properties", chapter: 7, topic: "What is an algorithm", type: "multi", rank: 10,
    prompt: "Which of these are **required** properties of an algorithm? *(Select all that apply.)*",
    choices: [
      "It has finitely many steps (it doesn't go on forever to describe)",
      "Every step is unambiguous — exactly one meaning, no guessing",
      "On valid input it eventually halts with an answer",
      "It must be written in a specific programming language like Python",
      "It must run fast"
    ],
    answers: [0, 1, 2],
    explanation: "An algorithm must be **finite** to state, **unambiguous** at every step, and must **halt** with a result on valid input. It does *not* have to be in any particular language, and it does *not* have to be fast — a slow-but-correct recipe is still an algorithm.",
    whyMatters: "Later you'll separate “is there *any* algorithm?” (computability) from “is there a *fast* one?” (complexity). Speed is a *different* question from existence — keep them apart from day one.",
    realWorld: "“Stir until it feels right” fails the unambiguous test; “stir for 2 minutes” passes. Recipes get this wrong all the time.",
    source: "Algorithms" },

  { id: "ch7-algo-progress", chapter: 7, topic: "What is an algorithm", type: "tf", rank: 10,
    prompt: "A list of steps that can loop forever without ever finishing — like “Step 1: go to Step 1” — still counts as a proper algorithm, as long as the steps are clear.",
    answer: false,
    explanation: "False. Clear steps aren't enough — an algorithm must **make progress** and **halt** with an answer. “Go to Step 1” forever never produces a result, so it fails the definition. (The deep question of *which* procedures are guaranteed to halt is exactly what the halting problem is about, at the top of this ladder.)",
    whyMatters: "“Always terminates” is the property that separates a genuine algorithm from a program that hangs. Whether we can even *detect* non-halting procedures becomes the most famous unsolvable problem in the whole field.",
    source: "Algorithms" },

  { id: "ch7-algo-longdiv", chapter: 7, topic: "What is an algorithm", type: "mc", rank: 15,
    prompt: "**Long division** — bring down a digit, divide, multiply, subtract, repeat — is a great example of an algorithm because…",
    choices: [
      "it's a fixed sequence of unambiguous steps that always terminates and gives the right quotient and remainder",
      "it only works for small numbers",
      "each person does it a slightly different, creative way",
      "it requires a calculator to be considered an algorithm"
    ],
    answer: 0,
    explanation: "Long division is mechanical: the same little step, repeated, with no judgment calls, guaranteed to finish and produce quotient + remainder. That's the textbook shape of an algorithm — and it's why you could teach it to a machine.",
    realWorld: "You already run algorithms by hand: long division, column addition, alphabetizing a list. Computers just do them faster.",
    source: "Algorithms" },

  { id: "ch7-algo-order", chapter: 7, topic: "What is an algorithm", type: "order", rank: 15,
    prompt: "Here's an algorithm to **find the largest number in a list**. Put its steps in the right order.",
    items: [
      "Set “best so far” to the first number in the list",
      "Look at the next number in the list",
      "If that number is bigger than “best so far,” make it the new “best so far”",
      "When no numbers are left, report “best so far” as the answer"
    ],
    explanation: "Start with a candidate, walk the list once comparing each item, keep the winner, and when you run out, announce it. Finite, unambiguous, and it always halts — a real algorithm, and a first taste of how a machine “remembers” just one thing (the best so far) as it scans.",
    whyMatters: "Notice the machine only had to remember **one** value while scanning. That “how much do I need to remember?” instinct is the exact idea that separates the machines you're about to meet.",
    source: "Algorithms" },

  /* ============ STATES & STATE MACHINES ============ */

  { id: "ch7-state-what", chapter: 7, topic: "States & state machines", type: "mc", rank: 20,
    prompt: "In a machine, a **state** is…",
    choices: [
      "a “situation the machine can be in” that captures everything it needs to remember right now",
      "the physical location of the machine",
      "the final answer the machine gives",
      "a single line of the input"
    ],
    answer: 0,
    explanation: "A **state** is a labeled situation — like “Locked” or “Unlocked” — that summarizes everything the machine needs to know at this moment. The machine sits in one state, reads an input, and jumps to another state.",
    whyMatters: "States + transitions are the entire vocabulary of the machines ahead. Once you see a system as “a handful of situations and the arrows between them,” you're already thinking like a computer scientist.",
    realWorld: "A traffic light (Red → Green → Yellow → Red) and a game character (Idle / Running / Jumping) are state machines you meet every day.",
    source: "Finite automata" },

  { id: "ch7-state-turnstile", chapter: 7, topic: "States & state machines", type: "mc", rank: 20,
    prompt: "This is a subway **turnstile**. It starts **Locked**. A “coin” unlocks it; a “push” lets one person through and locks it again. From the **Locked** state, what does a **push** do?",
    diagram: { width: 460, height: 190,
      states: [
        { id: "L", x: 150, y: 95, start: true, label: "Locked" },
        { id: "U", x: 340, y: 95, label: "Unlocked" }
      ],
      edges: [
        { from: "L", to: "U", label: "coin", bend: 46 },
        { from: "U", to: "L", label: "push", bend: 46 },
        { from: "L", to: "L", label: "push", loop: "down" },
        { from: "U", to: "U", label: "coin", loop: "up" }
      ] },
    choices: [
      "Nothing — it stays Locked (the loop arrow labeled “push” points back to Locked)",
      "It unlocks",
      "It breaks the turnstile",
      "It gives your coin back"
    ],
    answer: 0,
    explanation: "Follow the arrows from **Locked**: a **coin** crosses to **Unlocked**, but a **push** loops right back to **Locked** — pushing a locked turnstile does nothing. Only a coin changes its state. That little self-loop is the machine “ignoring” an input.",
    whyMatters: "You just *read a state diagram* — the exact notation used for every machine in Theory of Computation. Locked/Unlocked is a genuine finite-state machine; the ones ahead just have more states.",
    realWorld: "Turnstiles, vending machines, and elevator buttons are all designed as state machines exactly like this one.",
    source: "Finite automata" },

  { id: "ch7-state-lightswitch", chapter: 7, topic: "States & state machines", type: "tf", rank: 25,
    prompt: "Below is a **push-button light**: one button toggles it. Starting from **Off**, pressing the button an **even** number of times leaves the light **Off**.",
    diagram: { width: 440, height: 180,
      states: [
        { id: "Off", x: 140, y: 90, start: true, label: "Off" },
        { id: "On", x: 320, y: 90, accept: true, label: "On" }
      ],
      edges: [
        { from: "Off", to: "On", label: "press", bend: 44 },
        { from: "On", to: "Off", label: "press", bend: 44 }
      ] },
    answer: true,
    explanation: "Each press flips the state, so presses just alternate Off → On → Off → On…. After an **even** number you're back where you started: **Off**. This machine effectively remembers one bit — “am I on or off?” — the parity of the presses.",
    whyMatters: "A two-state toggle is the tiniest interesting computer: it computes the *parity* (even/odd) of the input. Notice it only ever needs to remember **one bit** — a preview of the “finite memory” idea coming next.",
    realWorld: "Ceiling-fan pull chains, caps-lock, and “like” buttons are all one-bit toggle machines.",
    source: "Finite automata" },

  /* ============ FINITE AUTOMATA ============ */

  { id: "ch7-dfa-what", chapter: 7, topic: "Finite automata", type: "mc", rank: 30,
    prompt: "A **finite automaton** (also called a DFA — a finite-state machine) is…",
    choices: [
      "a machine with a fixed, finite set of states that reads its input once, left to right, and ends in either an accept or reject state",
      "a machine that can store as much information as it wants",
      "the same thing as a full computer with unlimited memory",
      "a machine that guesses random answers"
    ],
    answer: 0,
    explanation: "A **finite automaton** has finitely many states, starts in a designated **start** state, reads the input symbol by symbol (each symbol moves it along an arrow), and **accepts** if it ends in a special **accept** state. Its entire memory *is* which state it's in.",
    whyMatters: "This is the first formal machine in Theory of Computation, and the anchor for everything above it. “Its memory is just its current state” is the one sentence to carry forward.",
    realWorld: "The pattern-matcher behind a search box or a `regex` is, under the hood, a finite automaton.",
    source: "Finite automata" },

  { id: "ch7-dfa-endsin0", chapter: 7, topic: "Finite automata", type: "mc", rank: 30,
    prompt: "This finite automaton reads a string of \\(0\\)s and \\(1\\)s. The **double circle** is the accept state. Which strings does it **accept**?",
    diagram: { width: 470, height: 180,
      states: [
        { id: "q1", x: 150, y: 90, start: true, label: "q1" },
        { id: "q0", x: 340, y: 90, accept: true, label: "q0" }
      ],
      edges: [
        { from: "q1", to: "q0", label: "0", bend: 46 },
        { from: "q0", to: "q1", label: "1", bend: 46 },
        { from: "q1", to: "q1", label: "1", loop: "up" },
        { from: "q0", to: "q0", label: "0", loop: "up" }
      ] },
    choices: [
      "exactly the strings that **end in \\(0\\)**",
      "exactly the strings that **end in \\(1\\)**",
      "all strings containing at least one \\(0\\)",
      "only the string \\(0\\)"
    ],
    answer: 0,
    explanation: "Reading a \\(0\\) always lands you in \\(q0\\) (the accept state); reading a \\(1\\) always lands you in \\(q1\\). So after the last symbol you're in \\(q0\\) **exactly when that last symbol was a \\(0\\)** — the machine accepts precisely the strings ending in \\(0\\). Its two states remember just one thing: “was the last symbol a \\(0\\)?”",
    whyMatters: "This is a real, honest DFA recognizing a real language, \\(\\{w \\mid w\\text{ ends in }0\\}\\). It ties straight back to Module 6: a **language** is a set of strings, and this machine is a *decider* for one.",
    realWorld: "Checking “does this ID end in an even digit?” or “does this filename end in .txt?” is exactly this kind of last-symbol test.",
    source: "Finite automata" },

  { id: "ch7-dfa-finitememory", chapter: 7, topic: "Finite automata", type: "tf", rank: 35,
    prompt: "Because a finite automaton has only finitely many states, there is a hard limit to how much it can “remember” at once — its whole memory is just which of its finitely many states it's currently in.",
    answer: true,
    explanation: "True. A DFA's *only* memory is its current state, and there are finitely many. It can't jot anything down on the side. So it can track “last symbol was a \\(0\\)” or “count so far, mod 3,” but nothing that needs unlimited room.",
    whyMatters: "This single limitation is the reason a whole world of machines exists *above* finite automata. Understanding what finite memory **can't** do is what makes the Turing machine's extra power feel earned.",
    realWorld: "Tiny embedded controllers (a thermostat, a microwave) really are finite-state machines with strictly limited memory.",
    source: "Finite automata" },

  { id: "ch7-dfa-cantcount", chapter: 7, topic: "Finite automata", type: "mc", rank: 40,
    prompt: "Which task is a plain finite automaton **fundamentally unable** to do, no matter how many states you give it?",
    choices: [
      "Accept exactly the strings with an **equal** number of \\(0\\)s and \\(1\\)s, like \\(0^n1^n\\), for *every* \\(n\\)",
      "Accept strings that end in \\(0\\)",
      "Accept strings of even length",
      "Accept strings containing the pattern \\(101\\)"
    ],
    answer: 0,
    explanation: "To accept \\(0^n1^n\\) for **every** \\(n\\), the machine would need to count the \\(0\\)s — and \\(n\\) can be larger than any fixed number of states. With only finite memory it eventually loses count. The other three each need only a fixed amount of memory, so a DFA handles them.",
    whyMatters: "“A finite machine can't count without bound” is a headline result you'll prove rigorously in Theory of Computation (via the *pumping lemma*). It's the precise gap the Turing machine's tape will fill.",
    realWorld: "Matching every open bracket with a close bracket in code needs unbounded counting — which is why a simple regex can't fully validate nested parentheses.",
    source: "Finite automata" },

  /* ============ MEET THE TURING MACHINE ============ */

  { id: "ch7-tm-meet", chapter: 7, topic: "Meet the Turing machine", type: "mc", rank: 50,
    prompt: "Here is a **Turing machine**: a finite controller (the little state machine you already know) plus an **unlimited tape** it can read from and write to, with a head that moves left or right.\n\nCompared with a finite automaton, the one thing a Turing machine *adds* is…",
    svg: "<svg viewBox=\"0 0 560 250\" xmlns=\"http://www.w3.org/2000/svg\" class=\"automaton\" role=\"img\" aria-label=\"Turing machine: a control box connected by a head to an unlimited read-write tape\"><defs><marker id=\"ah7\" viewBox=\"0 0 10 10\" refX=\"8.5\" refY=\"5\" markerWidth=\"7\" markerHeight=\"7\" orient=\"auto-start-reverse\"><path d=\"M0,0 L10,5 L0,10 z\" fill=\"var(--ink-soft)\"/></marker></defs><g font-family=\"Georgia, 'Times New Roman', serif\"><rect x=\"210\" y=\"18\" width=\"140\" height=\"58\" rx=\"12\" fill=\"var(--panel)\" stroke=\"var(--ink)\" stroke-width=\"2\"/><text x=\"280\" y=\"42\" text-anchor=\"middle\" font-size=\"15\" fill=\"var(--ink)\">finite</text><text x=\"280\" y=\"62\" text-anchor=\"middle\" font-size=\"15\" fill=\"var(--ink)\">controller</text><line x1=\"280\" y1=\"76\" x2=\"280\" y2=\"120\" stroke=\"var(--ink-soft)\" stroke-width=\"2\"/><path d=\"M272 112 L280 124 L288 112\" fill=\"none\" stroke=\"var(--ink-soft)\" stroke-width=\"2\"/><text x=\"312\" y=\"104\" text-anchor=\"middle\" font-size=\"13\" font-style=\"italic\" fill=\"var(--ink-soft)\">head</text><g stroke=\"var(--ink)\" stroke-width=\"2\" fill=\"var(--panel-2)\"><rect x=\"40\" y=\"128\" width=\"60\" height=\"52\"/><rect x=\"100\" y=\"128\" width=\"60\" height=\"52\"/><rect x=\"160\" y=\"128\" width=\"60\" height=\"52\"/><rect x=\"220\" y=\"128\" width=\"60\" height=\"52\" fill=\"var(--brand-soft)\"/><rect x=\"280\" y=\"128\" width=\"60\" height=\"52\"/><rect x=\"340\" y=\"128\" width=\"60\" height=\"52\"/><rect x=\"400\" y=\"128\" width=\"60\" height=\"52\"/><rect x=\"460\" y=\"128\" width=\"60\" height=\"52\"/></g><g text-anchor=\"middle\" font-size=\"18\" fill=\"var(--ink)\"><text x=\"70\" y=\"161\">1</text><text x=\"130\" y=\"161\">0</text><text x=\"190\" y=\"161\">1</text><text x=\"250\" y=\"161\">1</text><text x=\"310\" y=\"161\">0</text><text x=\"370\" y=\"161\">_</text><text x=\"430\" y=\"161\">_</text><text x=\"490\" y=\"161\">_</text></g><text x=\"18\" y=\"161\" font-size=\"22\" fill=\"var(--ink-soft)\">…</text><text x=\"532\" y=\"161\" font-size=\"22\" fill=\"var(--ink-soft)\">…</text><text x=\"280\" y=\"212\" text-anchor=\"middle\" font-size=\"13\" font-style=\"italic\" fill=\"var(--ink-soft)\">unlimited tape — read, write, move left or right</text></g></svg>",
    choices: [
      "an unlimited read/write tape — like an endless roll of scratch paper it can write on and re-read",
      "the ability to accept or reject strings",
      "more than one start state",
      "faster electronics"
    ],
    answer: 0,
    explanation: "A Turing machine = a finite controller (states + transitions, just like a DFA) **plus an unlimited tape** it can both read *and write*, with a head that moves left or right. That one addition — endless scratch paper — is the whole difference. It can now count without limit, remember arbitrary amounts, and revisit its own notes.",
    whyMatters: "This is *the* model of computation. Its finite part is the DFA you just learned; its tape lifts the finite-memory ceiling. Everything in Theory of Computation about what computers can and can't do is stated in terms of this machine.",
    realWorld: "Your laptop is a Turing machine in spirit: a processor with a fixed instruction set (the controller) plus effectively unlimited memory (the tape).",
    source: "Turing machines" },

  { id: "ch7-tm-vs-dfa", chapter: 7, topic: "Meet the Turing machine", type: "multi", rank: 55,
    prompt: "What can a **Turing machine** do that a plain **finite automaton** cannot? *(Select all that apply.)*",
    choices: [
      "Write symbols onto its tape and read them back later",
      "Move back and forth over its input, not just left-to-right once",
      "Remember an unbounded amount of information (e.g. count arbitrarily high)",
      "Recognize strings that end in \\(0\\)",
      "Have a finite set of control states"
    ],
    answers: [0, 1, 2],
    explanation: "The tape is what unlocks the first three: **writing/re-reading**, **moving both directions**, and **unbounded memory**. The last two are things a DFA *already* does — a TM has them too, but they aren't the new powers. The tape is the whole upgrade.",
    whyMatters: "Listing the exact new abilities is how you'll reason about why a TM can solve problems (like \\(0^n1^n\\)) that stump every finite automaton. Same finite brain, but now with paper.",
    source: "Turing machines" },

  { id: "ch7-tm-churchturing", chapter: 7, topic: "Meet the Turing machine", type: "mc", rank: 60,
    prompt: "The **Church–Turing thesis** is the big idea that…",
    choices: [
      "anything that can be computed by *any* reasonable step-by-step method can be computed by a Turing machine — so “computable” and “doable by a Turing machine” mean the same thing",
      "Turing machines are the fastest possible computers",
      "every problem can be solved by some Turing machine",
      "computers will eventually become conscious"
    ],
    answer: 0,
    explanation: "The **Church–Turing thesis** says the Turing machine captures *everything* we'd intuitively call an algorithm: any real programming language, any gadget, any hand procedure computes exactly the same set of functions a TM can. It is *not* the claim that every problem is solvable — famously, some aren't.",
    whyMatters: "This is why one humble tape-machine gets to define “computable” for all of computer science. Every impossibility result you'll meet — like the halting problem — leans on this: if a *Turing machine* can't do it, *nothing* can.",
    realWorld: "It's why “can this be programmed at all?” has a single answer independent of language: Python, C, or a Turing machine all draw the same line between possible and impossible.",
    source: "Turing machines" },

  { id: "ch7-tm-fib-tape", chapter: 7, topic: "Meet the Turing machine", type: "fib", rank: 55,
    prompt: "Fill in the blank. A finite automaton's only memory is its current state; a Turing machine adds an unlimited read/write ___, which acts like endless scratch paper.",
    accept: ["tape", "the tape"],
    explanation: "The **tape** is the Turing machine's signature part: an unbounded strip of cells it can read, overwrite, and scan back and forth. That endless scratch paper is precisely what a finite automaton lacks.",
    source: "Turing machines" },

  /* ============ DISCUSSION 1 — the ladder switch → DFA → TM ============ */

  { id: "disc-ch7-ladder", chapter: 7, topic: "Meet the Turing machine", type: "discussion", rank: 65,
    prompt: "Let's climb the whole **ladder of machines** in one go, using one honest measuring stick: **how much can it remember?** A **vending machine** is a computer with tiny, fixed memory; a **Turing machine** is that same idea plus infinite scratch paper. Ready — one rung at a time.",
    steps: [
      { prompt: "**Rung 1 — a light switch.** It's either On or Off, and a press flips it. How much does it need to remember?", type: "mc",
        choices: ["Just one bit — “am I On or Off?”", "The entire history of every press, in order", "Nothing at all"], answer: 0,
        explain: "One bit. The whole machine is two states, and “which state” *is* the memory. This is the smallest interesting computer." },
      { prompt: "**Rung 2 — a vending machine / DFA.** It tracks how much money you've put in toward a $1.00 snack (say, in 25¢ steps). How much memory now?", type: "mc",
        choices: ["A finite, fixed amount — a handful of states like 0¢, 25¢, 50¢, 75¢", "Unlimited memory", "Exactly one bit, same as the switch"], answer: 0,
        explain: "More than a switch, but still **finite and fixed**: a few states for the running total. That's a finite automaton — its memory is bounded no matter how long you use it." },
      { prompt: "**Rung 3 — where finite machines hit a wall.** Now ask the vending machine to accept *any* amount of money in pennies and only vend once the total *exactly* matches a price that could be arbitrarily large. Why can't a finite machine promise this for *every* price?", type: "mc",
        choices: ["Counting to an unbounded number needs more memory than any fixed set of states has", "Pennies are too small to detect", "Vending machines are simply slow"], answer: 0,
        explain: "Right — unbounded counting needs unbounded memory. With only finitely many states, the machine eventually can't tell two different totals apart. Finite memory is the ceiling." },
      { prompt: "**Rung 4 — the Turing machine.** We keep the same finite controller but hand it an **unlimited tape** to write on. What does that buy us?", type: "mc",
        choices: ["It can now record and re-read as much as it needs — counting without limit, remembering arbitrary amounts", "It becomes infinitely fast", "It no longer needs any states"], answer: 0,
        explain: "The tape is endless scratch paper. Same finite “brain,” but now it can note down a tally of any size and check it later — lifting the finite-memory ceiling entirely." },
      { prompt: "So in one sentence: what is the essential difference between a vending machine and a Turing machine?", type: "mc",
        choices: ["A Turing machine is a finite machine plus unlimited scratch paper (a tape) to read and write", "A Turing machine has no states", "There is no real difference"], answer: 0,
        explain: "That's the headline of the whole subject: **finite controller + unlimited tape = Turing machine**, and that single addition is enough to capture everything we call computation." }
    ],
    explanation: "The ladder: **switch** (1 bit) → **DFA / vending machine** (finite, fixed memory) → **Turing machine** (finite controller + unlimited tape). Each rung adds memory; the tape is the leap from “bounded” to “anything computable.”",
    whyMatters: "This mental ladder — sorting machines by how much they can remember — *is* the backbone of Theory of Computation. You'll formalize each rung and prove exactly what lives on it.",
    realWorld: "Elevator buttons (finite) vs. a spreadsheet you can keep adding rows to (effectively a tape) is the same jump in everyday tools.",
    source: "Turing machines" },

  /* ============ DISCUSSION 2 — the handoff to Theory of Computation ============ */

  { id: "disc-ch7-handoff", chapter: 7, topic: "Meet the Turing machine", type: "discussion", rank: 70,
    prompt: "**Look how far you've come.** You started not knowing what \\(\\in\\) meant. Let's confirm you now own the exact vocabulary that Theory of Computation is built on — then walk through the door.",
    steps: [
      { prompt: "You can read a **state diagram**: circles are states, arrows are labeled moves, the double circle is an accept state, and the little incoming arrow marks the start. True or false — you've now read several of these?", type: "tf", answer: true,
        explain: "True — the turnstile, the light switch, and the “ends in 0” machine were all real state diagrams, drawn in the exact notation the next course uses." },
      { prompt: "A **DFA (finite automaton)** is best summarized as…", type: "mc",
        choices: ["a machine whose entire memory is its current state, reading input once and accepting or rejecting", "a machine with unlimited memory", "a kind of number"], answer: 0,
        explain: "Yes: finite states, read once, accept or reject. Its memory *is* its state. You can define it and trace it — that's the ToC starting line." },
      { prompt: "An **algorithm** is…", type: "mc",
        choices: ["a finite, unambiguous, step-by-step procedure that always halts with an answer", "any fast program", "a Turing machine with no tape"], answer: 0,
        explain: "Exactly the definition we opened with. Theory of Computation studies which problems have one — you now know precisely what's being asked." },
      { prompt: "A **Turing machine** is…", type: "mc",
        choices: ["a finite controller plus an unlimited read/write tape — the model of everything computable", "a faster kind of finite automaton", "a physical brand of computer"], answer: 0,
        explain: "The finite brain of a DFA plus endless scratch paper. This is the machine the whole next course revolves around." },
      { prompt: "So: do you now have the four ideas — a **state**, a **DFA**, an **algorithm**, and a **Turing machine** — needed to start **Theory of Computation**?", type: "tf", answer: true,
        explain: "You do. That's the entire on-ramp. From here, the Theory of Computation app takes these exact objects and asks the big questions: what can be decided, what's provably impossible, and what's merely hard. Go." }
    ],
    explanation: "You now hold the four keys — **state, DFA, algorithm, Turing machine** — and can read the state-diagram notation the next course speaks in. That's precisely the vocabulary Theory of Computation assumes on page one.",
    whyMatters: "This is the handoff. Everything from Module 0's symbols to Module 6's languages was runway for exactly these machines; the ToC app picks up right here and runs with them.",
    realWorld: "It's the same moment as finishing “learn the rules of chess” and sitting down for your first real game — you know the pieces; now you play.",
    source: "Turing machines" }

]);
