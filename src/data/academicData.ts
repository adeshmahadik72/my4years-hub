export interface Resource {
  title: string;
  url: string;
  type: "pdf" | "link" | "github" | "video" | "practice";
}

export interface Subject {
  id: string;
  name: string;
  icon: string;
  notes: Resource[];
  watchlist: Resource[];
  practice: Resource[];
  code: Resource[];
}

export interface YearData {
  id: string;
  year: number;
  label: string;
  description: string;
  subjects: Subject[];
}

export interface PrepSubject {
  id: string;
  name: string;
  icon: string;
  syllabus: string[];
  videos: Resource[];
  notes: Resource[];
  practice: Resource[];
}

export const yearData: YearData[] = [
  {
    id: "first-year",
    year: 1,
    label: "First Year",
    description: "Foundations of engineering and programming basics",
    subjects: [
      {
        id: "math-1",
        name: "Mathematics-1",
        icon: "∑",
        notes: [
          { title: "Engineering Mathematics Notes", url: "https://www.geeksforgeeks.org/engineering-mathematics-tutorials/", type: "link" },
          { title: "MIT OCW Linear Algebra", url: "https://ocw.mit.edu/courses/18-06-linear-algebra-spring-2010/", type: "link" },
        ],
        watchlist: [
          { title: "3Blue1Brown - Essence of Linear Algebra", url: "https://www.youtube.com/playlist?list=PLZHQObOWTQDPD3MizzM2xVFitgF8hE_ab", type: "video" },
          { title: "Dr. Gajendra Purohit - Engineering Maths", url: "https://www.youtube.com/results?search_query=gajendra+purohit+engineering+mathematics", type: "video" },
        ],
        practice: [
          { title: "GFG Engineering Maths Practice", url: "https://www.geeksforgeeks.org/quiz-corner-gq/#Engineering%20Mathematics", type: "practice" },
        ],
        code: [
          { title: "NumPy Linear Algebra Implementations", url: "https://github.com/numpy/numpy", type: "github" },
        ],
      },
      {
        id: "physics",
        name: "Physics",
        icon: "⚛",
        notes: [
          { title: "Engineering Physics Notes", url: "https://www.geeksforgeeks.org/engineering-physics/", type: "link" },
        ],
        watchlist: [
          { title: "Physics Galaxy", url: "https://www.youtube.com/results?search_query=engineering+physics+lectures", type: "video" },
        ],
        practice: [
          { title: "Physics Problems", url: "https://www.geeksforgeeks.org/engineering-physics/", type: "practice" },
        ],
        code: [],
      },
      {
        id: "c-programming",
        name: "Programming in C",
        icon: "C",
        notes: [
          { title: "GFG C Programming Language", url: "https://www.geeksforgeeks.org/c-programming-language/", type: "link" },
          { title: "Learn-C Interactive Tutorial", url: "https://www.learn-c.org/", type: "link" },
        ],
        watchlist: [
          { title: "C Programming Full Course", url: "https://www.youtube.com/results?search_query=c+programming+full+course", type: "video" },
          { title: "Jenny's C Lectures", url: "https://www.youtube.com/results?search_query=jenny+c+programming", type: "video" },
        ],
        practice: [
          { title: "GFG C Practice", url: "https://practice.geeksforgeeks.org/topics/C", type: "practice" },
          { title: "HackerRank C", url: "https://www.hackerrank.com/domains/c", type: "practice" },
        ],
        code: [
          { title: "C Programs Collection", url: "https://github.com/TheAlgorithms/C", type: "github" },
        ],
      },
      {
        id: "eng-drawing",
        name: "Engineering Drawing",
        icon: "📐",
        notes: [
          { title: "Engineering Drawing Basics", url: "https://www.geeksforgeeks.org/engineering-drawing/", type: "link" },
        ],
        watchlist: [
          { title: "Engineering Drawing Lectures", url: "https://www.youtube.com/results?search_query=engineering+drawing+btech", type: "video" },
        ],
        practice: [],
        code: [],
      },
    ],
  },
  {
    id: "second-year",
    year: 2,
    label: "Second Year",
    description: "Data structures, algorithms, and core CS concepts",
    subjects: [
      {
        id: "dsa",
        name: "Data Structures & Algorithms",
        icon: "🌳",
        notes: [
          { title: "GFG DSA Tutorial", url: "https://www.geeksforgeeks.org/data-structures/", type: "link" },
          { title: "Programiz DSA", url: "https://www.programiz.com/dsa", type: "link" },
        ],
        watchlist: [
          { title: "Abdul Bari DSA", url: "https://www.youtube.com/results?search_query=abdul+bari+data+structures", type: "video" },
          { title: "Striver's DSA Playlist", url: "https://www.youtube.com/results?search_query=striver+dsa+playlist", type: "video" },
        ],
        practice: [
          { title: "LeetCode Problems", url: "https://leetcode.com/problemset/", type: "practice" },
          { title: "GFG DSA Practice", url: "https://practice.geeksforgeeks.org/", type: "practice" },
          { title: "HackerRank DSA", url: "https://www.hackerrank.com/domains/data-structures", type: "practice" },
        ],
        code: [
          { title: "The Algorithms - Python", url: "https://github.com/TheAlgorithms/Python", type: "github" },
          { title: "The Algorithms - Java", url: "https://github.com/TheAlgorithms/Java", type: "github" },
        ],
      },
      {
        id: "oop",
        name: "Object-Oriented Programming",
        icon: "🧩",
        notes: [
          { title: "GFG OOP Concepts", url: "https://www.geeksforgeeks.org/object-oriented-programming-oops-concept-in-java/", type: "link" },
        ],
        watchlist: [
          { title: "OOP in Java", url: "https://www.youtube.com/results?search_query=oop+java+full+course", type: "video" },
        ],
        practice: [
          { title: "HackerRank Java", url: "https://www.hackerrank.com/domains/java", type: "practice" },
        ],
        code: [
          { title: "Java Design Patterns", url: "https://github.com/iluwatar/java-design-patterns", type: "github" },
        ],
      },
      {
        id: "dbms",
        name: "Database Management Systems",
        icon: "🗄",
        notes: [
          { title: "GFG DBMS Tutorial", url: "https://www.geeksforgeeks.org/dbms/", type: "link" },
        ],
        watchlist: [
          { title: "DBMS Gate Smashers", url: "https://www.youtube.com/results?search_query=gate+smashers+dbms", type: "video" },
        ],
        practice: [
          { title: "SQL Practice - HackerRank", url: "https://www.hackerrank.com/domains/sql", type: "practice" },
          { title: "LeetCode SQL", url: "https://leetcode.com/problemset/database/", type: "practice" },
        ],
        code: [
          { title: "SQL Examples", url: "https://github.com/topics/sql-examples", type: "github" },
        ],
      },
      {
        id: "discrete-math",
        name: "Discrete Mathematics",
        icon: "🔢",
        notes: [
          { title: "GFG Discrete Mathematics", url: "https://www.geeksforgeeks.org/discrete-mathematics-tutorial/", type: "link" },
        ],
        watchlist: [
          { title: "Discrete Math - TrevTutor", url: "https://www.youtube.com/results?search_query=trevtutor+discrete+mathematics", type: "video" },
        ],
        practice: [
          { title: "Discrete Math Quiz", url: "https://www.geeksforgeeks.org/quiz-corner-gq/#Discrete%20Mathematics", type: "practice" },
        ],
        code: [],
      },
    ],
  },
  {
    id: "third-year",
    year: 3,
    label: "Third Year",
    description: "Operating systems, networks, and software engineering",
    subjects: [
      {
        id: "os",
        name: "Operating Systems",
        icon: "💻",
        notes: [
          { title: "GFG OS Tutorial", url: "https://www.geeksforgeeks.org/operating-systems/", type: "link" },
        ],
        watchlist: [
          { title: "Gate Smashers OS", url: "https://www.youtube.com/results?search_query=gate+smashers+operating+system", type: "video" },
        ],
        practice: [
          { title: "OS Quiz GFG", url: "https://www.geeksforgeeks.org/quiz-corner-gq/#Operating%20Systems", type: "practice" },
        ],
        code: [
          { title: "OS Algorithms in C", url: "https://github.com/topics/operating-system-algorithms", type: "github" },
        ],
      },
      {
        id: "cn",
        name: "Computer Networks",
        icon: "🌐",
        notes: [
          { title: "GFG CN Tutorial", url: "https://www.geeksforgeeks.org/computer-network-tutorials/", type: "link" },
        ],
        watchlist: [
          { title: "Computer Networks - Gate Smashers", url: "https://www.youtube.com/results?search_query=gate+smashers+computer+networks", type: "video" },
        ],
        practice: [
          { title: "CN Quiz GFG", url: "https://www.geeksforgeeks.org/quiz-corner-gq/#Computer%20Networks", type: "practice" },
        ],
        code: [],
      },
      {
        id: "se",
        name: "Software Engineering",
        icon: "⚙",
        notes: [
          { title: "GFG Software Engineering", url: "https://www.geeksforgeeks.org/software-engineering/", type: "link" },
        ],
        watchlist: [
          { title: "SE Lectures", url: "https://www.youtube.com/results?search_query=software+engineering+lectures", type: "video" },
        ],
        practice: [],
        code: [],
      },
      {
        id: "compiler",
        name: "Compiler Design",
        icon: "🔧",
        notes: [
          { title: "GFG Compiler Design", url: "https://www.geeksforgeeks.org/compiler-design-tutorials/", type: "link" },
        ],
        watchlist: [
          { title: "Compiler Design Lectures", url: "https://www.youtube.com/results?search_query=compiler+design+gate+smashers", type: "video" },
        ],
        practice: [
          { title: "Compiler Design Quiz", url: "https://www.geeksforgeeks.org/quiz-corner-gq/#Compiler%20Design", type: "practice" },
        ],
        code: [],
      },
    ],
  },
  {
    id: "fourth-year",
    year: 4,
    label: "Fourth Year",
    description: "Advanced topics, electives, and project work",
    subjects: [
      {
        id: "ml",
        name: "Machine Learning",
        icon: "🤖",
        notes: [
          { title: "GFG ML Tutorial", url: "https://www.geeksforgeeks.org/machine-learning/", type: "link" },
          { title: "Stanford CS229 Notes", url: "https://cs229.stanford.edu/", type: "link" },
        ],
        watchlist: [
          { title: "Andrew Ng ML Course", url: "https://www.youtube.com/results?search_query=andrew+ng+machine+learning", type: "video" },
        ],
        practice: [
          { title: "Kaggle Competitions", url: "https://www.kaggle.com/competitions", type: "practice" },
        ],
        code: [
          { title: "ML from Scratch", url: "https://github.com/eriklindernoren/ML-From-Scratch", type: "github" },
        ],
      },
      {
        id: "cloud",
        name: "Cloud Computing",
        icon: "☁",
        notes: [
          { title: "GFG Cloud Computing", url: "https://www.geeksforgeeks.org/cloud-computing/", type: "link" },
        ],
        watchlist: [
          { title: "Cloud Computing Lectures", url: "https://www.youtube.com/results?search_query=cloud+computing+tutorials", type: "video" },
        ],
        practice: [],
        code: [],
      },
      {
        id: "cybersecurity",
        name: "Cybersecurity",
        icon: "🛡",
        notes: [
          { title: "GFG Cybersecurity", url: "https://www.geeksforgeeks.org/cyber-security-tutorial/", type: "link" },
        ],
        watchlist: [
          { title: "Cybersecurity Course", url: "https://www.youtube.com/results?search_query=cybersecurity+full+course", type: "video" },
        ],
        practice: [
          { title: "TryHackMe", url: "https://tryhackme.com/", type: "practice" },
        ],
        code: [],
      },
    ],
  },
];

export const gateSubjects: PrepSubject[] = [
  {
    id: "gate-dsa",
    name: "Data Structures & Algorithms",
    icon: "🌳",
    syllabus: [
      "Arrays, Linked Lists, Stacks, Queues",
      "Trees, Binary Trees, BST, AVL Trees",
      "Graphs - BFS, DFS, Shortest Paths",
      "Sorting & Searching Algorithms",
      "Dynamic Programming",
      "Greedy Algorithms",
      "Hashing",
    ],
    videos: [
      { title: "Striver's DSA for GATE", url: "https://www.youtube.com/results?search_query=striver+dsa+gate", type: "video" },
      { title: "Abdul Bari Algorithms", url: "https://www.youtube.com/results?search_query=abdul+bari+algorithms", type: "video" },
    ],
    notes: [
      { title: "GFG DSA for GATE", url: "https://www.geeksforgeeks.org/data-structures/", type: "link" },
    ],
    practice: [
      { title: "GATE PYQs - GFG", url: "https://www.geeksforgeeks.org/gate-cs-notes-gq/", type: "practice" },
      { title: "LeetCode", url: "https://leetcode.com/problemset/", type: "practice" },
    ],
  },
  {
    id: "gate-os",
    name: "Operating Systems",
    icon: "💻",
    syllabus: [
      "Process Management",
      "CPU Scheduling",
      "Deadlocks",
      "Memory Management",
      "Virtual Memory",
      "File Systems",
      "Disk Scheduling",
    ],
    videos: [
      { title: "Gate Smashers OS", url: "https://www.youtube.com/results?search_query=gate+smashers+os+playlist", type: "video" },
    ],
    notes: [
      { title: "GFG OS GATE Notes", url: "https://www.geeksforgeeks.org/operating-systems/", type: "link" },
    ],
    practice: [
      { title: "OS GATE PYQs", url: "https://www.geeksforgeeks.org/quiz-corner-gq/#Operating%20Systems", type: "practice" },
    ],
  },
  {
    id: "gate-dbms",
    name: "DBMS",
    icon: "🗄",
    syllabus: [
      "ER Model & Relational Model",
      "SQL Queries",
      "Normalization",
      "Transactions & Concurrency",
      "Indexing & File Organization",
    ],
    videos: [
      { title: "Gate Smashers DBMS", url: "https://www.youtube.com/results?search_query=gate+smashers+dbms+playlist", type: "video" },
    ],
    notes: [
      { title: "GFG DBMS Notes", url: "https://www.geeksforgeeks.org/dbms/", type: "link" },
    ],
    practice: [
      { title: "DBMS GATE PYQs", url: "https://www.geeksforgeeks.org/quiz-corner-gq/#DBMS", type: "practice" },
    ],
  },
  {
    id: "gate-cn",
    name: "Computer Networks",
    icon: "🌐",
    syllabus: [
      "OSI & TCP/IP Models",
      "Data Link Layer Protocols",
      "Network Layer - IP, Routing",
      "Transport Layer - TCP, UDP",
      "Application Layer Protocols",
      "Network Security Basics",
    ],
    videos: [
      { title: "Gate Smashers CN", url: "https://www.youtube.com/results?search_query=gate+smashers+computer+networks", type: "video" },
    ],
    notes: [
      { title: "GFG CN Notes", url: "https://www.geeksforgeeks.org/computer-network-tutorials/", type: "link" },
    ],
    practice: [
      { title: "CN GATE PYQs", url: "https://www.geeksforgeeks.org/quiz-corner-gq/#Computer%20Networks", type: "practice" },
    ],
  },
];

export const upscSubjects: PrepSubject[] = [
  {
    id: "upsc-history",
    name: "History",
    icon: "📜",
    syllabus: [
      "Ancient India",
      "Medieval India",
      "Modern India & Freedom Struggle",
      "World History",
      "Art & Culture",
    ],
    videos: [
      { title: "History by Rajiv Ahir", url: "https://www.youtube.com/results?search_query=upsc+history+lectures", type: "video" },
    ],
    notes: [
      { title: "NCERT History Notes", url: "https://ncert.nic.in/textbook.php", type: "link" },
    ],
    practice: [
      { title: "History PYQs", url: "https://www.geeksforgeeks.org/upsc-previous-year-papers/", type: "practice" },
    ],
  },
  {
    id: "upsc-polity",
    name: "Polity",
    icon: "⚖",
    syllabus: [
      "Indian Constitution",
      "Fundamental Rights & Duties",
      "Parliament & State Legislatures",
      "Judiciary",
      "Local Governance",
    ],
    videos: [
      { title: "Indian Polity Lectures", url: "https://www.youtube.com/results?search_query=upsc+polity+laxmikanth", type: "video" },
    ],
    notes: [
      { title: "Laxmikanth Polity Notes", url: "https://www.geeksforgeeks.org/indian-polity-notes-for-upsc/", type: "link" },
    ],
    practice: [
      { title: "Polity PYQs", url: "https://www.geeksforgeeks.org/upsc-previous-year-papers/", type: "practice" },
    ],
  },
  {
    id: "upsc-geography",
    name: "Geography",
    icon: "🌍",
    syllabus: [
      "Physical Geography",
      "Indian Geography",
      "World Geography",
      "Climatology",
      "Oceanography",
    ],
    videos: [
      { title: "Geography Lectures", url: "https://www.youtube.com/results?search_query=upsc+geography+lectures", type: "video" },
    ],
    notes: [
      { title: "NCERT Geography", url: "https://ncert.nic.in/textbook.php", type: "link" },
    ],
    practice: [
      { title: "Geography PYQs", url: "https://www.geeksforgeeks.org/upsc-previous-year-papers/", type: "practice" },
    ],
  },
  {
    id: "upsc-current-affairs",
    name: "Current Affairs",
    icon: "📰",
    syllabus: [
      "National Affairs",
      "International Affairs",
      "Economy Updates",
      "Science & Technology",
      "Environment & Ecology",
    ],
    videos: [
      { title: "Daily Current Affairs", url: "https://www.youtube.com/results?search_query=upsc+daily+current+affairs", type: "video" },
    ],
    notes: [
      { title: "The Hindu Daily", url: "https://www.thehindu.com/", type: "link" },
      { title: "PIB India", url: "https://pib.gov.in/", type: "link" },
    ],
    practice: [
      { title: "Current Affairs Quiz", url: "https://www.geeksforgeeks.org/upsc-previous-year-papers/", type: "practice" },
    ],
  },
];
