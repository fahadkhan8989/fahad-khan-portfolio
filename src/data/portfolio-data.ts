export type SkillGroup = {
  title: string;
  skills: string[];
  icon: "frontend" | "backend" | "devops" | "language";
};

export type ProjectItem = {
  name: string;
  description: string;
  context: string;
  result: string;
  image: string;
  stack: string[];
  githubUrl?: string;
  liveUrl: string;
};

export const portfolioData = {
  name: "Fahad Khan",
  role: "Full Stack Software Engineer",
  roleVariants: ["Full Stack Engineer for Hire", "Scalable Systems, Clean Interfaces", "Engineering for Performance & Longevity"],
  heroStats: [
    { label: "Projects Completed", value: "50+" },
    { label: "Client Satisfaction", value: "100%" },
    { label: "Experience", value: "10+ Years" },
  ],
  intro:
    "I'm Fahad, a full stack software engineer. I started building for the web out of curiosity and never stopped. These days I work with startups and growing businesses to turn complex problems into products people actually enjoy using.",
  valueHook:
    "I have shipped fintech lending systems that reduced underwriting turnaround time by up to 80%.",
  motivation:
    "I am most energized by building products where complex backend logic meets a clean, trustworthy user experience.",
  howIWork:
    "I operate as a delivery partner, not just a developer for hire. From kickoff to launch, your experience is built around clarity, speed, and dependable execution. I keep communication proactive, surface risks early, and make sure each milestone produces usable business value. The goal is simple: ship production-ready software that moves your product forward with confidence.",
  workPrinciples: [
    {
      title: "Clear Communication",
      detail:
        "You get structured updates, transparent timelines, and quick responses, so you always know what is done, what is next, and what needs your input.",
    },
    {
      title: "Independent Execution",
      detail:
        "I can own features end-to-end, from planning and architecture to implementation, deployment, and stabilization, without constant hand-holding.",
    },
    {
      title: "Reliable Delivery",
      detail:
        "I prioritize clean code, production safety, and maintainability, ensuring that what ships is scalable, testable, and ready for real users.",
    },
    {
      title: "Business-First Focus",
      detail:
        "Every technical decision is tied to business outcomes such as speed, conversion, performance, or operational efficiency.",
    },
  ],
  engagementModel:
    "Best fit: startups and growing teams who need a strong execution partner for new builds, product upgrades, or performance-focused refactors.",
  email: "fahadkhan8989@gmail.com",
  phone: "+92-303-4114954",
  github: "https://github.com/fahadkhan8989",
  linkedin: "https://www.linkedin.com/in/fahad-8989-khan/",
  resumeSummary:
    "Full Stack Engineer with hands-on experience building fintech, enterprise, and live data systems using TypeScript, React, Next.js, Node.js, and Laravel. Strong background in performance optimization, secure APIs, CI/CD, and cloud-native delivery.",
  aboutNarrative: [
    "I've spent years obsessing over one thing, building software that actually holds up. Not just code that ships, but systems that scale, stay clean under pressure, and make life easier for the people using them.",
    "My work tends to live at the intersection of complex business logic and real user experience, fintech platforms, live data systems, enterprise tools. The kind of projects where getting the backend right matters just as much as making the interface feel effortless.",
  ],
  specializations: [
    "Workflow-heavy product development for finance and operations use cases",
    "Performance-focused frontend architecture with clean, conversion-friendly interfaces",
    "Secure backend systems, APIs, and scalable deployment-ready engineering",
  ],
  credibilityHighlights: [
    "50+ Delivered Projects",
    "Production-Grade Systems",
    "End-to-End Ownership",
    "Performance-First Delivery",
    "Clean and Maintainable Code",
  ],
  skillGroups: [
    {
      title: "Languages",
      skills: ["JavaScript", "TypeScript", "PHP", "Python", "SQL", "HTML", "CSS"],
      icon: "language",
    },
    {
      title: "Frontend",
      skills: ["React.js", "Next.js", "Vue.js", "Tailwind CSS", "Bootstrap", "Framer Motion"],
      icon: "frontend" ,
    },
    {
      title: "Backend & Data",
      skills: ["Node.js", "Nest.js", "Express.js", "Python", "Laravel", "MySQL", "MongoDB", "Redis"],
      icon: "backend",
    },
    {
      title: "DevOps & Cloud",
      skills: ["Docker", "AWS", "GitHub Actions", "GitLab CI/CD", "Linux"],
      icon: "devops",
    },
  ] as SkillGroup[],
  projects: [
    {
      name: "Cadnz",
      description: "Lending automation platform for banks and credit unions.",
      context: "Lead full stack engineer, long-term product engagement, live production system.",
      result: "Promotes measurable operations impact, including underwriting speed improvements.",
      image: "/images/projects/cadnz.png",
      stack: ["Fintech", "Automation", "Analytics"],
      liveUrl: "https://cadnz.com/",
    },
    {
      name: "Crickslab",
      description: "Cricket management, live scoring, and tournament operations platform.",
      context: "Core product engineer, multi-release engagement, used in real match operations.",
      result: "Delivers real-time score tracking and complete club/tournament workflows in one app.",
      image: "/images/projects/crickslab.png",
      stack: ["Sports Tech", "Live Scoring", "Club Management"],
      liveUrl: "https://crickslab.com/",
    },
    {
      name: "StampBox",
      description: "A global marketplace for philatelists with trade, auction, and community features.",
      context: "Marketplace build reference, production-facing collector platform.",
      result: "Positioned as an all-in-one platform for beginners and expert collectors.",
      image: "/images/projects/stampbox.png",
      stack: ["Marketplace", "Community", "Auctions"],
      liveUrl: "https://stampbox.com/",
    },
    {
      name: "Virtuzone",
      description: "Business setup platform for UAE founders with integrated setup and compliance services.",
      context: "SaaS-style business platform, conversion-focused interface patterns.",
      result: "Brand messaging highlights support for 80,000+ customers.",
      image: "/images/projects/virtuzone.png",
      stack: ["Corporate Services", "Lead Funnels", "Consulting"],
      liveUrl: "https://virtuzone.com/",
    },
    {
      name: "Travel Tricks",
      description: "Global MICE and destination travel experience platform for corporate and leisure travel.",
      context: "Content-heavy travel product, production website with conversion flows.",
      result: "Showcases a broad destination offering and events-focused user journeys.",
      image: "/images/projects/travel-tricks.png",
      stack: ["Travel", "MICE", "Content"],
      liveUrl: "https://travel-tricks.com/",
    },
    {
      name: "British Chamber Dubai",
      description: "Business chamber website focused on events, membership, and regional networking.",
      context: "Corporate membership platform, live event and member acquisition pages.",
      result: "Clear conversion paths for membership applications and event discovery.",
      image: "/images/projects/britishchamberdubai.png",
      stack: ["Membership", "Events", "Corporate"],
      liveUrl: "https://britishchamberdubai.com/",
    },
    {
      name: "Massy Group",
      description: "Corporate group site covering investor updates, business units, and annual reports.",
      context: "Enterprise information architecture reference for public company content.",
      result: "Strong investor information architecture with quick access to financial updates.",
      image: "/images/projects/massygroup.png",
      stack: ["Corporate", "Investors", "Reports"],
      liveUrl: "https://massygroup.com/",
    },
    {
      name: "YoungMoo TKD",
      description: "Martial arts academy website with classes, events, memberships, and storefront content.",
      context: "Small business production site with memberships and public schedule management.",
      result: "Combines training schedule, memberships, and community updates in one interface.",
      image: "/images/projects/youngmootkd.png",
      stack: ["Education", "Membership", "Ecommerce"],
      liveUrl: "https://youngmootkd.com/",
    },
  ] as ProjectItem[],
};

export const navItems = [
  { id: "hero", label: "Home" },
  { id: "about", label: "About" },
  { id: "skills", label: "Skills" },
  { id: "projects", label: "Projects" },
  { id: "work", label: "How I Work" },
  { id: "contact", label: "Contact" },
];
