export const site = {
  name: "Santosh Prasad Sah",
  handle: "SahSantoshh",
  title: "Senior Ruby on Rails Engineer",
  tagline:
    "A decade crafting production Rails applications — from APIs and background jobs to Hotwire frontends and Kamal deployments.",
  location: "Kathmandu, Nepal",
  email: "sahsantoshh@gmail.com",
  phone: "+977 9808468833",
  summary:
    "Senior Software Engineer and team lead with 10+ years of experience building, improving, and maintaining web and mobile applications. Leads a team of 10 and brings strong experience in Ruby on Rails, API development, relational databases, production troubleshooting, performance optimization, and containerized deployment. Experienced in delivering complex communication-platform features, modernizing legacy Ruby applications, collaborating with stakeholders, and supporting engineering quality through code reviews, documentation, and team coordination. Focused on maintainability, reliability, and delivery quality.",
  resumeUrl: "/Santosh-Prasad-Sah-CV.pdf",
  photos: {
    profile: "/images/santosh-profile.jpg",
    travel: "/images/santosh-travel.jpg",
  },
  primaryStack: ["Ruby", "Ruby on Rails", "PostgreSQL", "Hotwire", "Docker", "Kamal", "RSpec"],
  social: {
    github: "https://github.com/SahSantoshh",
    linkedin: "https://linkedin.com/in/sahsantoshh",
    medium: "https://medium.com/@sahsantoshh",
  },
};

// A short version of the summary above for the About section; the full text stays in the CV.
export const aboutDetails = {
  role: "Senior Software Engineer and team lead",
  leads: "Leads a team of 10.",
  experience: "10+ years building, improving, and maintaining web and mobile applications",
  strongIn: ["Ruby on Rails", "API development", "Relational databases", "Performance optimization"],
  delivered: ["Complex communication-platform features", "Modernizing legacy Ruby applications"],
  focus: ["Maintainability", "Reliability", "Delivery quality"],
};

export const nav = [
  { href: "/projects", label: "Projects" },
  { href: "/open-source", label: "Open Source" },
  { href: "/blog", label: "Blog" },
  { href: "/experience", label: "Experience" },
  { href: "/contact", label: "Contact" },
];

export const projects = [
  {
    name: "Kharcha Diary",
    tagline: "Rails API + Flutter — personal finance on web, iPhone, and Android",
    description:
      "A full-featured expense tracker I built end to end with Ruby on Rails on the backend and Flutter on mobile. Multi-currency accounts, bill splitting, recurring payments, and lend & borrow tracking — ad-free, synced across web, iPhone, and Android.",
    url: "https://kharchadiary.com/",
    appStoreUrl: "https://apps.apple.com/us/app/kharcha-diary-track-expenses/id6806567697",
    playStoreUrl: "https://play.google.com/store/apps/details?id=com.sahsantoshh.kharchha",
    icon: "/projects/kharcha-diary/app_icon_transparent.png",
    playStoreIcon: "/projects/kharcha-diary/google-play.svg",
    stack: ["Ruby on Rails", "Flutter", "PostgreSQL", "Hotwire", "Docker", "iOS", "Android"],
    highlights: [
      "Multi-currency accounts with per-currency totals (NPR, USD, EUR, and more)",
      "Shared groups for bill splitting and simplified settlement plans",
      "Recurring expenses, smart analytics, and privacy mode",
      "Cross-device sync with 2FA and biometric authentication",
    ],
    featured: true,
  },
];

export const openSource = [
  {
    name: "access_grant",
    description:
      "Dynamic, database-backed, per-tenant roles and permissions for Rails — permission catalog in code, role mapping editable at runtime. Published on RubyGems.",
    url: "https://github.com/SahSantoshh/access_grant",
    gemUrl: "https://rubygems.org/gems/access_grant",
    language: "Ruby",
    stars: 0,
    topics: ["rails", "authorization", "rbac", "multi-tenant"],
  },
  {
    name: "ror_salesforce_integration",
    description:
      "Starter template for Salesforce Streaming API integration with Ruby on Rails — real-time account and contact sync using Restforce.",
    url: "https://github.com/SahSantoshh/ror_salesforce_integration",
    language: "Ruby",
    stars: 0,
    topics: ["ruby", "rails", "salesforce", "restforce"],
  },
  {
    name: "Yaniv",
    description:
      "Yaniv Score Tracker — Flutter scorekeeping for the Yaniv card game, with local history, QR game sharing, and smooth animations.",
    url: "https://github.com/SahSantoshh/yaniv",
    icon: "/projects/yaniv/app_icon.png",
    privacyUrl: "/legal/yaniv/privacy/",
    playStoreUrl: "https://play.google.com/store/apps/details?id=com.sahsantoshh.yaniv",
    iosNote: "iOS: coming soon",
    language: "Dart",
    stars: 0,
    topics: ["flutter", "dart", "game"],
  },
  {
    name: "RubyLlmPoc",
    description:
      "Proof of concept integrating large language models with Ruby on Rails — exploring AI-assisted features in production Rails apps.",
    url: "https://github.com/SahSantoshh/RubyLlmPoc",
    language: "Ruby",
    stars: 0,
    topics: ["ruby", "rails", "llm", "ai"],
  },
];

export const contributions = [
  {
    name: "avo",
    upstream: "avo-hq/avo",
    upstreamUrl: "https://github.com/avo-hq/avo",
    description:
      "Contributions to Avo — a Ruby on Rails admin framework for building internal tools and CRUD panels quickly.",
    url: "https://github.com/SahSantoshh/avo",
    language: "Ruby",
    topics: ["ruby", "rails", "avo", "admin"],
  },
  {
    name: "docs.avohq.io",
    upstream: "avo-hq/docs.avohq.io",
    upstreamUrl: "https://github.com/avo-hq/docs.avohq.io",
    description:
      "Documentation site for Avo — guides, API references, and examples for the Rails admin framework.",
    url: "https://github.com/SahSantoshh/docs.avohq.io",
    language: "Ruby",
    topics: ["ruby", "rails", "documentation"],
  },
  {
    name: "flutter_pulltorefresh",
    upstream: "peng8350/flutter_pulltorefresh",
    upstreamUrl: "https://github.com/peng8350/flutter_pulltorefresh",
    description:
      "Pull-to-refresh and load-more widget for Flutter scroll views — used in mobile apps with list-heavy UIs.",
    url: "https://github.com/SahSantoshh/flutter_pulltorefresh",
    language: "Flutter",
    topics: ["flutter", "dart", "mobile"],
  },
  {
    name: "colorize-text-avatar",
    upstream: "deniscolak/colorize-text-avatar",
    upstreamUrl: "https://github.com/deniscolak/colorize-text-avatar",
    description:
      "Flutter plugin for generating colorful text avatars — handy for user profiles without profile photos.",
    url: "https://github.com/SahSantoshh/colorize-text-avatar",
    language: "Flutter",
    topics: ["flutter", "dart", "ui"],
  },
];

export const skillGroups = [
  {
    title: "Ruby ecosystem",
    items: ["Ruby", "Ruby on Rails", "Sinatra", "RSpec", "Hotwire", "Sidekiq"],
  },
  {
    title: "Frontend & mobile",
    items: ["JavaScript", "TypeScript", "React", "Flutter", "Dart", "HTML5", "CSS3"],
  },
  {
    title: "Data & cloud",
    items: ["PostgreSQL", "MySQL", "MongoDB", "Redis", "AWS", "GraphQL"],
  },
  {
    title: "DevOps & tooling",
    items: ["Docker", "Kamal", "Git", "RabbitMQ", "NestJS", "Node.js"],
  },
];

export const experience = [
  {
    role: "Senior Software Engineer",
    company: "InAllMedia",
    client: "Ooma",
    period: "Nov 2021 — Present",
    highlights: [
      "Lead a team of 10, coordinating engineering work and collaborating with teammates and stakeholders to deliver product improvements.",
      "Develop and enhance communications-platform features, including Shared Voicemail, Ring Groups, Call Queue, Messaging, and related capabilities.",
      "Modernize a legacy Ruby application by upgrading Ruby from 2.5.7 to 3.4.8, working through compatibility and dependency updates.",
      "Improved application performance by 20% through caching, technology upgrades, and targeted optimizations.",
      "Investigate technical bottlenecks and contribute to code quality, internal documentation, maintainability, and delivery improvements.",
    ],
  },
  {
    role: "Software Engineer",
    company: "Leapfrog Technology",
    period: "Jan 2021 — Nov 2021",
    highlights: [
      "Designed, built, and maintained reusable software for enterprise applications.",
      "Contributed to system improvements, software design patterns, and engineering best practices.",
      "Worked with customers and teammates to prioritize enhancements and resolve technical challenges.",
      "Participated in code reviews, system analysis, and process optimization.",
    ],
  },
  {
    role: "Software Engineer",
    company: "Gurzu Inc / Jyaasa Technologies",
    period: "Feb 2019 — Jan 2021",
    highlights: [
      "Contributed to technical approaches and delivery for multiple enterprise applications.",
      "Designed and maintained scalable software systems and supported process improvements.",
      "Shared technical knowledge with teammates and mentored junior developers on code quality and good practices.",
    ],
  },
  {
    role: "Android Developer",
    company: "Kathmandu University — Information and Language Processing Research Lab",
    period: "Mar 2018 — Dec 2019",
    highlights: [
      "Designed and implemented features for research-based Android applications.",
      "Worked directly with customers to prioritize features and publish application updates to the Google Play Store.",
    ],
  },
  {
    role: "Software Engineer (Freelance)",
    company: "Independent",
    period: "Jul 2017 — Mar 2021",
    highlights: [
      "Designed and delivered software solutions in collaboration with clients, prioritizing requested features and delivery timelines.",
      "Built multiple mobile applications using Flutter.",
    ],
  },
  {
    role: "Software Engineer",
    company: "Bajra Technologies",
    period: "May 2016 — Jul 2017",
    highlights: [
      "Developed software using established design patterns and engineering standards.",
      "Identified and resolved technical issues to support smooth project execution.",
    ],
  },
];

export const education = {
  degree: "B.Sc. Computer Science and Information Technology",
  school: "Academia International College, Tribhuvan University",
  period: "2013 — 2018",
};

export const achievements = [
  "Winner, Hack-Ed 2020 — Hackathon on enhancing education in Nepal (Leapfrog Technology)",
];

export const focusAreas = [
  {
    title: "Rails backends",
    description: "Models, services, APIs, and background jobs — built for clarity, testability, and scale.",
    icon: "Ruby on Rails",
    tags: ["REST APIs", "GraphQL", "RSpec", "Microservices"],
  },
  {
    title: "Hotwire & frontends",
    description: "Turbo and Stimulus for snappy Rails UIs, plus React and Flutter when the product calls for it.",
    icon: "Hotwire",
    tags: ["Hotwire", "React", "TypeScript", "Flutter"],
  },
  {
    title: "PostgreSQL & performance",
    description: "Query tuning, caching, indexing, and profiling — turning slow apps into fast ones.",
    icon: "PostgreSQL",
    tags: ["PostgreSQL", "MySQL", "Performance tuning"],
  },
  {
    title: "Deploy with Kamal",
    description: "Dockerized Rails apps, zero-downtime deploys, and multi-server production setups.",
    icon: "Kamal",
    tags: ["Docker", "Docker Compose", "Kamal", "Multi-server deployments"],
  },
];
