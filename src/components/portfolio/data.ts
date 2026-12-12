export const navigation = [
  { id: "top", number: "00", label: "The First Encounter", short: "Home" },
  { id: "about", number: "01", label: "Behind the mask", short: "About" },
  { id: "projects", number: "02", label: "Things I build", short: "Projects" },
  { id: "experience", number: "03", label: "Origin story", short: "Experience" },
  { id: "skills", number: "04", label: "My toolkit", short: "Skills" },
  { id: "contact", number: "05", label: "Send a signal", short: "Contact" },
];

export const projects = [
  {
    number: "01",
    name: "POS System",
    type: "Independent commercial product",
    description:
      "An offline-first point-of-sale system for the daily reality of small businesses: sales, stock, invoices, payments, and thermal printing.",
    proof: "Used by 5+ businesses",
    stack: ["Next.js", "React", "TypeScript", ".NET", "SQLite"],
    theme: "pos",
    stamp: ["BUILT FOR", "REAL LIFE"],
  },
  {
    number: "02",
    name: "Tolido",
    type: "Freelance e-commerce platform",
    description:
      "A multi-region storefront with country-specific currencies and shipping, bilingual Arabic and English experiences, plus integrated CRM and CMS tools.",
    proof: "Multi-region · AR / EN",
    stack: ["Next.js", "TypeScript", "Node.js", "MongoDB", "Docker"],
    theme: "tolido",
    stamp: ["TWO LANGUAGES", "MANY MARKETS"],
  },
];

export const roles = [
  {
    period: "JAN 2026 — NOW",
    company: "EvyX",
    title: "Front-End Developer",
    location: "Nasr City, Cairo · Onsite",
    points: [
      "Build and maintain production healthcare dashboards for Tebbi and Eyadat.",
      "Develop telemedicine workflows with Jitsi Meet and turn repeated UI patterns into reusable components.",
    ],
    stack: "Next.js · React · TypeScript · TanStack Query",
  },
  {
    period: "JUL 2025 — OCT 2025",
    company: "Buguard",
    title: "Front-End Developer Intern",
    location: "Maadi, Cairo · Remote",
    points: [
      "Built responsive admin dashboards from Figma designs, including authentication, tables, search, filters, charts, and forms.",
      "Worked with an Agile team and created reusable UI components across multiple workflows.",
    ],
    stack: "Next.js · React · TypeScript",
  },
];

export const skillGroups = [
  {
    title: "Frontend",
    skills: [
      "React", "Next.js", "TypeScript", "JavaScript", "React Query", "Redux Toolkit",
      "Tailwind CSS", "shadcn/ui", "Ant Design", "HTML & CSS",
    ],
  },
  {
    title: "Backend & data",
    skills: [
      "Node.js", "C# / .NET", "ASP.NET Web API", "REST APIs", "MongoDB", "SQLite", "Dapper", "JWT",
    ],
  },
  {
    title: "Tools & practice",
    skills: [
      "Git & GitHub", "Docker", "Vite", "Agile / Scrum", "Reusable UI", "Debugging", "Responsive design",
    ],
  },
];
