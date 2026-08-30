/**
 * Harsh Pandey Portfolio — Projects Configuration Data Store
 * ====================================================================
 * HOW TO ADD A NEW PROJECT:
 * 1. Duplicate one of the objects below inside the PROJECTS_DATA array.
 * 2. Update `id`, `title`, `description`, `techStack`, `githubUrl`, `demoUrl`, etc.
 * 3. Set `statusType` to "completed", "rd", or "conception".
 * 4. Refresh your browser — the projects dock updates automatically!
 * ====================================================================
 */

window.PROJECTS_DATA = [
  {
    id: "01",
    title: "C++ High-Performance Algorithm Engine",
    status: "IN ACTIVE R&D",
    statusType: "rd", // Options: "completed" | "rd" | "conception"
    description: "Custom memory-efficient data structures, graph traversals, and algorithmic benchmarking suites for low-level performance evaluation.",
    focus: "Time/Space Complexity & Memory Bounds",
    techStack: ["C++", "DSA", "CMake", "Algorithms"],
    githubUrl: "https://github.com/Harsh-Pandey-2007",
    demoUrl: null, // Add live demo URL when ready (e.g., "https://demo.example.com")
    featured: true
  },
  {
    id: "02",
    title: "Network Packet Inspector & Protocol Analyzer",
    status: "IN ACTIVE R&D",
    statusType: "rd",
    description: "Lightweight network telemetry tool for capturing raw packets, parsing protocol headers, and evaluating boundary compliance.",
    focus: "Packet Deserialization & Header Validation",
    techStack: ["Python", "Sockets", "Telemetry", "Security"],
    githubUrl: "https://github.com/Harsh-Pandey-2007",
    demoUrl: null,
    featured: true
  },
  {
    id: "03",
    title: "Relational Query Benchmarking Tool",
    status: "IN CONCEPTION",
    statusType: "conception",
    description: "Analytical utility exploring PostgreSQL indexing strategies, execution query costs, and transaction isolation levels.",
    focus: "Query Cost Optimization & ACID Guarantees",
    techStack: ["PostgreSQL", "RDBMS", "SQL", "Python"],
    githubUrl: "https://github.com/Harsh-Pandey-2007",
    demoUrl: null,
    featured: true
  }
];
