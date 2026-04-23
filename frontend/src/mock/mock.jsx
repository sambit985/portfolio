// Mock data for the portfolio - replace with real content or API later

export const personalInfo = {
  name: "Sambit Nayak",
  firstName: "Sambit",
  title: "Full Stack Developer",
  tagline: "I craft delightful digital experiences",
  subtitle: "Building scalable web apps with React, Node.js & cloud-native tooling.",
  location: "Bengaluru, India",
  email: "sambit98530@gmail.com",
  phone: "+91 6370335275",
  resumeUrl: "/SambitNayak_Apr_26.pdf",
  availability: "Open to new opportunities",
  avatar:
    "https://images.unsplash.com/photo-1657972170499-3376d9eb8f65?crop=entropy&cs=srgb&fm=jpg&ixid=M3w4NjA1Mjh8MHwxfHNlYXJjaHwxfHxjb2RlJTIwd29ya3NwYWNlfGVufDB8fHxibHVlfDE3NzY4NzU4OTF8MA&ixlib=rb-4.1.0&q=85",
  workspaceImage:
    "https://images.pexels.com/photos/34212896/pexels-photo-34212896.jpeg?auto=compress&cs=tinysrgb&dpr=2&h=650&w=940",
  socials: {
    github: "https://github.com/sambit985",
    linkedin: "https://www.linkedin.com/in/sambit-kumar-nayak/",
    twitter: "https://x.com/SambitK81283605",
  },
  stats: [
    { label: "Years of Experience", value: "4+" },
    { label: "Projects Shipped", value: "30+" },
    {label:"Product Launch",value:"6"},
    { label: "Happy Clients", value: "25+" },
  ],
};

export const about = {
  headline:
    "I design and build thoughtful software that people actually enjoy using.",
  paragraphs: [
    "Hi, I'm Sambit — a full stack engineer who loves turning complex problems into clean, accessible, and performant products. Over the last five years, I've partnered with startups and enterprise teams to ship everything from SaaS dashboards to real-time collaboration tools.",
    "My sweet spot is the intersection of engineering and design: shipping pixel-perfect interfaces that are backed by robust APIs, tested rigorously, and deployed with confidence. I care deeply about developer experience and mentor junior engineers whenever I can.",
    "When I'm not at my desk, you'll likely find me photographing cityscapes, reading sci-fi, or brewing a fresh pour-over.",
  ],
  traits: [
    "Detail-obsessed",
    "Team-first mindset",
    "Product thinker",
    "Performance nerd",
  ],
};

export const skills = [
  {
    category: "Frontend",
    accent: "sky",
    items: [
      { name: "JavaScript", level: 92 },
      { name: "TypeScript", level: 90 },
      { name: "React", level: 90 },
      {name: "Redux", level: 85},
      { name: "Tailwind CSS", level: 94 },
      { name: "Framer Motion", level: 70 },
    ],
  },
  {
    category: "Backend",
    accent: "rose",
    items: [
      { name: "Node.js", level: 92 },
      { name: "Express.js", level: 94 },
      { name: "Koa.js", level: 90 },
      { name: "Python", level: 90 },
      { name: "PostgreSQL", level: 90 },
      { name: "MongoDB", level: 90 },
    ],
  },
  {
    category: "DevOps & Tools",
    accent: "amber",
    items: [
      { name: "Docker", level: 85 },
      { name: "AWS", level: 80 },
      { name: "Sentry", level: 95 },
      { name: "Figma", level: 78 },
      {name: "GIT", level: 95},
      {name: "JIRA", level: 95}
    ],
  },
];

export const experience = [
  {
    company: "devicethread® Inc.",
    role: "Software Development Engineer II",
    period: "Apr 2025 — Present",
    location: "Remote",
    bullets: [
      "Built scalable systems for a Hospitality SaaS platform serving 10k+ monthly active users across multiple tenants.",
      "Designed and implemented multi-tenant architecture with secure data isolation and high availability.",
      "Engineered GenAI-powered automation tools that reduced manual workload by 60% for hotel staff.",
    ],
    tags: [ "Node.js", "Koa.js", "React","PostgreSQL", "AWS", "MongoDB", "Python","Docker", "GenAi", "NewRelic"],
  },
  {
    company: "ViXR Engage",
    role: "Senior Software Engineer",
    period: "Nov 2023 — Apr 2025",
    location: "Bengaluru, IN",
    bullets: [
      "Built a real-time collaboration suite with WebSockets serving 300+ concurrent teams.",
      "Owned the migration from REST to GraphQL, improving mobile payload size by 45%.",
      "Introduced visual regression testing across 80+ UI components.",
    ],
    tags: ["React.js", "Node.js", "Express.js", "MongoDB", "Docker", "DSA", "REST", "API", "WebSockets", "GenAi"],
  },
  {
    company: "LiveDigital Technologies Pvt.Ltd.",
    role: "Associate Software Engineer",
    period: "Apr 2022 — Oct 2023",
    location: "Bhubaneswar, IN`",
    bullets: [
      "Delivered 20+ client websites with a 99+ Lighthouse performance score average.",
      "Created a reusable component library adopted across 12 client projects.",
      "Collaborated with designers to prototype interactive motion-rich experiences.",
    ],
    tags: ["HTML5", "CSS3", "JavaScript", "JQuery", "Bootstrap", "Siebel", "CRM", "E-scripts"],
  },
];

export const projects = [
  {
    id: 1,
    title: "Devicethread",
    category: "SaaS Platform",
    summary:
      "Unifying hotel technology and operations across every property — from boutique stays to global chains.",
    image: "/devicethread-hero.png",
    tech: ["React", "TypeScript", "Node.js", "ClickHouse", "AI", "AWS", "Grafana"],
    link: "#",
    featured: true,
  },
  {
    id: 2,
    title: "ViXR Engage Ai",
    category: "Industrial Safety",
    summary:
      "Revolutionize technical scoping and proposal generation with AI-driven visual tools and real-time data collection.",
    image: "/vixr-engage.png",
    tech: ["React.js", "Node.js", "Express.js", "MongoDB", "WebSockets", "AR"],
    link: "https://vixrengage.ai/",
    featured: true,
  },
  {
    id: 3,
    title: "Pulse Fitness",
    category: "Mobile App",
    summary:
      "A social fitness app with live classes, workout streaks and community challenges.",
    image:
      "https://images.unsplash.com/photo-1603015269169-225cb700e29a?crop=entropy&cs=srgb&fm=jpg&ixid=M3w4NjA1ODh8MHwxfHNlYXJjaHwzfHxtb2JpbGUlMjBhcHB8ZW58MHx8fGJsdWV8MTc3Njg3NTg4Nnww&ixlib=rb-4.1.0&q=85",
    tech: ["React Native", "Expo", "Firebase"],
    link: "#",
    featured: false,
  },
  {
    id: 4,
    title: "Drift Commerce",
    category: "E-commerce Platform",
    summary:
      "A headless storefront starter with blazing fast PDP, checkout and a modern admin panel.",
    image:
      "https://images.unsplash.com/photo-1542641728-6ca359b085f4?crop=entropy&cs=srgb&fm=jpg&ixid=M3w4NjA1ODh8MHwxfHNlYXJjaHwxfHxtb2JpbGUlMjBhcHB8ZW58MHx8fGJsdWV8MTc3Njg3NTg4Nnww&ixlib=rb-4.1.0&q=85",
    tech: ["Remix", "Shopify", "Tailwind"],
    link: "#",
    featured: false,
  },
];

export const certificates = [
  {
    title: "Typing Speed Certification - 52 WPM",
    issuer: "typing.com",
    year: "Feb 2026",
    id: "388985955-173680019",
  },
  {
    title: "Cutshort Certified NodeJS - Advanced",
    issuer: "Cutshort",
    year: "Jul 2023",
    id: "86402",
  },
  {
    title: "Python Specialization",
    issuer: "Udemy",
    year: "Oct 2020",
    id: "UC-394f955d-11b5-4ac7-8670-020a3a5de110",
  },
  {
    title: "Internshala certified Machine Learning",
    issuer: "Internshala",
    year: "Aug 2020",
    id: "1B77C1E0-CD86-A1FB-76F3-66DB3C6A55BE",
  },
];

export const hobbies = [
  {
    name: "Urban Plantation",
    description: "Nurturing greenery and creating a mini-urban jungle.",
    icon: "Leaf",
  },
  {
    name: "Open Source Contribution",
    description: "Experimenting with new frameworks and building side projects.",
    icon: "Code",
  },
  {
    name: "Cooking",
    description: " Experimenting with new receipes and cooking for friends.",
    icon: "ChefHat",
  },
  {
    name: "Stoicism",
    description: "Exploring ancient philosophy and stoic principles",
    icon: "Brain",
  },
  {
    name: "Volunteering",
    description: "Volunteering for various causes.",
    icon: "Handshake",
  },
  {
    name: "Startups & Businesses",
    description: "Interested in various startups and businesses.",
    icon: "BarChart4",
  },
];

export const services = [
  {
    title: "Web App Development",
    description:
      "Production-ready React & Next.js apps with clean architecture and test coverage.",
    icon: "Code2",
  },
  {
    title: "API & Backend Systems",
    description:
      "Typed REST & GraphQL APIs on Node.js or FastAPI, deployed to AWS or GCP.",
    icon: "Server",
  },
  {
    title: "UI Engineering",
    description:
      "Design systems, accessibility, and delightful micro-interactions that ship.",
    icon: "Palette",
  },
  {
    title: "Technical Consulting",
    description:
      "Code reviews, architecture audits, and hiring help for early-stage teams.",
    icon: "Compass",
  },
];

export const testimonials = [
  {
    name: "Lokesh Pradhan",
    role: "Product Lead, LDTech.in",
    quote:
      "Sambit has an unreasonably good eye for detail. He ships fast and somehow makes the whole team better in the process.",
  },
  {
    name: "Ambika Biswal",
    role: "Manager, Muthoot FinCorp",
    quote:
      "Rare combo of strong engineering fundamentals and genuine product intuition. I'd hire him again in a heartbeat.",
  },
  {
    name: "Elena Rossi",
    role: "Designer, Pixelcraft",
    quote:
      "Working with Sambit felt like pairing with a designer who also writes exceptional code.",
  },
];


