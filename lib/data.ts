export const profile = {
  name: "Tupakula Dheeraj",
  shortName: "Dheeraj",
  title: "Full Stack Developer",
  tagline: "Web & Mobile · Next.js · React Native · Node.js",
  location: "Hyderabad, Telangana",
  email: "dheeraj.tupakula@gmail.com",
  phone: "93818 49692",
  phoneHref: "tel:+919381849692",
  resume: "/Dheeraj_Tupakula_Resume.pdf",
  // No GitHub or LinkedIn appears on the resume. Add URLs here to show the icons.
  github: "",
  linkedin: "",
};

export const intro =
  "I ship production web and mobile products end to end, from database design to a polished interface.";

export const about = {
  paragraphs: [
    "I'm a full stack developer at Ravulapati TecHub in T-Hub 2.0, Hyderabad. Since May 2024 I have built and deployed two business-critical systems for live users, using Next.js, React Native and MySQL.",
    "I like owning a product from the first schema to the last release: modelling data, building the API, shaping the UI and getting it into production. I work comfortably with designers and project managers in agile cycles and contribute to code reviews.",
    "I build fast with modern tooling, including AI-assisted development with Cursor, Claude and ChatGPT, without compromising on clean, maintainable code.",
  ],
  highlights: [
    { label: "Production systems shipped", value: "2" },
    { label: "Platforms per product", value: "Web + Mobile" },
    { label: "Building since", value: "May 2024" },
  ],
  strengths: [
    { icon: "layers", title: "End-to-end ownership", text: "Database design, APIs, UI, testing and production deployment." },
    { icon: "smartphone", title: "Web and mobile", text: "Responsive Next.js portals and React Native (Expo) apps on one shared backend." },
    { icon: "shield", title: "Secure by default", text: "Authentication and real-time updates implemented with next-auth." },
    { icon: "sparkles", title: "AI-assisted, human-reviewed", text: "Fast iteration with modern tools, held to clean and maintainable code." },
  ],
};

export const skills = [
  { icon: "monitor", name: "Frontend", items: ["React", "Next.js", "HTML", "CSS", "Tailwind CSS"] },
  { icon: "smartphone", name: "Mobile", items: ["React Native", "Expo"] },
  { icon: "server", name: "Backend", items: ["Node.js", "Express.js", "Spring Boot (Java)", "Next.js API routes", "next-auth"] },
  { icon: "database", name: "Databases", items: ["MySQL", "MongoDB"] },
  { icon: "code", name: "Languages", items: ["JavaScript", "Python", "Java"] },
  { icon: "wrench", name: "Tools & Workflow", items: ["REST API integration", "Git", "Agile", "Code reviews", "Cursor", "Claude", "ChatGPT"] },
];

export const experience = {
  role: "Full Stack Developer",
  company: "Ravulapati TecHub Pvt. Ltd",
  place: "T-Hub 2.0, Hyderabad",
  period: "May 2024 – Present",
  summary:
    "Building and deploying business-critical web and mobile products for live users, from data modelling through to production.",
  points: [
    "Built interfaces with Next.js, React Native (Expo) and Tailwind CSS that work responsively on web and mobile.",
    "Implemented secure authentication and real-time updates using next-auth.",
    "Handled the full lifecycle of both major apps: building, API integration, testing and production deployment.",
    "Worked with designers and project managers in agile cycles and contributed to code reviews.",
  ],
  projects: [
    { name: "Bhoomi", stack: "Next.js · React Native · MySQL" },
    { name: "Sambhavi", stack: "Next.js · React Native · MySQL" },
    { name: "DDC", stack: "Dashboards · API integration" },
    { name: "Pushkal", stack: "Dashboards · API integration" },
  ],
};

export const projects = {
  featured: [
    {
      name: "Bhoomi",
      kind: "Mobile app + web portal",
      client: "Shanmukha project, pharmaceutical division of Shivashakthi Group of Companies",
      description:
        "A platform that tracks procurement, crop data collection and supply coordination across the division.",
      contribution: [
        "Built and deployed the platform end to end.",
        "Delivered both the mobile app and the portal on one shared backend.",
      ],
      tech: ["Next.js", "React Native", "Expo", "MySQL", "next-auth", "Tailwind CSS"],
    },
    {
      name: "Sambhavi",
      kind: "Web + mobile",
      client: "Patient and inventory management system",
      description: "One product covering patient records and inventory management.",
      contribution: [
        "Designed and built the full system.",
        "Modeled the data in MySQL and exposed it through Next.js API routes.",
      ],
      tech: ["Next.js", "React Native", "Expo", "MySQL", "Next.js API routes"],
    },
  ],
  other: [
    {
      name: "DDC",
      description: "Dashboard UIs that pull data from APIs and present the analysed results as structured reports.",
    },
    {
      name: "Pushkal",
      description: "API-integrated dashboards that present analysed data as structured reports.",
    },
  ],
};

export const education = [
  { degree: "B.Tech, Mechanical Engineering", school: "Vidya Jyothi Institute of Technology", board: "JNTUH" },
  { degree: "Intermediate", school: "Sri Chaitanya Junior Kalasala", board: "TSBIE" },
];

export const navItems = [
  { id: "about", label: "About" },
  { id: "skills", label: "Skills" },
  { id: "experience", label: "Experience" },
  { id: "projects", label: "Projects" },
  { id: "education", label: "Education" },
  { id: "contact", label: "Contact" },
];
