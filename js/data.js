window.PORTFOLIO_DATA = {
  profile: {
    name: "Saeed Ramadan",
    role: "React Front-End Developer",
    email: "saeed.ramadan.dev@gmail.com",
    location: "Cairo, Egypt",
    availability: "Open to Front-End & React opportunities",
    socials: {
      github: "https://github.com/Saeed-Ramadan",
      linkedin: "https://linkedin.com/in/saeedramadan",
      twitter: "https://x.com/saeedramadan",
      codepen: "https://codepen.io/saeedramadan"
    }
  },
  skills: [
    {
      category: "React Ecosystem",
      summary: "Scalable component architectures, state orchestration, and modern React rendering patterns.",
      items: [
        { name: "React 18 / 19", level: 95 },
        { name: "Next.js (App Router)", level: 90 },
        { name: "Redux Toolkit & Zustand", level: 90 },
        { name: "TanStack Query", level: 88 },
        { name: "React Router", level: 92 },
        { name: "React Hook Form", level: 88 }
      ]
    },
    {
      category: "Core Front-End",
      summary: "Semantic markup, resilient responsive layouts, and type-safe modern JavaScript.",
      items: [
        { name: "JavaScript (ES2024+)", level: 94 },
        { name: "TypeScript", level: 90 },
        { name: "HTML5 & Semantic A11y", level: 96 },
        { name: "CSS3 (Grid / Flexbox / Variables)", level: 95 },
        { name: "SASS / CSS Modules", level: 90 },
        { name: "Tailwind CSS", level: 92 }
      ]
    },
    {
      category: "Tooling & Engineering",
      summary: "Fast builds, automated testing, clean Git workflows, and pixel-accurate UI delivery.",
      items: [
        { name: "Vite & Webpack", level: 88 },
        { name: "REST APIs & GraphQL", level: 89 },
        { name: "Jest & React Testing Library", level: 84 },
        { name: "Git, GitHub & CI/CD", level: 91 },
        { name: "Figma to Production Code", level: 94 },
        { name: "Web Performance & Core Web Vitals", level: 90 }
      ]
    }
  ],
  projects: [
    {
      id: "maison-ethere",
      title: "Maison Éthère Storefront",
      category: "ecommerce",
      categoryLabel: "E-Commerce",
      year: "2026",
      image: "assets/images/project-maison.svg",
      shortDescription: "Headless luxury skincare & apparel storefront engineered with React and Next.js featuring instant collection filtering and an optimistic slide-out shopping bag.",
      tech: ["React", "Next.js", "TypeScript", "CSS Modules", "Stripe"],
      liveUrl: "https://maison-ethere-demo.example.com",
      repoUrl: "https://github.com/Saeed-Ramadan/portfolio-test",
      highlights: [
        "Built a zero-jank slide-over cart drawer with optimistic quantity updates and persistent local hydration.",
        "Achieved 99 Lighthouse Performance score using responsive images and route-level code splitting.",
        "Implemented accessible keyboard navigation across product swatches, filters, and checkout steps."
      ],
      metrics: [
        { label: "Lighthouse Score", value: "99/100" },
        { label: "Checkout Conversion", value: "+28%" },
        { label: "First Contentful Paint", value: "0.7s" }
      ]
    },
    {
      id: "sprintflow",
      title: "SprintFlow Workspace",
      category: "saas",
      categoryLabel: "SaaS / Web App",
      year: "2025",
      image: "assets/images/project-sprintflow.svg",
      shortDescription: "Collaborative agile sprint board for product engineering teams with drag-and-drop task lanes, real-time WebSocket presence, and keyboard-first filters.",
      tech: ["React", "TypeScript", "Zustand", "WebSockets", "DnD Kit"],
      liveUrl: "https://sprintflow-demo.example.com",
      repoUrl: "https://github.com/Saeed-Ramadan/portfolio-test",
      highlights: [
        "Architected normalized client state in Zustand to eliminate redundant re-renders across 200+ sprint cards.",
        "Integrated accessible drag-and-drop columns supporting both pointer and keyboard reordering.",
        "Added real-time multi-user sync indicators and instant task search with debounced query matching."
      ],
      metrics: [
        { label: "Frame Rate (DnD)", value: "60 FPS" },
        { label: "Re-render Reduction", value: "-64%" },
        { label: "Active Beta Teams", value: "140+" }
      ]
    },
    {
      id: "petal-ui",
      title: "Petal UI Design System",
      category: "design-system",
      categoryLabel: "Design System",
      year: "2025",
      image: "assets/images/project-petalui.svg",
      shortDescription: "An open-source React component library and interactive documentation hub focused on WCAG AA accessibility, composable tokens, and zero runtime CSS overhead.",
      tech: ["React", "TypeScript", "CSS Variables", "Vite", "Storybook"],
      liveUrl: "https://petalui-docs.example.com",
      repoUrl: "https://github.com/Saeed-Ramadan/portfolio-test",
      highlights: [
        "Created 32+ headless-inspired accessible primitives (Dialogs, Switches, Tabs, Comboboxes) with full ARIA support.",
        "Designed a multi-theme CSS custom properties token architecture supporting seamless light/dark switching.",
        "Built an interactive docs playground with live JSX code copy and prop inspection."
      ],
      metrics: [
        { label: "UI Primitives", value: "32+" },
        { label: "Bundle Size (gzip)", value: "11.4 KB" },
        { label: "Unit Test Coverage", value: "94%" }
      ]
    },
    {
      id: "flow-finance",
      title: "Flow Subscription Tracker",
      category: "saas",
      categoryLabel: "SaaS / Web App",
      year: "2024",
      image: "assets/images/project-flow.svg",
      shortDescription: "Personal finance and recurring subscription dashboard built with React and TanStack Query, visualizing spending trends, renewal alerts, and monthly savings goals.",
      tech: ["React", "JavaScript", "TanStack Query", "Chart.js", "REST API"],
      liveUrl: "https://flow-finance-demo.example.com",
      repoUrl: "https://github.com/Saeed-Ramadan/portfolio-test",
      highlights: [
        "Designed modular responsive data views that adapt seamlessly from desktop multi-column grids to mobile cards.",
        "Implemented smart caching, optimistic mutations, and skeleton loading states via TanStack Query.",
        "Built automated renewal reminders and category budget progress calculators."
      ],
      metrics: [
        { label: "API Cache Hit Rate", value: "87%" },
        { label: "Mobile Usability", value: "100/100" },
        { label: "Tracked Services", value: "50+" }
      ]
    }
  ],
  timeline: [
    {
      type: "work",
      period: "2024 — Present",
      role: "Front-End Developer (React)",
      organization: "NileCraft Digital Studio",
      location: "Cairo, Egypt · Hybrid",
      summary: "Leading front-end implementation for client SaaS products and e-commerce experiences using React, Next.js, and TypeScript.",
      points: [
        "Engineered a shared internal React component library adopted across 5 client web applications, cutting UI build time by 35%.",
        "Collaborated closely with product designers to ship pixel-accurate responsive interfaces and micro-interactions.",
        "Improved Core Web Vitals (LCP & CLS) across flagship web apps through lazy loading and bundle optimization."
      ]
    },
    {
      type: "work",
      period: "2023 — 2024",
      role: "Junior Front-End Developer",
      organization: "BrightStack Solutions",
      location: "Cairo, Egypt · Remote",
      summary: "Built interactive single-page web applications and responsive landing pages using React, modern JavaScript, and CSS3.",
      points: [
        "Translated complex Figma prototypes into reusable, accessible React components with clean REST API integration.",
        "Refactored legacy CSS stylesheets into a modular design-token system supporting consistent responsive breakpoints.",
        "Participated in peer code reviews and wrote component tests with Jest and React Testing Library."
      ]
    },
    {
      type: "work",
      period: "2022 — 2023",
      role: "Freelance Front-End Engineer",
      organization: "Independent Clients",
      location: "Remote · MENA & Europe",
      summary: "Delivered custom websites, React dashboards, and responsive portfolios for startups and small businesses.",
      points: [
        "Completed 12+ end-to-end front-end projects on schedule with strong client retention and repeat referrals.",
        "Focused on clean semantic HTML, SEO fundamentals, fast load times, and cross-browser compatibility."
      ]
    },
    {
      type: "education",
      period: "2019 — 2023",
      role: "B.Sc. in Computer Science",
      organization: "Faculty of Computers & Artificial Intelligence",
      location: "Egypt",
      summary: "Focused on software engineering, web technologies, human-computer interaction, and modern front-end architecture.",
      points: [
        "Graduation Project: Real-time collaborative web platform built with React and Node.js (Grade: Excellent).",
        "Completed specialized certifications in Advanced React Patterns, TypeScript, and Web Accessibility."
      ]
    }
  ],
  testimonials: [
    {
      quote: "Saeed has an extraordinary eye for detail. He didn't just implement our Figma specs—he anticipated edge cases, refined the responsive mobile flow, and delivered a blazing-fast React storefront ahead of launch.",
      author: "Nourhan El-Sayed",
      role: "Senior Product Designer",
      company: "NileCraft Digital",
      initials: "NE"
    },
    {
      quote: "Working with Saeed elevated the quality of our entire front-end codebase. His React component architecture is clean, predictable, and easy for every engineer on the team to extend.",
      author: "Karim Mansour",
      role: "Engineering Lead",
      company: "BrightStack Solutions",
      initials: "KM"
    },
    {
      quote: "From initial wireframe review to final deployment, Saeed communicated clearly and turned complex product requirements into an intuitive, responsive interface our customers genuinely enjoy using.",
      author: "Youssef Abdelrahman",
      role: "Product Manager",
      company: "SprintFlow Labs",
      initials: "YA"
    }
  ]
};
