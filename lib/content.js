export const site = {
  name: "dMAT Prep Hub",
  tagline: "Structured prep for dMAT applicants",
  email: "hello@dmatprephub.com",
  whatsapp: "+91 00000 00000",
  domain: "https://dmatprephub.com"
};

export const courseMap = {
  "core-module": {
    slug: "core-module",
    title: "Core Module Mastery",
    eyebrow: "General aptitude",
    duration: "4 weeks",
    level: "Beginner to advanced",
    price: "₹4,999",
    priceNote: "one-time access",
    envPriceKey: "STRIPE_PRICE_CORE_MODULE",
    isPaid: true,
    hero: "Master the three Core Module formats with no-notes strategies, speed drills, lesson videos, and timed practice.",
    description:
      "Train Figure Sequences, Mathematical Equations, and Latin Squares with a structured roadmap built around speed, accuracy, and mental solving.",
    outcomes: [
      "Recognize movement, rotation, colour, bounce, and border rules quickly.",
      "Solve equation systems mentally with substitution and compact checking.",
      "Use row-column exclusion in Latin Squares without over-solving the grid.",
      "Build stamina for timed 25-minute subtests."
    ],
    modules: [
      {
        title: "Orientation and Test Strategy",
        lessons: ["dmat-orientation", "no-notes-strategy"],
        summary: "Understand the exam flow, timing pressure, guessing rules, and how to practise without notes.",
        free: true
      },
      {
        title: "Figure Sequences",
        lessons: ["figure-sequences-rules", "figure-sequences-speed-drills"],
        summary: "Track objects, identify rule families, and predict the next two matrices.",
        free: false
      },
      {
        title: "Mathematical Equations",
        lessons: ["mental-equations", "equation-shortcuts"],
        summary: "Solve systems with small positive integers using mental substitution and checks.",
        free: false
      },
      {
        title: "Latin Squares",
        lessons: ["latin-squares-elimination", "latin-squares-hard-cases"],
        summary: "Use forced cells and candidate elimination to answer the target cell quickly.",
        free: false
      }
    ]
  },
  "data-science": {
    slug: "data-science",
    title: "Data Science Subject Prep",
    eyebrow: "Subject module",
    duration: "5 weeks",
    level: "Bachelor review",
    price: "₹6,999",
    priceNote: "one-time access",
    envPriceKey: "STRIPE_PRICE_DATA_SCIENCE",
    isPaid: true,
    hero: "Prepare for programming, logic, mathematics, and applied data-science style reasoning from technical prompts.",
    description:
      "A subject-prep track for students applying to Data Science or related computational programmes.",
    outcomes: [
      "Refresh Java-style data types, integer division, and type conversion.",
      "Practise Boolean logic, truth tables, and circuit-style reasoning.",
      "Review matrices, eigenvalues, PCA/LDA ideas, and data-reduction reasoning.",
      "Answer passage-based subject questions using only the information that matters."
    ],
    modules: [
      {
        title: "Programming Foundations",
        lessons: ["programming-data-types", "integer-division-traps"],
        summary: "Data types, memory sizes, conversions, and expression evaluation.",
        free: true
      },
      {
        title: "Boolean Logic",
        lessons: ["boolean-logic-truth-tables", "logic-circuit-reading"],
        summary: "AND/OR/NOT, minterms, CDNF, and circuit-to-table reasoning.",
        free: false
      },
      {
        title: "Mathematics for Data Science",
        lessons: ["linear-algebra-pca", "matrix-rank-eigenvalues"],
        summary: "Matrices, rank, eigenvalues, and dimensionality-reduction logic.",
        free: false
      },
      {
        title: "Applied Data Reasoning",
        lessons: ["data-passage-strategy", "classification-metrics"],
        summary: "Read dense prompts, extract variables, and evaluate model/metric questions.",
        free: false
      }
    ]
  },
  "battery-engineering": {
    slug: "battery-engineering",
    title: "Battery Science & Engineering Prep",
    eyebrow: "Subject module",
    duration: "6 weeks",
    level: "Bachelor review",
    price: "₹7,999",
    priceNote: "one-time access",
    envPriceKey: "STRIPE_PRICE_BATTERY",
    isPaid: true,
    hero: "A subject-prep track covering Chemistry, Physics, Computer Science, Electrical Engineering, and Mechanical Engineering reasoning.",
    description:
      "Designed for battery-related engineering applicants who need to review technical concepts and practise passage-based single-choice questions.",
    outcomes: [
      "Review redox, acid-base, IR spectroscopy, and electrochemical foundations.",
      "Practise physics and electrical engineering tasks with formulas and graphs.",
      "Strengthen mechanical-engineering reasoning from technical passages.",
      "Choose an advanced track based on your target programme."
    ],
    modules: [
      {
        title: "Chemistry Foundations",
        lessons: ["redox-reading-strategy", "acid-base-buffers"],
        summary: "Oxidation numbers, acid-base equations, titration logic, and IR principles.",
        free: true
      },
      {
        title: "Physics Foundations",
        lessons: ["physics-formula-prompts", "oscillation-corrections"],
        summary: "Formula reading, assumptions, oscillations, waves, and solid-state prompts.",
        free: false
      },
      {
        title: "Electrical Engineering",
        lessons: ["fourier-series-basics", "electric-circuit-reasoning"],
        summary: "Periodic signals, Fourier terms, Ohm's law, and parallel-resistance reasoning.",
        free: false
      },
      {
        title: "Mechanical Engineering",
        lessons: ["materials-reading", "mechanical-passage-questions"],
        summary: "Synthetic materials, properties, processes, and passage-based question solving.",
        free: false
      }
    ]
  },
  "complete-bundle": {
    slug: "complete-bundle",
    title: "Complete dMAT Prep Bundle",
    eyebrow: "Best value",
    duration: "8 weeks",
    level: "Full preparation",
    price: "₹14,999",
    priceNote: "all tracks included",
    envPriceKey: "STRIPE_PRICE_COMPLETE_BUNDLE",
    isPaid: true,
    hero: "Core Module + Data Science + Battery Engineering + mock tests and progress dashboard.",
    description: "A complete bundle for students who want full access across all current tracks and mock-test practice.",
    outcomes: ["Unlock every lesson", "Use all practice sets", "Track progress", "Prepare with a full roadmap"],
    modules: []
  }
};

export const courses = Object.values(courseMap).filter((course) => course.slug !== "complete-bundle");
export const paidProducts = Object.values(courseMap);

export const lessons = [
  {
    slug: "dmat-orientation",
    title: "dMAT Orientation: How to Use This Platform",
    category: "Core Module",
    courseSlug: "core-module",
    minutes: 12,
    difficulty: "Free",
    isFree: true,
	videoProvider: "vdocipher",
	videoId: "24858d49bf794ea9939ef480eac767bb",
	videoUrl: "",
    summary: "Understand the learning path, diagnostic quiz, dashboard, and course unlock system.",
    objectives: ["Know where to start", "Understand free vs paid lessons", "Set a realistic 4-6 week schedule"],
    body: [
      "Start with the free diagnostic and one orientation lesson. Then choose the course matching your target programme.",
      "The platform is built to work in demo mode first. After you add Supabase and Stripe keys, it can become a real login and payment platform.",
      "For videos, replace the placeholder embed URL with your own YouTube, Vimeo, VdoCipher, Bunny Stream, Mux, or Cloudflare Stream embed."
    ],
    drills: ["Open the dashboard", "Complete one practice quiz", "Bookmark your selected course"]
  },
  {
    slug: "no-notes-strategy",
    title: "No-Notes Strategy for the dMAT",
    category: "Core Module",
    courseSlug: "core-module",
    minutes: 16,
    difficulty: "Free",
    isFree: true,
	videoProvider: "vdocipher",
	videoId: "24858d49bf794ea9939ef480eac767bb",
	videoUrl: "",
    summary: "Learn how to practise when rough work is not available during the test.",
    objectives: ["Compress rules into short mental phrases", "Use internal checkpoints", "Avoid memory overload"],
    body: [
      "Practise with your hands away from the keyboard for reasoning tasks. The goal is to train compact mental representation rather than written steps.",
      "Use short labels: shape + position + change. For equations, keep one substitution path in memory and verify using the easiest equation.",
      "When stuck, eliminate impossible answer choices and guess before time pressure becomes too high."
    ],
    drills: ["Solve three tasks without writing", "Say your rule in seven words", "Review only after the timed set"]
  },
  {
    slug: "figure-sequences-rules",
    title: "Figure Sequences: Rule Families",
    category: "Core Module",
    courseSlug: "core-module",
    minutes: 18,
    difficulty: "Paid",
    isFree: false,
	videoProvider: "vdocipher",
	videoId: "33e4d9bdb60941b8bf708d6c49c6614a",
	videoUrl: "",
    summary: "Learn movement, rotation, colour changes, boundary bounces, and x+1 steps.",
    objectives: ["Track one figure at a time", "Identify movement patterns", "Predict two future matrices"],
    body: [
      "Start by ignoring answer options. Track one shape only and ask whether it moves, rotates, changes colour, or combines changes.",
      "Movement usually keeps a consistent logic: straight, diagonal, boundary-following, or bouncing from an edge.",
      "When a rule changes by x+1, compare the step distance between consecutive matrices rather than the absolute position only."
    ],
    drills: ["Track only one object", "Describe the rule compactly", "Predict before checking options"]
  },
  {
    slug: "figure-sequences-speed-drills",
    title: "Figure Sequences: Speed Drills",
    category: "Core Module",
    courseSlug: "core-module",
    minutes: 20,
    difficulty: "Paid",
    isFree: false,
	videoProvider: "vdocipher",
	videoId: "33e4d9bdb60941b8bf708d6c49c6614a",
	videoUrl: "",
    summary: "Turn pattern recognition into timed accuracy.",
    objectives: ["Use a fixed scanning order", "Decide when to guess", "Reduce option-checking time"],
    body: ["Use a scan order: position first, then rotation, then colour. This stops random searching.", "If multiple figures exist, solve the easiest figure first and use it to eliminate answer options.", "Do not over-check a choice after it satisfies all active rules."],
    drills: ["10 one-minute items", "Eliminate options from one rule", "Review mistake categories"]
  },
  {
    slug: "mental-equations",
    title: "Mathematical Equations: Mental Solving",
    category: "Core Module",
    courseSlug: "core-module",
    minutes: 22,
    difficulty: "Paid",
    isFree: false,
	videoProvider: "vdocipher",
	videoId: "c4544f4053f04d83b2e4b20912d27099",
	videoUrl: "",
    summary: "Practise substitution, elimination, and quick checks for small integer systems.",
    objectives: ["Find a direct equation", "Substitute compactly", "Check final values"],
    body: ["The fastest route is usually to find an equation that defines one letter in terms of another.", "Keep values small and reject impossible fractions or negative values in official-style items.", "After solving, plug the values into the easiest equation before submitting."],
    drills: ["Solve aloud", "Use one substitution path", "Time 75 seconds per item"]
  },
  {
    slug: "equation-shortcuts",
    title: "Mathematical Equations: Shortcuts and Checks",
    category: "Core Module",
    courseSlug: "core-module",
    minutes: 24,
    difficulty: "Paid",
    isFree: false,
	videoProvider: "vdocipher",
	videoId: "c4544f4053f04d83b2e4b20912d27099",
	videoUrl: "",
    summary: "Use equation structure to avoid unnecessary algebra.",
    objectives: ["Spot proportional relationships", "Use back-solving", "Reduce mental load"],
    body: ["When equations show multiples, replace the larger variable with the smaller one first.", "For answer options, test the most constrained variable first.", "If all variables must be integers, divisibility can eliminate many paths."],
    drills: ["Find the anchor equation", "Back-solve from an option", "Check divisibility first"]
  },
  {
    slug: "latin-squares-elimination",
    title: "Latin Squares: Elimination Strategy",
    category: "Core Module",
    courseSlug: "core-module",
    minutes: 20,
    difficulty: "Paid",
    isFree: false,
	videoProvider: "vdocipher",
	videoId: "f4840d5fa0104ca6b86c78bfe4a0450a",
	videoUrl: "",
    summary: "Use row and column exclusions to identify the missing letter in a 5x5 grid.",
    objectives: ["Use row-column restrictions", "Find forced cells", "Avoid over-solving"],
    body: ["Every row and column can contain each allowed letter only once.", "When the target cell is not directly solvable, find a nearby forced cell that unlocks it.", "Do not complete the whole grid unless necessary."],
    drills: ["List candidates", "Find one forced cell", "Stop when the target is certain"]
  },
  {
    slug: "latin-squares-hard-cases",
    title: "Latin Squares: Hard Cases",
    category: "Core Module",
    courseSlug: "core-module",
    minutes: 24,
    difficulty: "Paid",
    isFree: false,
	videoProvider: "vdocipher",
	videoId: "f4840d5fa0104ca6b86c78bfe4a0450a",
	videoUrl: "",
    summary: "Handle puzzles where the question mark needs one or two indirect deductions.",
    objectives: ["Use candidate pairs", "Avoid false certainty", "Choose efficient search paths"],
    body: ["Harder Latin Squares often require solving one indirect cell in the same row or column.", "If two letters are candidates, look for which one is blocked elsewhere.", "Use rows or columns with four filled symbols first."],
    drills: ["Mark two candidates mentally", "Find the most filled line", "Solve with one indirect step"]
  },
  {
    slug: "programming-data-types",
    title: "Programming: Data Types and Conversion",
    category: "Data Science",
    courseSlug: "data-science",
    minutes: 25,
    difficulty: "Free",
    isFree: true,
    videoUrl: "https://www.youtube.com/embed/dQw4w9WgXcQ",
    summary: "Review variable types, memory size, integer division, and implicit conversion.",
    objectives: ["Choose suitable types", "Predict mixed-operation result types", "Avoid integer division mistakes"],
    body: ["Subject questions often provide a mini textbook in the prompt. Answer from the passage rather than memory alone.", "Integer division is a common trap because the fractional part can disappear before assignment.", "Memory questions are usually bits-to-bytes conversions."],
    drills: ["Predict variable types", "Evaluate integer expressions", "Convert bits to bytes"]
  },
  {
    slug: "integer-division-traps",
    title: "Programming: Integer Division Traps",
    category: "Data Science",
    courseSlug: "data-science",
    minutes: 18,
    difficulty: "Free",
    isFree: true,
    videoUrl: "https://www.youtube.com/embed/dQw4w9WgXcQ",
    summary: "Understand why assigning to float/double does not always preserve a fraction.",
    objectives: ["Read expression order", "Identify operand types", "Predict final values"],
    body: ["The calculation type can be decided before assignment. If division happens as integer division first, the fraction is already gone.", "Look for decimal literals or casts that force floating calculation.", "Evaluate parentheses first and keep only the resulting value."],
    drills: ["Evaluate 1/2 + 1.0", "Evaluate 3 + s/3", "Spot where conversion occurs"]
  },
  {
    slug: "boolean-logic-truth-tables",
    title: "Boolean Logic and Truth Tables",
    category: "Data Science",
    courseSlug: "data-science",
    minutes: 28,
    difficulty: "Paid",
    isFree: false,
    videoUrl: "https://www.youtube.com/embed/dQw4w9WgXcQ",
    summary: "Understand AND, OR, NOT, minterms, and circuit-to-table reasoning.",
    objectives: ["Translate gates into expressions", "Build truth tables", "Recognize CDNF"],
    body: ["Read circuits from left to right. Each gate output becomes a mini-expression.", "For CDNF, use rows where output is 1. Each row becomes an AND minterm.", "A 0 input becomes negated; a 1 input stays unnegated."],
    drills: ["Build table for A AND NOT B", "Find minterms", "Simplify a two-input expression"]
  },
  {
    slug: "logic-circuit-reading",
    title: "Logic Circuit Reading",
    category: "Data Science",
    courseSlug: "data-science",
    minutes: 26,
    difficulty: "Paid",
    isFree: false,
    videoUrl: "https://www.youtube.com/embed/dQw4w9WgXcQ",
    summary: "Translate visual gates into formulas and answer table questions.",
    objectives: ["Label intermediate wires", "Handle negation carefully", "Check options efficiently"],
    body: ["Name intermediate outputs mentally: X1, X2, then final output.", "Negation at the end changes the whole expression, not just the last input.", "Use one row from the truth table to eliminate wrong formulas quickly."],
    drills: ["Trace one circuit", "Create two rows only", "Eliminate two wrong options"]
  },
  {
    slug: "linear-algebra-pca",
    title: "Linear Algebra: PCA Reasoning",
    category: "Data Science",
    courseSlug: "data-science",
    minutes: 30,
    difficulty: "Paid",
    isFree: false,
    videoUrl: "https://www.youtube.com/embed/dQw4w9WgXcQ",
    summary: "Understand dimensionality reduction and variance retention at a reasoning level.",
    objectives: ["Explain principal components", "Connect eigenvectors to directions", "Understand reconstruction error"],
    body: ["PCA searches for directions that keep as much variation as possible in fewer dimensions.", "Questions may ask which transformation preserves information or why error increases after reduction.", "Focus on definitions in the prompt and compare them to options."],
    drills: ["Define rank", "Explain variance retention", "Compare PCA vs LDA"]
  },
  {
    slug: "matrix-rank-eigenvalues",
    title: "Matrix Rank and Eigenvalues",
    category: "Data Science",
    courseSlug: "data-science",
    minutes: 32,
    difficulty: "Paid",
    isFree: false,
    videoUrl: "https://www.youtube.com/embed/dQw4w9WgXcQ",
    summary: "Review rank, determinants, eigenvalues, and common 2x2 calculations.",
    objectives: ["Use determinant formula", "Understand rank", "Interpret eigenvalues"],
    body: ["For a 2x2 matrix, determinant questions are often direct substitution.", "Rank counts independent rows or columns, not just non-zero entries.", "Eigenvalues describe scaling along special directions."],
    drills: ["Compute a 2x2 determinant", "Identify dependent rows", "Interpret a zero determinant"]
  },
  {
    slug: "data-passage-strategy",
    title: "Data Passage Strategy",
    category: "Data Science",
    courseSlug: "data-science",
    minutes: 21,
    difficulty: "Paid",
    isFree: false,
    videoUrl: "https://www.youtube.com/embed/dQw4w9WgXcQ",
    summary: "Read dense data science prompts and avoid being distracted by extra information.",
    objectives: ["Find definitions", "Map variables", "Answer from the passage"],
    body: ["Underline mentally: definition, formula, condition, exception. These are usually enough.", "Do not try to prove everything from memory; the test checks applied understanding.", "Before reading options, predict the type of answer: numerical, conceptual, or comparison."],
    drills: ["Summarize a prompt in one line", "List variables", "Classify option types"]
  },
  {
    slug: "classification-metrics",
    title: "Classification Metrics",
    category: "Data Science",
    courseSlug: "data-science",
    minutes: 27,
    difficulty: "Paid",
    isFree: false,
    videoUrl: "https://www.youtube.com/embed/dQw4w9WgXcQ",
    summary: "Review accuracy, precision, recall, and confusion-matrix reasoning.",
    objectives: ["Read a confusion matrix", "Select the correct metric", "Avoid denominator mistakes"],
    body: ["Precision asks: among predicted positives, how many were correct? Recall asks: among actual positives, how many were found?", "Use the denominator to identify the metric.", "For imbalanced data, accuracy can look high while recall is poor."],
    drills: ["Compute precision", "Compute recall", "Choose a metric for a medical-style example"]
  },
  {
    slug: "redox-reading-strategy",
    title: "Chemistry: Redox Reading Strategy",
    category: "Battery Engineering",
    courseSlug: "battery-engineering",
    minutes: 26,
    difficulty: "Free",
    isFree: true,
    videoUrl: "https://www.youtube.com/embed/dQw4w9WgXcQ",
    summary: "Use oxidation numbers and electron-transfer language to answer redox questions.",
    objectives: ["Track oxidation-number changes", "Identify oxidation/reduction", "Use prompt definitions"],
    body: ["Oxidation is electron loss or increase in oxidation number. Reduction is electron gain or decrease in oxidation number.", "For molecules, compare oxidation numbers before and after the reaction.", "A redox reaction requires a change in oxidation state."],
    drills: ["Mark the changing element", "Classify half-reactions", "Explain in one sentence"]
  },
  {
    slug: "acid-base-buffers",
    title: "Chemistry: Acid-Base Buffers",
    category: "Battery Engineering",
    courseSlug: "battery-engineering",
    minutes: 28,
    difficulty: "Free",
    isFree: true,
    videoUrl: "https://www.youtube.com/embed/dQw4w9WgXcQ",
    summary: "Read Henderson-Hasselbalch style prompts and calculate simple ratios.",
    objectives: ["Recognize acid/conjugate-base pairs", "Use pH/pKa relationship", "Handle titration equivalence"],
    body: ["When acid and conjugate base concentrations are equal, the log term is zero and pH equals pKa.", "For strong acid/base titrations, equivalence often means moles acid equal moles base.", "Always convert millilitres to litres before concentration calculations."],
    drills: ["Calculate moles from M and L", "Identify buffer pair", "Explain pH = pKa condition"]
  },
  {
    slug: "physics-formula-prompts",
    title: "Physics: Reading Formula Prompts",
    category: "Battery Engineering",
    courseSlug: "battery-engineering",
    minutes: 24,
    difficulty: "Paid",
    isFree: false,
    videoUrl: "https://www.youtube.com/embed/dQw4w9WgXcQ",
    summary: "Extract variables, assumptions, and relationships from physics-style passages.",
    objectives: ["Identify variables", "Spot assumptions", "Choose the correct relationship"],
    body: ["Many advanced tasks provide formulas inside the question. Your job is to understand what changes and what remains constant.", "Assumption questions often ask what is not required by a model.", "Look for proportional relationships before substituting numbers."],
    drills: ["List formula variables", "Identify one assumption", "Predict direction of change"]
  },
  {
    slug: "oscillation-corrections",
    title: "Physics: Oscillation Corrections",
    category: "Battery Engineering",
    courseSlug: "battery-engineering",
    minutes: 30,
    difficulty: "Paid",
    isFree: false,
    videoUrl: "https://www.youtube.com/embed/dQw4w9WgXcQ",
    summary: "Understand pendulum corrections, damping, and frequency changes at a reasoning level.",
    objectives: ["Interpret correction factors", "Recognize weak damping", "Compare ideal vs corrected models"],
    body: ["Start from the ideal model, then ask how each correction changes frequency or energy.", "Weak damping creates a slightly lower effective angular frequency.", "When options contain factors, match each factor to a physical correction."],
    drills: ["Explain damping", "Identify correction factor", "Compare two options"]
  },
  {
    slug: "fourier-series-basics",
    title: "Electrical Engineering: Fourier Series Basics",
    category: "Battery Engineering",
    courseSlug: "battery-engineering",
    minutes: 28,
    difficulty: "Paid",
    isFree: false,
    videoUrl: "https://www.youtube.com/embed/dQw4w9WgXcQ",
    summary: "Understand periodic signals, sine/cosine terms, even/odd functions, and mean value.",
    objectives: ["Identify period", "Use symmetry", "Recognize sine-only or cosine-only series"],
    body: ["Even functions are symmetric about the y-axis and often remove sine terms. Odd functions are symmetric about the origin and often remove cosine terms.", "The period is the smallest interval after which the signal repeats.", "Mean value questions are often solved visually from the graph."],
    drills: ["Identify even/odd", "Find a period", "Choose sine-only series"]
  },
  {
    slug: "electric-circuit-reasoning",
    title: "Electrical Engineering: Circuit Reasoning",
    category: "Battery Engineering",
    courseSlug: "battery-engineering",
    minutes: 26,
    difficulty: "Paid",
    isFree: false,
    videoUrl: "https://www.youtube.com/embed/dQw4w9WgXcQ",
    summary: "Use Ohm's law and parallel-resistance relationships quickly.",
    objectives: ["Use U = IR", "Calculate parallel resistance", "Reason about current and resistance"],
    body: ["For constant voltage, increasing resistance decreases current.", "For parallel resistors, total resistance is less than each individual resistor.", "Check units: volts, amperes, ohms."],
    drills: ["Compute R = U/I", "Parallel two resistors", "Predict current change"]
  },
  {
    slug: "materials-reading",
    title: "Mechanical Engineering: Materials Reading",
    category: "Battery Engineering",
    courseSlug: "battery-engineering",
    minutes: 22,
    difficulty: "Paid",
    isFree: false,
    videoUrl: "https://www.youtube.com/embed/dQw4w9WgXcQ",
    summary: "Read material-property passages and classify thermoplastics, thermosets, and elastomers.",
    objectives: ["Compare heat response", "Classify objects", "Use definitions exactly"],
    body: ["Thermoplastics soften with heat; thermosets stay hard and decompose above a range; elastomers return to shape after force.", "Everyday-object questions are solved by matching properties to use cases.", "Do not overgeneralize from one plastic type to all plastics."],
    drills: ["Classify three objects", "Find the heat response", "Explain one property"]
  },
  {
    slug: "mechanical-passage-questions",
    title: "Mechanical Engineering: Passage Questions",
    category: "Battery Engineering",
    courseSlug: "battery-engineering",
    minutes: 25,
    difficulty: "Paid",
    isFree: false,
    videoUrl: "https://www.youtube.com/embed/dQw4w9WgXcQ",
    summary: "Use definitions and process descriptions to answer mechanical-engineering style questions.",
    objectives: ["Separate definitions", "Match processes", "Eliminate unsupported options"],
    body: ["Mechanical prompts often include classification rules. Convert each rule into a quick checklist.", "Process names are often distinguished by whether molecules split off or add directly.", "Reject answers that add information not stated or implied by the passage."],
    drills: ["Build a process checklist", "Identify an unsupported answer", "Summarize a passage"]
  }
];

export const lessonMap = Object.fromEntries(lessons.map((lesson) => [lesson.slug, lesson]));

export const roadmap = [
  { week: "Week 1", title: "Orientation + Diagnostic", focus: "Understand the platform, choose a track, and take the starter diagnostic.", tasks: ["Create account", "Watch orientation", "Complete free diagnostic"] },
  { week: "Week 2", title: "Core Module Basics", focus: "Learn the three Core task formats and no-notes strategies.", tasks: ["Figure rules", "Equation drills", "Latin Square basics"] },
  { week: "Week 3", title: "Core Speed Training", focus: "Build timed accuracy and efficient guessing decisions.", tasks: ["Timed sets", "Mistake review", "Weak-area drills"] },
  { week: "Week 4", title: "Subject Track Foundation", focus: "Start Data Science or Battery Engineering subject lessons.", tasks: ["Free subject lessons", "Concept quizzes", "Passage-reading drills"] },
  { week: "Week 5", title: "Paid Track Depth", focus: "Work through paid modules after enrollment.", tasks: ["Unlock course", "Complete lesson videos", "Practise topic sets"] },
  { week: "Week 6", title: "Mock and Final Review", focus: "Simulate pressure and finalize your personal exam routine.", tasks: ["Full mock", "Score review", "Final no-notes rehearsal"] }
];

export const practiceSets = [
  {
    slug: "core-starter",
    title: "Core Starter Diagnostic",
    category: "Core Module",
    isFree: true,
    questions: [
      { prompt: "A symbol moves one square to the right each step and bounces at the edge. What should you track first?", choices: ["Colour only", "Position and boundary behaviour", "Answer option length", "Font size"], answer: 1, explanation: "Movement and boundary behaviour identify the rule family quickly." },
      { prompt: "If B = 2A and B + A = 12, what is A?", choices: ["2", "3", "4", "6"], answer: 2, explanation: "2A + A = 12, so 3A = 12 and A = 4." },
      { prompt: "In a Latin Square, a letter cannot appear twice in the same...", choices: ["row or column", "diagonal only", "corner only", "answer option"], answer: 0, explanation: "Latin Square rules restrict rows and columns." }
    ]
  },
  {
    slug: "data-science-starter",
    title: "Data Science Starter Quiz",
    category: "Data Science",
    isFree: true,
    questions: [
      { prompt: "Which operation returns true only when both inputs are true?", choices: ["OR", "AND", "NOT", "XOR always"], answer: 1, explanation: "AND requires both inputs to be true." },
      { prompt: "1000 float variables of 32 bits each require how many bits?", choices: ["1000", "16000", "32000", "64000"], answer: 2, explanation: "1000 × 32 = 32000 bits." },
      { prompt: "PCA mainly reduces dimensions while trying to retain...", choices: ["random noise", "as much variation as possible", "class labels only", "no information"], answer: 1, explanation: "PCA finds directions that preserve variation." }
    ]
  },
  {
    slug: "battery-starter",
    title: "Battery Engineering Starter Quiz",
    category: "Battery Engineering",
    isFree: true,
    questions: [
      { prompt: "Oxidation is usually associated with...", choices: ["electron gain", "electron loss", "no change", "cooling only"], answer: 1, explanation: "Oxidation means electron loss or increasing oxidation number." },
      { prompt: "For constant voltage, if resistance doubles, current...", choices: ["doubles", "halves", "becomes zero always", "is unchanged always"], answer: 1, explanation: "I = U/R, so doubling R halves I." },
      { prompt: "Thermoplastics generally...", choices: ["soften when heated", "never change", "are always magnetic", "are all metals"], answer: 0, explanation: "A key thermoplastic property is softening under heat." }
    ]
  }
];

export const officialResources = [
  { title: "Official general introduction video", url: "https://www.d-mat.de/wp-content/uploads/2021/06/Allgemeines-Einf%C3%BChrungsvideo-ENG-1806-1.mp4" },
  { title: "Official Figure Sequences introduction", url: "https://www.d-mat.de/wp-content/uploads/2021/06/Einf%C3%BChrung-Figurale-Sequenzen_18_06_eng.mp4" },
  { title: "Official Mathematical Equations introduction", url: "https://www.d-mat.de/wp-content/uploads/2021/06/Einf%C3%BChrung-Mathematische-Gleichungen-1806-ENG.mp4" },
  { title: "Official Latin Squares introduction", url: "https://www.d-mat.de/wp-content/uploads/2021/06/Latin-Squares-Einf%C3%BChrungsvideo-1806-ENG.mp4" },
  { title: "Official Subject Module introduction", url: "https://www.d-mat.de/wp-content/uploads/2021/06/Fachmodul-ENG-2106.mp4" }
];
