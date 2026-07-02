/* Module 6 — Graphs. A graph = dots (nodes/vertices) joined by lines (edges).
   Directed vs undirected, degree (count the lines touching a dot), paths,
   cycles, connected, and trees. Beginner-first and VERY visual: most items show
   a drawn graph and ask the reader to read something off it. The diagram
   renderer draws every edge with an arrowhead; for "undirected" graphs we treat
   the lines as two-way and say so in words. (Inner quotes use curly “ ”.) */
TOC.addQuestions([

  /* ---------- What is a graph ---------- */
  { id: "ch6-what-is-graph", chapter: 6, topic: "What is a graph", type: "mc", rank: 0,
    prompt: "In math, a **graph** is made of two things. Which two?",
    choices: [
      "**nodes** (dots) and **edges** (lines connecting the dots)",
      "an x-axis and a y-axis, like a plotted curve",
      "bars and numbers, like a bar chart",
      "rows and columns, like a spreadsheet"
    ],
    answer: 0,
    explanation: "A graph is just **dots joined by lines**: the dots are **nodes** (also called **vertices**) and the lines are **edges**. It has nothing to do with the “graph” of a function (that curve on an x–y grid) — same word, totally different thing.",
    whyMatters: "This one picture — dots and lines — models friendships, road maps, web links, family trees, and the state diagrams you'll meet later. Getting the vocabulary down now makes all of that click.",
    realWorld: "A subway map is a graph: stations are nodes, the track between two stations is an edge.",
    source: "Graphs" },

  { id: "ch6-vocab-fib", chapter: 6, topic: "What is a graph", type: "fib", rank: 0,
    prompt: "The dots in a graph are called nodes, or by their fancier name: ___ (singular; plural is “vertices”).",
    accept: ["vertex", "a vertex", "node"],
    explanation: "One dot is a **vertex** (plural **vertices**); “node” is the everyday synonym. The lines are **edges**. So a graph is a set of vertices plus a set of edges joining pairs of them.",
    source: "Graphs" },

  { id: "ch6-read-nodes-edges", chapter: 6, topic: "What is a graph", type: "mc", rank: 30,
    prompt: "Read this graph. How many **nodes** and how many **edges** does it have?",
    diagram: { width: 420, height: 220, states: [
      { id: "A", x: 90,  y: 55,  label: "A" },
      { id: "B", x: 320, y: 55,  label: "B" },
      { id: "C", x: 320, y: 175, label: "C" },
      { id: "D", x: 90,  y: 175, label: "D" }
    ], edges: [
      { from: "A", to: "B" },
      { from: "B", to: "C" },
      { from: "C", to: "D" },
      { from: "D", to: "A" },
      { from: "A", to: "C" }
    ] },
    choices: [
      "4 nodes and 5 edges",
      "5 nodes and 4 edges",
      "4 nodes and 4 edges",
      "5 nodes and 5 edges"
    ],
    answer: 0,
    explanation: "Count the dots: A, B, C, D → **4 nodes**. Count the lines: the square A–B, B–C, C–D, D–A gives 4, plus the diagonal A–C makes **5 edges**. Just count what you see.",
    whyMatters: "Reading “how many dots, how many lines” straight off a picture is the base skill for everything else in this module — degree, paths, cycles all start with careful counting.",
    realWorld: "Like counting cities and the roads between them on a map before planning a trip.",
    source: "Graphs" },

  /* ---------- Directed vs undirected ---------- */
  { id: "ch6-directed-vs-undirected", chapter: 6, topic: "Directed vs undirected", type: "mc", rank: 10,
    prompt: "What's the difference between a **directed** and an **undirected** graph?",
    choices: [
      "Directed edges are one-way arrows (A→B); undirected edges are plain two-way lines (A–B goes both ways)",
      "Directed graphs have more nodes than undirected ones",
      "Directed graphs are always drawn as circles; undirected ones as squares",
      "There is no real difference — the words are interchangeable"
    ],
    answer: 0,
    explanation: "An **undirected** edge is a plain line: if A connects to B, B connects to A. A **directed** edge is an **arrow** with a direction: A→B does **not** automatically give you B→A. Think one-way vs two-way streets.",
    whyMatters: "Direction changes everything: “A follows B” on social media is directed (one-way), but “A is B's sibling” is undirected (mutual). Later, machine state-diagrams are directed graphs.",
    realWorld: "Twitter/X follows are directed (you can follow someone who doesn't follow back). Facebook friendship is undirected (it's always mutual).",
    source: "Graphs" },

  { id: "ch6-directed-read", chapter: 6, topic: "Directed vs undirected", type: "mc", rank: 35,
    prompt: "This is a **directed** graph — the arrows show one-way links. Starting at **A**, which node can you reach by following arrows *in the direction they point*?",
    diagram: { width: 420, height: 150, states: [
      { id: "A", x: 70,  y: 75 },
      { id: "B", x: 210, y: 75 },
      { id: "C", x: 350, y: 75 }
    ], edges: [
      { from: "A", to: "B" },
      { from: "B", to: "C", bend: 40 },
      { from: "C", to: "B", bend: 40 }
    ] },
    choices: [
      "B and C (A→B, then B→C)",
      "Nothing — A has no outgoing arrow",
      "Only A",
      "Every node, in any direction"
    ],
    answer: 0,
    explanation: "Follow the arrowheads: **A→B**, and from B the arrow **B→C**. So from A you can reach **B and then C**. (C→B loops back to B, but that doesn't get you anywhere new.) In a directed graph you may only travel the way the arrow points.",
    whyMatters: "“What can I reach from here, following the arrows?” is exactly the question a computer asks when tracing links, dependencies, or the states of a machine.",
    realWorld: "Clicking web links: page A links to B, B links to C — you can surf A→B→C, but a link only works in the direction it points.",
    source: "Graphs" },

  { id: "ch6-undirected-symmetric", chapter: 6, topic: "Directed vs undirected", type: "tf", rank: 10,
    prompt: "In an **undirected** graph, if there is an edge between A and B, then you can travel from A to B **and** from B to A.",
    answer: true,
    explanation: "True. An undirected edge is two-way by definition — it's a plain line with no arrow, so it works in both directions. (In a *directed* graph you'd need a separate arrow for each direction.)",
    source: "Graphs" },

  /* ---------- Degree ---------- */
  { id: "ch6-degree-def", chapter: 6, topic: "Degree", type: "mc", rank: 10,
    prompt: "The **degree** of a node is…",
    choices: [
      "the number of edges touching that node (how many lines meet at that dot)",
      "how far the node is from the top of the picture",
      "the total number of nodes in the whole graph",
      "the length of the longest line coming out of it"
    ],
    answer: 0,
    explanation: "**Degree = how many edges touch the node.** You literally count the line-ends meeting at that dot. A node with 3 edges has degree 3; a lonely node with no edges has degree 0.",
    whyMatters: "Degree is the simplest “how important / how connected is this node” measure — it's how you spot hubs (high degree) versus dead-ends (degree 1) in any network.",
    realWorld: "Your degree in a friendship graph is just your number of friends.",
    source: "Graphs" },

  { id: "ch6-degree-count-b", chapter: 6, topic: "Degree", type: "mc", rank: 35,
    prompt: "Read the drawn graph. What is the **degree of node B** (how many edges touch B)?",
    diagram: { width: 440, height: 230, states: [
      { id: "A", x: 90,  y: 60,  label: "A" },
      { id: "B", x: 260, y: 60,  label: "B" },
      { id: "C", x: 370, y: 175, label: "C" },
      { id: "D", x: 175, y: 175, label: "D" },
      { id: "E", x: 60,  y: 175, label: "E" }
    ], edges: [
      { from: "A", to: "B" },
      { from: "B", to: "C" },
      { from: "B", to: "D" },
      { from: "A", to: "E" },
      { from: "D", to: "E" }
    ] },
    choices: ["3", "2", "4", "1"],
    answer: 0,
    explanation: "Look at every line that meets B: B–A, B–C, and B–D. That's **3** edges, so B has **degree 3**. (A has degree 2, C has 1, D has 2, E has 2.)",
    whyMatters: "Counting degree off a picture is a careful-looking skill — miss one faint line and the count is wrong. Slowing down to trace each edge is the whole game.",
    realWorld: "In a road map, a town's degree is how many roads run into it — a degree-1 town is at the end of a dead-end road.",
    source: "Graphs" },

  { id: "ch6-degree-count-c", chapter: 6, topic: "Degree", type: "fib", rank: 35,
    prompt: "Same style of picture. Give the **degree of node C** as a number.",
    diagram: { width: 440, height: 230, states: [
      { id: "A", x: 80,  y: 60,  label: "A" },
      { id: "B", x: 220, y: 55,  label: "B" },
      { id: "C", x: 360, y: 60,  label: "C" },
      { id: "D", x: 300, y: 180, label: "D" },
      { id: "E", x: 140, y: 180, label: "E" }
    ], edges: [
      { from: "A", to: "B" },
      { from: "B", to: "C" },
      { from: "C", to: "D" },
      { from: "D", to: "E" },
      { from: "E", to: "A" },
      { from: "B", to: "E" }
    ] },
    accept: ["2", "two"],
    explanation: "Two lines meet at C: B–C and C–D. So **degree of C = 2**. (Every node here has degree 2 except B and E, which each have degree 3.)",
    whyMatters: "Being able to read *any* node's degree, not just the obvious ones, is what lets you compare nodes and find the busiest spots in a network.",
    source: "Graphs" },

  { id: "ch6-handshake", chapter: 6, topic: "Degree", type: "mc", rank: 40,
    prompt: "Neat fact: if you add up the degrees of **all** nodes in an undirected graph, you always get… (hint: every edge has two ends, and each end adds 1 to some node's degree)",
    choices: [
      "exactly **twice the number of edges**",
      "exactly the number of edges",
      "exactly the number of nodes",
      "a different random number every time"
    ],
    answer: 0,
    explanation: "Each edge is a line with **two ends**, and each end bumps up one node's degree by 1. So summing all degrees counts every edge twice → the total is **2 × (number of edges)**. This is the “handshake lemma.”",
    whyMatters: "It's a first taste of a **counting argument** — proving something must be true by counting the same thing two ways. That style of reasoning runs all through discrete math.",
    realWorld: "At a party, if you total up how many hands everyone shook, you get twice the number of handshakes — nobody shakes a hand alone.",
    source: "Handshake lemma" },

  /* ---------- Paths & cycles ---------- */
  { id: "ch6-path-def", chapter: 6, topic: "Paths & cycles", type: "mc", rank: 10,
    prompt: "A **path** in a graph is…",
    choices: [
      "a route that walks from node to node along edges (like following roads from town to town)",
      "any single node, all by itself",
      "the shortest line you could draw across the whole picture",
      "a node that has no edges"
    ],
    answer: 0,
    explanation: "A **path** is a trip through the graph: start at some node and hop along edges to reach others, e.g. A→B→C. You may only step along edges that actually exist — no jumping across gaps.",
    whyMatters: "“Is there a path from here to there?” is one of the most-asked questions in all of computing — routing, mazes, network connectivity, and reachability in a machine are all path questions.",
    realWorld: "Google Maps finding a route from your house to the airport is finding a path in the road graph.",
    source: "Graphs" },

  { id: "ch6-find-path", chapter: 6, topic: "Paths & cycles", type: "mc", rank: 35,
    prompt: "Using this graph, which sequence is a **valid path from A to D** (every consecutive pair must be joined by an edge)?",
    diagram: { width: 470, height: 160, states: [
      { id: "A", x: 60,  y: 80 },
      { id: "B", x: 190, y: 80 },
      { id: "C", x: 320, y: 80 },
      { id: "D", x: 410, y: 80 }
    ], edges: [
      { from: "A", to: "B" },
      { from: "B", to: "C" },
      { from: "C", to: "D" }
    ] },
    choices: [
      "A – B – C – D",
      "A – D (straight across)",
      "A – C – D",
      "A – B – D"
    ],
    answer: 0,
    explanation: "The only edges are A–B, B–C, C–D — a straight chain. So the path from A to D must hop **A–B–C–D**. The others (A–D, A–C, B–D) use lines that aren't drawn, so they're not allowed.",
    whyMatters: "Checking a path “edge by edge” — is *this* step actually connected? — is precisely how you verify a route is real instead of wishful.",
    realWorld: "You can't drive straight from A to D if there's no road; you must go through the towns that are actually connected.",
    source: "Graphs" },

  { id: "ch6-cycle-def", chapter: 6, topic: "Paths & cycles", type: "mc", rank: 20,
    prompt: "A **cycle** is…",
    choices: [
      "a path that loops back to where it started (start and end at the same node, without reusing an edge)",
      "a node with the highest degree",
      "an edge that connects a node to itself",
      "a graph with no edges at all"
    ],
    answer: 0,
    explanation: "A **cycle** is a closed loop: you set off from a node, walk along distinct edges, and arrive **back at the start** — like A→B→C→A. A graph with no cycles at all is called **acyclic**.",
    whyMatters: "Cycles mean “you can go in circles.” Detecting them matters everywhere: deadlocks, infinite loops, circular dependencies, and (as you'll see next) whether a graph is a tree.",
    realWorld: "A roundabout route that brings you back to your own front door is a cycle.",
    source: "Graphs" },

  { id: "ch6-spot-cycle", chapter: 6, topic: "Paths & cycles", type: "mc", rank: 35,
    prompt: "Read this graph. Which set of nodes forms a **cycle** (a loop back to the start)?",
    diagram: { width: 460, height: 220, states: [
      { id: "A", x: 110, y: 55  },
      { id: "B", x: 280, y: 55  },
      { id: "C", x: 280, y: 175 },
      { id: "A2", x: 110, y: 175, label: "D" },
      { id: "E", x: 410, y: 115 }
    ], edges: [
      { from: "A", to: "B" },
      { from: "B", to: "C" },
      { from: "C", to: "A2" },
      { from: "A2", to: "A" },
      { from: "B", to: "E" }
    ] },
    choices: [
      "A – B – C – D – back to A",
      "B – E – back to B",
      "A – B – E",
      "there is no cycle in this graph"
    ],
    answer: 0,
    explanation: "Trace the square: A–B, B–C, C–D, D–A brings you **back to A** — that's a cycle. Node E only has the single edge B–E (a dead-end stub), so it can't be part of any loop.",
    whyMatters: "Spotting the loop versus the dead-end branch is exactly how you tell a “goes in circles” structure from a tidy branching one — the difference between a tangled graph and a tree.",
    realWorld: "The square of streets you can walk around and return home is the cycle; the dead-end cul-de-sac (E) is not.",
    source: "Graphs" },

  { id: "ch6-selfloop", chapter: 6, topic: "Paths & cycles", type: "tf", rank: 30,
    prompt: "Look at node A. The little loop drawn on it is an edge from A back to **itself** (a “self-loop”), which by itself already counts as going in a circle.",
    diagram: { width: 360, height: 150, states: [
      { id: "A", x: 120, y: 90 },
      { id: "B", x: 260, y: 90 }
    ], edges: [
      { from: "A", to: "A", loop: "up" },
      { from: "A", to: "B" }
    ] },
    answer: true,
    explanation: "True. A **self-loop** is an edge whose two ends are the same node, so A → A is already a loop — the smallest possible cycle. (It also adds 2 to A's degree, since both ends of the edge touch A.)",
    source: "Graphs" },

  /* ---------- Connected ---------- */
  { id: "ch6-connected-def", chapter: 6, topic: "Connected", type: "mc", rank: 20,
    prompt: "An undirected graph is **connected** when…",
    choices: [
      "you can get from any node to any other node by following edges (the graph is all one piece)",
      "every node is joined to every other node directly, with no exceptions",
      "it contains at least one cycle",
      "it has more edges than nodes"
    ],
    answer: 0,
    explanation: "**Connected = all one piece**: pick any two nodes and there's *some* path between them. It does **not** require every pair to be directly joined — just reachable somehow. If the graph falls into separate clumps, it's **disconnected**.",
    whyMatters: "“Is the whole thing reachable?” decides whether a network, a group chat, or a set of web pages hangs together or splits into islands that can't talk to each other.",
    realWorld: "A phone network is connected if any phone can eventually reach any other; if two regions have no link between them, the network is disconnected.",
    source: "Graphs" },

  { id: "ch6-disconnected-read", chapter: 6, topic: "Connected", type: "mc", rank: 35,
    prompt: "Is this graph **connected** (all one piece), and why?",
    diagram: { width: 460, height: 180, states: [
      { id: "A", x: 70,  y: 60  },
      { id: "B", x: 200, y: 60  },
      { id: "C", x: 135, y: 150 },
      { id: "D", x: 350, y: 60  },
      { id: "E", x: 410, y: 150 }
    ], edges: [
      { from: "A", to: "B" },
      { from: "B", to: "C" },
      { from: "C", to: "A" },
      { from: "D", to: "E" }
    ] },
    choices: [
      "No — it's in two separate pieces: the triangle {A, B, C} and the edge {D, E}, with nothing linking them",
      "Yes — you can reach every node from every other node",
      "No — because it contains a cycle",
      "Yes — because it has exactly 5 nodes"
    ],
    answer: 0,
    explanation: "There's no edge bridging {A, B, C} to {D, E}, so you can't walk from, say, A to D. The graph is **disconnected** — two separate components. Being all one piece (not the number of nodes or the presence of a cycle) is what “connected” means.",
    whyMatters: "Seeing the picture split into islands is the visual meaning of disconnected — the moment you notice “there's no line crossing this gap,” you've found the break.",
    realWorld: "Two friend-groups with no mutual friend between them form a disconnected social graph — no message can pass from one group to the other.",
    source: "Graphs" },

  /* ---------- Trees ---------- */
  { id: "ch6-tree-def", chapter: 6, topic: "Trees", type: "mc", rank: 25,
    prompt: "A **tree** is a special kind of graph. Which description is right?",
    choices: [
      "connected (all one piece) **and** has no cycles (no loops)",
      "any graph that is drawn to look like a plant",
      "a graph where every node has exactly 3 edges",
      "a graph with at least one cycle in it"
    ],
    answer: 0,
    explanation: "A **tree** is a graph that is **connected** *and* **acyclic** (no cycles). It's all one piece, with no loops anywhere — so there's exactly **one** path between any two nodes. Family trees and folder structures are the everyday examples.",
    whyMatters: "Trees are the tidiest, most useful graphs in all of CS: file systems, decision trees, and the parse trees you'll meet in the Theory app are all trees. “Connected, no loops” is worth memorizing.",
    realWorld: "The folders on your computer form a tree: one root, branching into subfolders, never looping back on themselves.",
    source: "Trees" },

  { id: "ch6-tree-edges", chapter: 6, topic: "Trees", type: "mc", rank: 30,
    prompt: "A tree with \\(n\\) nodes always has exactly how many edges?",
    choices: [
      "\\(n-1\\)",
      "\\(n\\)",
      "\\(n+1\\)",
      "\\(2n\\)"
    ],
    answer: 0,
    explanation: "A tree on \\(n\\) nodes has exactly \\(n-1\\) edges. Picture building it: start with 1 node and no edges, then every new node you add needs exactly **one** edge to attach it — so \\(n\\) nodes use \\(n-1\\) edges. One more edge would create a cycle; one fewer would split it into pieces.",
    whyMatters: "This \\(n-1\\) fact is a quick “is it a tree?” sanity check, and it's the kind of clean, provable pattern (via induction) that discrete math is all about.",
    realWorld: "To connect \\(n\\) computers into one network with no redundant loops, you need exactly \\(n-1\\) cables — the minimum to link them all.",
    source: "Trees" },

  { id: "ch6-is-it-a-tree", chapter: 6, topic: "Trees", type: "mc", rank: 35,
    prompt: "Read this graph. Is it a **tree**? (Recall: a tree is connected with **no** cycles.)",
    diagram: { width: 440, height: 210, states: [
      { id: "A", x: 210, y: 40  },
      { id: "B", x: 110, y: 120 },
      { id: "C", x: 310, y: 120 },
      { id: "D", x: 60,  y: 190 },
      { id: "E", x: 160, y: 190 }
    ], edges: [
      { from: "A", to: "B" },
      { from: "A", to: "C" },
      { from: "B", to: "D" },
      { from: "B", to: "E" }
    ] },
    choices: [
      "Yes — it's all one piece and has no loops (5 nodes, 4 edges, which is \\(n-1\\))",
      "No — it contains a cycle",
      "No — it is disconnected",
      "No — because one node has degree 2"
    ],
    answer: 0,
    explanation: "Every node hangs off A with no loop anywhere, and you can reach them all — so it's **connected and acyclic**: a tree. Check the count: **5 nodes, 4 edges**, matching \\(n-1 = 5-1 = 4\\). A branches to B and C; B branches to D and E.",
    whyMatters: "This is the payoff of the module — you read a picture and combine three ideas at once (connected, no cycles, the \\(n-1\\) edge count) to classify the whole structure.",
    realWorld: "It's shaped exactly like a family tree or an org chart: one node at the top, branching down, never circling back.",
    source: "Trees" },

  /* ---------- discussion: graphs are everywhere ---------- */
  { id: "disc-ch6-everywhere", chapter: 6, topic: "What is a graph", type: "discussion", rank: 25,
    prompt: "Graphs aren't an abstract math toy — they're a **lens** you can lay over almost anything: a social network, a map, the web, even a maze. Let's model a few and watch the same dots-and-lines idea fit them all.",
    steps: [
      { prompt: "**Social network.** People are the dots. What should the **edges** be, so that “A is friends with B” works the same both ways?", type: "mc",
        choices: [
          "**Undirected** edges — friendship is mutual, so a plain two-way line fits",
          "**Directed** edges — because friendship only goes one way",
          "No edges — people aren't connected to anything"
        ], answer: 0,
        explain: "Friendship is mutual: if A is friends with B, then B is friends with A. That symmetry is exactly what an **undirected** edge captures. (A *follower* graph would be directed — following isn't always returned.)" },
      { prompt: "**A road map.** Cities are the dots and roads are the edges. In this graph, what does a **path** represent?", type: "mc",
        choices: [
          "A route you could actually drive — city to city along real roads",
          "The single busiest city in the whole country",
          "A city with no roads leading out of it"
        ], answer: 0,
        explain: "A **path** — a sequence of cities joined by roads — is literally a driving route. Finding a *short* path is exactly what a navigation app does." },
      { prompt: "**The web.** Web pages are the dots and links are the edges. Should these edges be directed or undirected?", type: "mc",
        choices: [
          "**Directed** — page A can link to B without B linking back",
          "**Undirected** — every link is automatically two-way",
          "It doesn't matter; links have no direction"
        ], answer: 0,
        explain: "A hyperlink points **one way**: A can link to B while B never links back. So the web is a **directed** graph — arrows, not plain lines. (Search engines rank pages partly by who links to whom.)" },
      { prompt: "**A maze.** Rooms are dots and doorways are edges. “Can I get from the entrance to the exit?” is really which graph question?", type: "mc",
        choices: [
          "“Is there a **path** from the entrance node to the exit node?”",
          "“What is the **degree** of the entrance?”",
          "“Does the maze contain a self-loop?”"
        ], answer: 0,
        explain: "Solving a maze = finding a **path** from the start room to the exit room through connected doorways. Whether one exists at all is the “are these two nodes connected?” question." }
    ],
    explanation: "The very same graph — dots (nodes) joined by lines (edges) — models friends, cities, web pages, and mazes. Choosing **directed vs undirected** and asking about **paths** or **connectivity** is how you turn a real-world question into a graph question you can actually answer.",
    whyMatters: "This modeling move — “what are my nodes, what are my edges?” — is the doorway from a messy real problem to a clean one a computer can solve. It's the whole reason graphs are everywhere in CS.",
    realWorld: "Route finders, social-network friend suggestions, web search ranking, and game maze-solvers are all graph algorithms wearing different costumes.",
    source: "Graphs" }

]);
