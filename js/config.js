/* Global config for "Toddler to Turing" — the discrete-math on-ramp.
   Same engine as the ToC review app; the "chapters" are learning modules that
   build from zero background up to "meet the Turing machine." */
(function (root) {
  var TOC = (root.TOC = root.TOC || {});

  // The ladder: each module unlocks the next (gated), so you can't get lost.
  TOC.CHAPTERS = [
    { n: 0, title: "Symbols & Notation", short: "Start", blurb: "Decoding the scary symbols — variables, ∈, ∀/∃, and why math is written the way it is." },
    { n: 1, title: "Logic", short: "Logic", blurb: "True/false, and·or·not, “if…then”, and the quantifiers ∀ (for all) and ∃ (there exists)." },
    { n: 2, title: "Sets", short: "Sets", blurb: "Collections of things: membership, subsets, union/intersection/complement, power sets, Venn diagrams." },
    { n: 3, title: "Functions & Relations", short: "Functions", blurb: "Input→output machines; one-to-one and onto; relations and equivalence." },
    { n: 4, title: "Proofs & Induction", short: "Proofs", blurb: "What a proof actually is: direct, contradiction, contrapositive, and induction (dominoes)." },
    { n: 5, title: "Strings & Languages", short: "Strings", blurb: "Alphabets, strings, the empty string ε, Σ*, and languages as sets of strings — the bridge to CS." },
    { n: 6, title: "Graphs", short: "Graphs", blurb: "Dots and lines: nodes, edges, paths, cycles, and trees." },
    { n: 7, title: "Machines & Algorithms", short: "Machines", blurb: "States, step-by-step recipes, finite automata — and finally, meet the Turing machine." }
  ];

  // No exam checkpoints in the on-ramp.
  TOC.EXAMS = [];
  TOC.isExamBucket = function (n) { return n >= 100; };  // never true here
  TOC.examBucket = function () { return null; };
  TOC.allChapters = function () { return TOC.CHAPTERS.concat(TOC.EXAMS); };
  TOC.chapterMeta = function (n) {
    return TOC.allChapters().find(function (c) { return c.n === n; }) || { n: n, title: "Module " + n, short: "M" + n, blurb: "" };
  };

  TOC.DEFAULTS = {
    masterStreak: 3,
    unlockThreshold: 0.85,   // a touch gentler than the ToC app
    mode: "guided",
    ramp: true,
    theme: "light"
  };

  TOC.RAMP_THRESHOLD = 0.7;

  TOC.rankOf = function (q) {
    if (q.rank != null) return q.rank;
    if (q.type === "discussion") return 30;
    var lp = (q.prompt || "").toLowerCase();
    if (/in plain terms|what is a|what is an|what is the|what does .*(mean|denote|stand for)|shorthand for|\bis called\b|\bare called\b|called the|denoted|the term for|stands for|what do we call/.test(lp)) return 0;
    if (q.diagram || q.grid) return 40;
    if (/\btrace\b|how many|\bcompute\b|plug in|which of|fill|evaluate/.test(lp)) return 30;
    if (/\bprove\b|induction|why is|why does|\bconstruct\b|contradiction/.test(lp)) return 40;
    if (q.type === "tf" || q.type === "fib") return 10;
    if (q.type === "order") return 30;
    return 20;
  };

  TOC.rankLabel = function (r) {
    if (r <= 0) return "Basics";
    if (r < 20) return "Easy";
    if (r < 30) return "Core";
    if (r < 40) return "Harder";
    return "Challenge";
  };

  TOC.INTERVALS = { 1: 1, 2: 2, 3: 4, 4: 8, 5: 16, 6: 32 };
})(typeof window !== "undefined" ? window : globalThis);
