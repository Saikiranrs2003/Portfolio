export const profile = {
  name: 'Saikiran Shinde',
  title: 'MCA Student · Aspiring Software Development Engineer',
  location: 'Bengaluru, Karnataka',
  email: 'saikiranrs09@gmail.com',
  phone: '+91 80888 30050',
  github: 'https://github.com/',
  linkedin: 'https://www.linkedin.com/in/saikiran-shinde-2a0236360',
  resume: '/resume.pdf',
  photo: '/images/profile.jpg',
  tagline: 'I build clean, reliable software — one well-tested feature at a time.',
  intro:
    "I'm a Master's student in Computer Applications with a builder's instinct: I like taking a problem apart, structuring the data behind it, and shipping something that actually works under pressure. My background spans full-stack web development, Java-based systems, and relational database design, and I care as much about a well-normalized schema as I do about a smooth user flow. I'm currently looking for an SDE-1 role where I can bring that mix of craftsmanship and curiosity to real-world, scalable products.",
};

export const skills = [
  {
    category: 'Languages',
    items: ['Java', 'Python', 'PHP', 'JavaScript', 'C'],
  },
  {
    category: 'Data Structures & Algorithms',
    items: ['Arrays', 'Strings', 'Stacks', 'Queues', 'Linked Lists', 'Binary Search', 'Sorting', 'Recursion'],
  },
  {
    category: 'Object-Oriented Programming',
    items: ['Encapsulation', 'Inheritance', 'Polymorphism', 'Abstraction'],
  },
  {
    category: 'Databases (RDBMS)',
    items: ['MySQL', 'Oracle', 'DDL / DML', 'Joins', 'Indexing', 'Normalization', 'ACID'],
  },
  {
    category: 'Web',
    items: ['HTML5', 'CSS3', 'JavaScript', 'DOM Manipulation', 'REST', 'Client-Server Architecture'],
  },
  {
    category: 'CS Fundamentals',
    items: ['Operating Systems', 'Process Management', 'Multithreading', 'Networking Basics'],
  },
  {
    category: 'Tools',
    items: ['Git', 'VS Code', 'MySQL Workbench', 'Java Collections Framework', 'Matplotlib', 'Tkinter'],
  },
];

export const projects = [
  {
    title: 'Automobile Wash & Service Portal',
    subtitle: 'Pro Auto Tech',
    description:
      'A full-stack car wash booking platform built to handle registration, login, and booking flows for concurrent users, backed by a carefully normalized MySQL schema.',
    features: [
      'PHP/MySQL backend handling HTTP POST requests for 50+ simulated users',
      '3NF-normalized schema with foreign keys and full CRUD, enforcing ACID compliance across 100+ records',
      'Optimized SQL queries with JOINs and indexed columns to speed up admin lookups',
      'Validated 15+ user flows through end-to-end testing, fixing 10+ bugs and cutting manual booking effort by ~40%',
    ],
    tech: ['PHP', 'MySQL', 'HTML', 'CSS', 'JavaScript'],
    category: 'Full-Stack',
    github: '',
    demo: '',
  },
  {
    title: 'SafeRoute',
    subtitle: 'Community Safety Navigation PWA',
    description:
      'A full-stack Progressive Web App built in a 12-hour hackathon, enabling real-time danger zone reporting and community-driven safe route planning.',
    features: [
      'Delivered end-to-end in 12 hours at an inter-college hackathon',
      'One-tap SOS integrated with a live map API',
      'Dynamic rerouting around community-flagged unsafe zones',
      'Secured top placement, demonstrating rapid prototyping under pressure',
    ],
    tech: ['PWA', 'JavaScript', 'Map API'],
    category: 'Hackathon',
    github: '',
    demo: '',
    date: 'January 2026',
  },
  {
    title: 'Inventory Management System',
    subtitle: 'Console Application',
    description:
      'A console-based inventory system applying core OOP principles across class hierarchies to manage product records, transactions, and stock levels.',
    features: [
      'Encapsulation, Inheritance, and Polymorphism across hierarchies managing 20+ products',
      'Java Collections Framework — ArrayList (O(n) traversal) and HashMap (O(1) lookup)',
      'Stack-based transaction history and recursive category traversal',
      'Stock-update, sales-computation, and insufficient-stock safeguards for data consistency',
    ],
    tech: ['Java', 'OOP', 'Collections Framework'],
    category: 'Java',
    github: '',
    demo: '',
  },
  {
    title: 'Calculator',
    subtitle: 'Web-based Calculator App',
    description:
      'A responsive calculator web app handling standard arithmetic operations with a clean, intuitive interface and real-time input evaluation.',
    features: [
      'Built entirely with vanilla JavaScript for DOM manipulation and event handling',
      'Handles chained operations, decimals, and clear/reset functionality',
      'Responsive layout that works smoothly across screen sizes',
    ],
    tech: ['JavaScript', 'HTML', 'CSS'],
    category: 'Frontend',
    github: '',
    demo: '',
  },
  {
    title: 'Home AI Agent',
    subtitle: 'Conversational AI Assistant',
    description:
      'A home AI agent powered by the Groq API, capable of understanding natural language queries and responding in real time with fast, low-latency inference.',
    features: [
      'Integrated the Groq AI API for fast, low-latency language model responses',
      'Designed a conversational flow for handling everyday queries and tasks',
      'Built with a focus on quick response times and natural, simple interaction',
    ],
    tech: ['JavaScript', 'Groq API', 'Node.js'],
    category: 'AI/ML',
    github: '',
    demo: '',
  },
];

export const education = [
  {
    degree: 'Master of Computer Applications (MCA)',
    status: 'Pursuing',
    institution: 'BMS Institute of Technology and Management, Bengaluru',
    duration: '2025 – 2027',
    detail: 'CGPA: 8.45',
  },
  {
    degree: 'Bachelor of Computer Applications (BCA)',
    institution: 'JSS Shri Manjunatheshwara Institute, Dharwad',
    duration: '2022 – 2025',
    detail: 'CGPA: 8.88',
  },
  {
    degree: 'Senior Secondary (XII) — Science',
    institution: 'Prism PU Science College, Dharwad',
    duration: '2021 – 2022',
  },
];

export const certifications = [
  {
    name: 'Programming Concepts Using C',
    issuer: 'ISCT Global Infotech, Dharwad',
    detail: 'C programming, algorithmic problem-solving',
  },
  {
    name: 'Cyber Job Simulation',
    issuer: 'Deloitte Australia via Forage',
    date: 'Dec 2025',
    detail: 'Cybersecurity analysis, incident response',
  },
];

export const achievements = [
  {
    title: '1st Place — Trends & Technologies',
    detail: 'Presented a Driver Drowsiness Detection System using computer vision techniques.',
  },
  {
    title: 'Inter-College DSA Coding Contest',
    detail: 'Solved array manipulation and string-processing problems under timed constraints.',
  },
];
