export type Language = "en" | "hi" | "mr";

const same = <T,>(value: T) => ({ en: value, hi: value, mr: value });

export const translations = {
  nav: {
    features: same("Home"),
    howItWorks: same("Teams"),
    useCases: same("About Us"),
    pricing: same("Offerings"),
    getStarted: same("Contact Us"),
  },

  hero: {
    badge: same("Softtrades Technology Pvt Ltd"),
    headline1: same("Engineering"),
    headline2: same("Reliable Business Software"),
    description: same(
      "Softtrades builds robust products for trading, forex, agriculture, ecommerce, and enterprise workflows with secure architecture and fast delivery."
    ),
    cta1: same("Explore Offerings"),
    cta2: same("Connect With Team"),
    users: same("Projects Delivered"),
    smsSent: same("Clients Supported"),
    rated: same("Service Rating"),
  },

  problem: {
    badge: same("Teams"),
    headline1: same("Built by"),
    headlineHighlight: same("specialized teams"),
    headline2: same(" for complex software"),
    subtitle: same(
      "Cross-functional teams handle discovery, design, development, QA, and deployment for dependable outcomes."
    ),
    withoutTitle: same("Without Structured Teams"),
    withTitle: same("With Softtrades Teams"),
    problems: same([
      "Unclear execution plans and missed project timelines",
      "Disconnected design and engineering workflows",
      "Inconsistent delivery quality across releases",
      "Limited post-launch support and scalability planning",
    ]),
    solutions: same([
      "Dedicated product, engineering, and QA ownership",
      "Clear milestone planning with transparent progress",
      "Reliable architecture, testing, and deployment process",
      "Long-term support for scaling and optimization",
    ]),
    seeFeatures: same("See all offerings"),
  },

  features: {
    badge: same("Offerings"),
    headline1: same("Solutions for "),
    headlineHighlight: same("modern digital businesses"),
    subtitle: same(""),
    items: same([
      {
        title: "Algo Trading Software",
        description: "Strategy automation, backtesting platforms, and broker-ready execution systems.",
      },
      {
        title: "Forex Software",
        description: "Signal tools, analytics dashboards, and automation modules for forex operations.",
      },
      {
        title: "Agri-Related Software",
        description: "Farm, supply-chain, and agri-operations platforms with reporting and workflow controls.",
      },
      {
        title: "Mobile Applications",
        description: "High-performance Android and iOS apps with secure APIs and user-friendly interfaces.",
      },
      {
        title: "Web Applications",
        description: "Scalable web systems built for speed, maintainability, and enterprise-grade access control.",
      },
      {
        title: "Shopping Websites",
        description: "Conversion-focused ecommerce websites with catalog, checkout, and order management.",
      },
      {
        title: "Payment Integration",
        description: "Secure payment gateway integration with automated reconciliation and transaction tracking.",
      },
      {
        title: "Custom Software Development",
        description: "Tailored software products aligned with your business model, process, and roadmap.",
      },
      {
        title: "Cloud Migration & DevOps",
        description: "Containerization, CI/CD pipeline automation, and zero-downtime AWS/Azure deployments.",
      },
      {
        title: "Enterprise CRM & ERP",
        description: "Custom customer relationship and resource planning systems built for seamless team workflows.",
      },
      {
        title: "API & System Integration",
        description: "Secure, self-documenting REST/GraphQL APIs with token-based access and high throughput.",
      },
      {
        title: "Analytics & BI Dashboards",
        description: "Real-time interactive data portals, KPI tracking charts, and automated report generation.",
      },
    ]),
  },

  ourStory: {
    badge: same("Our Story"),
    headline: same("Bridging the gap between complex business challenges and efficient software solutions."),
    paragraphs: same([
      "We deliver high-performance software for algorithmic trading, enterprise management, and web/mobile platforms.",
      "Our team prioritizes transparency and engineering quality, maintaining a track record of reliable project delivery.",
      "We partner with businesses long-term to keep their systems modern, secure, and scalable.",
      "We continuously refine our internal tooling and frameworks to reduce development overhead, allowing us to roll out updates safely. By aligning our sprint cadence with clear client milestones, we remove project execution risks from the start."
    ]),
    image: same("https://images.unsplash.com/photo-1552664730-d307ca884978?w=800&q=80"),
  },

  ourVision: {
    badge: same("Our Vision"),
    headline: same("Our goal is to build secure, future-ready systems that drive business efficiency."),
    subtitle: same("Core principles:"),
    items: same([
      "Empower businesses with efficient digital systems",
      "Maintain high standards in performance and reliability",
      "Evolve continuously with emerging technologies",
      "Build long-term partnerships based on results",
    ]),
  },

  howItWorks: {
    badge: same("Delivery Process"),
    headline1: same("From idea to launch in "),
    headlineHighlight: same("four clear phases"),
    subtitle: same("A streamlined process designed for predictable timelines and production-ready output."),
    steps: same([
      {
        title: "Discovery",
        description: "Aligning technical objectives and scoping requirements.",
      },
      {
        title: "Architecture",
        description: "Designing system components and UX frameworks.",
      },
      {
        title: "Development",
        description: "Building robust features and testing code.",
      },
      {
        title: "Deployment",
        description: "Deploying production-ready products with monitoring.",
      },
    ]),
  },

  useCases: {
    badge: same("About Us"),
    headline1: same("Built for "),
    headlineHighlight: same("results-driven organizations"),
    subtitle: same("Softtrades helps teams across domains modernize operations with dependable software."),
    items: same([
      {
        title: "Trading and Brokerage Firms",
        example: "Automated strategy execution, risk controls, and high-speed data processing.",
        result: "Faster execution with lower manual dependency",
      },
      {
        title: "Finance and Forex Businesses",
        example: "Analytics dashboards, alerts, and workflow automation across trading desks.",
        result: "Improved operational visibility",
      },
      {
        title: "Agriculture Enterprises",
        example: "Digital tools for inventory, procurement, and field operations management.",
        result: "Higher process efficiency",
      },
      {
        title: "Retail and Ecommerce Brands",
        example: "Storefronts, catalog systems, and optimized checkout journeys.",
        result: "Better conversion and repeat sales",
      },
      {
        title: "Service Businesses",
        example: "Lead workflows, booking systems, and customer engagement automation.",
        result: "Stronger customer response time",
      },
      {
        title: "Growth-Stage Startups",
        example: "MVP-to-scale architecture and full-cycle product engineering support.",
        result: "Faster go-to-market",
      },
    ]),
  },

  meetOurFounder: {
    badge: same("Meet Our Founder"),
    name: same("Atul Nagane"),
    title: same("Founder & Chief Executive Officer"),
    intro: same("serves as the Founder & Chief Executive Officer of Softtrades Technology Pvt Ltd, bringing strong expertise in software development, system architecture, and scalable technology solutions. With a clear vision for building high-performance digital systems, he has been instrumental in shaping the company's growth and technical direction. He establishes strict engineering milestones and code standards, ensuring every software delivery stands up to production-grade demands."),
    expertiseTitle: same("Core Expertise & Impact"),
    expertise: same([
      {
        title: "Strategic Leadership",
        description: "Drives the company's vision by leading cross-functional teams to deliver scalable, business-centric software solutions across multiple domains.",
      },
      {
        title: "Technical Excellence",
        description: "Possesses deep expertise in modern technologies, enabling the development of high-performance applications with a focus on reliability, security, and scalability.",
      },
      {
        title: "Operational Efficiency",
        description: "Ensures streamlined execution of projects with a strong emphasis on quality, timely delivery, and long-term maintainability.",
      },
      {
        title: "Client-Centric Approach",
        description: "Builds strong relationships with clients by understanding their business challenges and delivering solutions aligned with their goals.",
      },
    ]),
  },

  productHighlights: {
    badge: same("Product Highlights"),
    headline1: same("See how "),
    headlineHighlight: same("Softtrades solutions"),
    headline2: same(" are built for performance"),
    subtitle: same("Representative product views from live and client-ready implementation workflows."),
    screens: same([
      {
        title: "Operations Dashboard",
        description: "Unified view of project metrics, task status, and client outcomes.",
      },
      {
        title: "Automation Controls",
        description: "Configurable workflows for business rules, notifications, and process triggers.",
      },
      {
        title: "Testing and Validation",
        description: "Preview and validate workflows before production rollout.",
      },
    ]),
  },

  pricing: {
    badge: same("Engagement Models"),
    headline1: same("Flexible plans for "),
    headlineHighlight: same("every project stage"),
    subtitle: same("Choose a delivery model that matches your timeline, scope, and growth goals."),
    mostPopular: same("Most Popular"),
    lifetime: same("/ project"),
    yearly: same("/ month"),
    perksy: same([
      "Ideal for evolving requirements",
      "Dedicated development bandwidth",
      "Weekly planning and progress updates",
      "Priority issue resolution",
      "Scalable team allocation",
      "Transparent reporting",
    ]),
    perks: same([
      "Best for fixed-scope delivery",
      "Milestone-based execution",
      "Architecture and QA included",
      "Deployment support",
      "Post-launch stabilization",
      "Documentation handover",
    ]),
    ctay: same("Discuss Monthly Plan"),
    cta: same("Discuss Project Plan"),
    secure: same("Book a consultation • Get a custom proposal"),
  },

  cta: {
    badge: same("Careers"),
    headline1: same("Build impactful software"),
    headline2: same("with Softtrades Technology"),
    subtitle: same("Join our engineering-driven team and work on trading, agri, mobile, and web products."),
    button: same("View Open Roles"),
    trust: same("hello@softtrades.in  ·  Pune, Maharashtra, India  ·  Collaboration-first culture"),
  },

  footer: {
    rights: same("© 2026 Softtrades Technology Pvt Ltd. All rights reserved."),
    madeWith: same("Built for performance, reliability, and business growth"),
  },
} as const;

