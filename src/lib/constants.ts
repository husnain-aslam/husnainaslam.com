export const siteConfig = {
  name: "Husnain Aslam",
  title: "Husnain Aslam — CTO | Product Architect | Blockchain, FinTech & AI Expert",
  description:
    "Husnain Aslam is a technology executive with 13+ years of experience delivering blockchain, fintech, mobile, AI, and enterprise products. Helping startups and enterprises transform ideas into successful products.",
  url: "https://husnainalslam.com",
  ogImage: "/og-image.jpg",
  links: {
    linkedin: "https://linkedin.com/in/husnainalslam",
    email: "mailto:husnain@husnainalslam.com",
    whatsapp: "https://wa.me/923001234567",
    calendly: "https://calendly.com/husnainalslam",
  },
};

export const navItems = [
  { label: "About", href: "/about" },
  { label: "Services", href: "/services" },
  { label: "Case Studies", href: "/case-studies" },
  { label: "Experience", href: "/experience" },
  { label: "Insights", href: "/insights" },
  { label: "Contact", href: "/contact" },
] as const;

export const metrics = [
  { value: "13+", label: "Years Experience", description: "Building digital products since 2014" },
  { value: "50+", label: "Products Delivered", description: "Across blockchain, fintech, AI & mobile" },
  { value: "100+", label: "Team Members Led", description: "Multidisciplinary engineering teams" },
  { value: "Global", label: "Client Reach", description: "Startups to enterprises worldwide" },
] as const;

export const services = [
  {
    id: "fractional-cto",
    title: "Fractional CTO",
    subtitle: "Strategic technology leadership without the full-time commitment",
    description:
      "You need a seasoned technology leader to set direction, build your team, and ship product — but you're not ready for a full-time CTO. I embed with your leadership team to define architecture, hiring strategy, and delivery processes that scale.",
    painPoints: [
      "Burning through runway with no clear technical direction",
      "Engineering team growing but velocity declining",
      "Investors asking technical questions you can't confidently answer",
      "Previous CTO left and you need immediate leadership",
    ],
    solutions: [
      "Technology strategy aligned with business objectives",
      "Engineering team structure and hiring playbooks",
      "Architecture decisions that balance speed and scalability",
      "Technical due diligence and investor-ready documentation",
    ],
    outcomes: [
      "Clear 12-month technology roadmap",
      "30-50% improvement in delivery velocity",
      "Reduced technical debt and operational risk",
      "Confident technical narrative for stakeholders",
    ],
    idealClients: [
      "Seed to Series B startups",
      "Companies between technical co-founders",
      "Non-technical founders building tech products",
      "Enterprises launching new digital divisions",
    ],
    icon: "strategy",
  },
  {
    id: "blockchain-fintech",
    title: "Blockchain & FinTech Development",
    subtitle: "Secure, compliant financial technology products",
    description:
      "Financial products demand a different caliber of engineering — security, compliance, and reliability are non-negotiable. I bring deep experience across DeFi protocols, payment systems, digital assets, and regulatory frameworks to help you build products that institutions trust.",
    painPoints: [
      "Navigating complex blockchain architecture decisions",
      "Security vulnerabilities in smart contracts or payment flows",
      "Regulatory uncertainty slowing product development",
      "Difficulty finding engineers who understand both finance and technology",
    ],
    solutions: [
      "End-to-end blockchain product architecture and development",
      "Smart contract development with rigorous security practices",
      "Payment infrastructure and digital asset management systems",
      "Compliance-aware technical design and documentation",
    ],
    outcomes: [
      "Production-grade DeFi and FinTech platforms",
      "Audited smart contracts with reduced vulnerability surface",
      "Faster regulatory approval through compliant architecture",
      "Scalable infrastructure handling millions in transaction volume",
    ],
    idealClients: [
      "FinTech startups building payment or lending products",
      "Blockchain companies launching DeFi protocols",
      "Traditional finance companies entering digital assets",
      "Enterprises building internal blockchain solutions",
    ],
    icon: "blockchain",
  },
  {
    id: "ai-product",
    title: "AI Product Development",
    subtitle: "Practical AI solutions that deliver business value",
    description:
      "AI is transforming every industry, but most companies struggle to move beyond proof-of-concept. I help you identify the highest-impact AI opportunities, design products around real user needs, and build systems that deliver measurable business outcomes — not just impressive demos.",
    painPoints: [
      "AI initiatives stuck in proof-of-concept phase",
      "Unclear ROI on machine learning investments",
      "Data infrastructure not ready for AI workloads",
      "Team lacks experience productionizing AI systems",
    ],
    solutions: [
      "AI opportunity assessment and product strategy",
      "Production AI/ML pipeline architecture and deployment",
      "LLM integration and intelligent automation design",
      "Data infrastructure modernization for AI readiness",
    ],
    outcomes: [
      "AI features shipped to production with measurable impact",
      "Reduced operational costs through intelligent automation",
      "New revenue streams from AI-powered products",
      "Scalable ML infrastructure supporting continuous improvement",
    ],
    idealClients: [
      "Companies exploring AI for the first time",
      "Startups building AI-native products",
      "Enterprises modernizing with AI capabilities",
      "Organizations with data assets seeking monetization",
    ],
    icon: "ai",
  },
  {
    id: "product-strategy",
    title: "Product Strategy & Delivery",
    subtitle: "From idea to market with clarity and speed",
    description:
      "Great products are not just well-built — they solve the right problem for the right market at the right time. I combine product thinking with technical execution to help you define what to build, validate it quickly, and deliver it with confidence.",
    painPoints: [
      "Product vision exists but execution keeps stalling",
      "Feature creep eroding focus and delaying launches",
      "Engineering and product teams misaligned on priorities",
      "Shipping features but not moving key business metrics",
    ],
    solutions: [
      "Product discovery and validation frameworks",
      "Agile delivery process design and team coaching",
      "Technical architecture aligned with product milestones",
      "Cross-functional alignment between product, engineering, and business",
    ],
    outcomes: [
      "Faster time-to-market with validated product decisions",
      "Engineering effort focused on highest-impact features",
      "Predictable delivery cadence stakeholders can rely on",
      "Product metrics improving with each release cycle",
    ],
    idealClients: [
      "Startups preparing for product-market fit",
      "Growth-stage companies scaling product operations",
      "Enterprises launching new product lines",
      "Companies restructuring their product development process",
    ],
    icon: "product",
  },
] as const;

export type CaseStudy = {
  slug: string;
  title: string;
  subtitle: string;
  industry: string;
  role: string;
  overview: string;
  challenge: string;
  solution: string;
  impact: string[];
  technologies: string[];
  color: string;
};

export const caseStudies: CaseStudy[] = [
  {
    slug: "armswap",
    title: "ARMswap",
    subtitle: "Decentralized token exchange platform",
    industry: "DeFi / Blockchain",
    role: "CTO & Solution Architect",
    overview:
      "ARMswap is a decentralized exchange (DEX) enabling seamless token swaps across multiple blockchain networks. The platform needed to deliver institutional-grade reliability while maintaining the decentralized ethos that DeFi users expect.",
    challenge:
      "Building a cross-chain DEX that could handle high transaction volumes with minimal slippage, while ensuring smart contract security and providing a user experience accessible to both crypto-native and mainstream users.",
    solution:
      "Architected a multi-chain swap engine with optimized routing algorithms, implemented rigorous smart contract security practices including formal verification, and designed an intuitive trading interface that abstracts blockchain complexity.",
    impact: [
      "Processed millions in swap volume within first quarter",
      "Zero security incidents since launch",
      "Cross-chain support across 5+ networks",
      "Sub-second transaction confirmation UX",
    ],
    technologies: ["Solidity", "React", "Node.js", "Web3.js", "Smart Contracts", "Multi-chain Architecture"],
    color: "#2563EB",
  },
  {
    slug: "armup",
    title: "ArmUP",
    subtitle: "Comprehensive blockchain ecosystem platform",
    industry: "Blockchain / Enterprise",
    role: "CTO & Product Owner",
    overview:
      "ArmUP is an integrated blockchain ecosystem providing tools for token creation, staking, governance, and community management. It serves as the foundation for multiple blockchain-based products and services.",
    challenge:
      "Creating a unified platform that could support diverse blockchain use cases — from token economics to governance — while maintaining performance, security, and a cohesive user experience across all modules.",
    solution:
      "Designed a modular microservices architecture allowing independent scaling of each ecosystem component. Implemented robust token economics, staking mechanisms, and governance frameworks with comprehensive testing and audit processes.",
    impact: [
      "Unified ecosystem serving thousands of active users",
      "Modular architecture enabling rapid feature deployment",
      "Governance system processing hundreds of proposals",
      "Staking platform managing significant TVL",
    ],
    technologies: ["Solidity", "React", "Node.js", "PostgreSQL", "Redis", "AWS", "Smart Contracts"],
    color: "#7C3AED",
  },
  {
    slug: "armdv",
    title: "ARMDV",
    subtitle: "Digital asset verification and management",
    industry: "Blockchain / Digital Assets",
    role: "Solution Architect & Technical Lead",
    overview:
      "ARMDV provides digital asset verification and management capabilities, enabling organizations to authenticate, track, and manage digital assets with blockchain-backed provenance.",
    challenge:
      "Building a verification system that could handle diverse digital asset types with cryptographic proof of authenticity, while integrating with existing enterprise workflows and compliance requirements.",
    solution:
      "Developed a blockchain-anchored verification engine with flexible metadata schemas, API-first architecture for enterprise integration, and a compliance framework supporting multiple regulatory jurisdictions.",
    impact: [
      "Verification processing time reduced by 80%",
      "Enterprise API adoption across multiple organizations",
      "Compliance framework covering 3+ regulatory jurisdictions",
      "Scalable to millions of asset verifications",
    ],
    technologies: ["Blockchain", "Node.js", "React", "PostgreSQL", "REST APIs", "Cryptography"],
    color: "#059669",
  },
  {
    slug: "armpg",
    title: "ARMPG",
    subtitle: "Blockchain-powered gaming platform",
    industry: "Gaming / Blockchain",
    role: "CTO & Product Owner",
    overview:
      "ARMPG bridges traditional gaming with blockchain technology, creating play-to-earn experiences where in-game assets have real-world value through NFT ownership and token economies.",
    challenge:
      "Delivering a gaming experience that feels native to gamers while embedding blockchain mechanics seamlessly — avoiding the common pitfall of blockchain games that sacrifice gameplay for tokenomics.",
    solution:
      "Built a gaming platform where blockchain elements enhance rather than define the experience. Implemented NFT-based asset ownership, token rewards, and marketplace functionality without compromising game performance or user experience.",
    impact: [
      "Engaged community of active players",
      "NFT marketplace with organic trading volume",
      "Player retention rates exceeding industry averages",
      "Successful token economy with sustainable mechanics",
    ],
    technologies: ["Unity", "Solidity", "Node.js", "React", "NFT Standards", "Game Design"],
    color: "#DC2626",
  },
  {
    slug: "cryptotwerpz",
    title: "CryptoTwerpz",
    subtitle: "NFT collection and community platform",
    industry: "NFT / Digital Art",
    role: "Technical Lead & Solution Architect",
    overview:
      "CryptoTwerpz is a generative NFT collection with a vibrant community ecosystem, including marketplace integration, community governance, and exclusive holder benefits.",
    challenge:
      "Launching a generative NFT collection that would stand out in a saturated market, with smart contract efficiency for gas-optimized minting and a community platform that drives long-term engagement beyond the initial sale.",
    solution:
      "Engineered a gas-optimized minting contract, built a generative art pipeline producing unique trait combinations, and developed a community platform with holder verification, governance features, and exclusive content access.",
    impact: [
      "Sold out initial collection within hours",
      "Active community with strong holder retention",
      "Secondary market trading volume exceeding initial sale",
      "Community governance driving project direction",
    ],
    technologies: ["Solidity", "IPFS", "React", "Node.js", "Generative Art", "Smart Contracts"],
    color: "#F59E0B",
  },
  {
    slug: "lgnd",
    title: "LGND",
    subtitle: "Digital collectibles and music NFT platform",
    industry: "Entertainment / NFT",
    role: "Solution Architect & Technical Lead",
    overview:
      "LGND is a platform enabling artists and creators to mint, distribute, and monetize digital collectibles and music NFTs, providing fans with authentic ownership of creative works.",
    challenge:
      "Creating a platform accessible to non-crypto-native artists and fans while maintaining the authenticity and ownership guarantees of blockchain technology. The platform needed to handle media-rich NFTs with reliable delivery.",
    solution:
      "Built a creator-friendly minting experience abstracting blockchain complexity, implemented scalable media delivery infrastructure, and designed a marketplace optimized for music and collectible discovery.",
    impact: [
      "Onboarded hundreds of artists to blockchain",
      "Platform handling high-volume media delivery",
      "Creator-friendly UX reducing minting abandonment by 60%",
      "Sustainable royalty distribution system",
    ],
    technologies: ["React", "Node.js", "Solidity", "IPFS", "Media CDN", "Smart Contracts"],
    color: "#8B5CF6",
  },
  {
    slug: "liquidus",
    title: "Liquidus",
    subtitle: "DeFi portfolio management and yield optimization",
    industry: "DeFi / FinTech",
    role: "Solution Architect",
    overview:
      "Liquidus provides DeFi portfolio management tools that help users track, manage, and optimize their yield farming and liquidity provision positions across multiple protocols and chains.",
    challenge:
      "Aggregating data across dozens of DeFi protocols and blockchain networks in real-time, calculating accurate yield projections, and presenting complex financial information in a way that enables confident decision-making.",
    solution:
      "Architected a multi-protocol data aggregation engine with real-time yield calculations, built portfolio analytics dashboards with actionable insights, and implemented cross-chain position tracking with unified reporting.",
    impact: [
      "Real-time tracking across 20+ DeFi protocols",
      "Portfolio management for significant aggregate value",
      "Yield optimization recommendations improving returns",
      "Cross-chain visibility in a single dashboard",
    ],
    technologies: ["React", "Node.js", "Web3.js", "DeFi Protocols", "Data Aggregation", "Analytics"],
    color: "#0891B2",
  },
  {
    slug: "cryptoslam",
    title: "CryptoSlam",
    subtitle: "NFT data analytics and market intelligence",
    industry: "Data Analytics / NFT",
    role: "Technical Contributor",
    overview:
      "CryptoSlam is a leading NFT data analytics platform providing market intelligence, collection rankings, and transaction analytics across multiple blockchain networks.",
    challenge:
      "Processing and analyzing massive volumes of NFT transaction data across multiple blockchains in near-real-time, while maintaining data accuracy and providing meaningful market insights.",
    solution:
      "Contributed to the data pipeline architecture handling millions of NFT transactions, implemented analytics features for market trend identification, and optimized query performance for real-time dashboard delivery.",
    impact: [
      "Processing millions of NFT transactions daily",
      "Industry-recognized data accuracy and coverage",
      "Real-time analytics powering market decisions",
      "Multi-chain coverage across major networks",
    ],
    technologies: ["Node.js", "PostgreSQL", "Blockchain Indexing", "Data Pipeline", "Analytics", "React"],
    color: "#EA580C",
  },
  {
    slug: "mtvrs",
    title: "MTVRS",
    subtitle: "Metaverse and virtual experience platform",
    industry: "Metaverse / Web3",
    role: "CTO & Solution Architect",
    overview:
      "MTVRS is a metaverse platform creating immersive virtual experiences with blockchain-based digital asset ownership, enabling brands and communities to build engaging virtual environments.",
    challenge:
      "Building a performant 3D virtual environment accessible through web browsers while integrating blockchain-based asset ownership and real-time multiplayer interactions without prohibitive hardware requirements.",
    solution:
      "Designed a lightweight rendering architecture optimized for web browsers, implemented blockchain integration for virtual asset ownership, and built real-time multiplayer infrastructure supporting concurrent user experiences.",
    impact: [
      "Browser-based 3D experience with broad device support",
      "Real-time multiplayer supporting concurrent users",
      "Virtual asset marketplace with blockchain ownership",
      "Brand partnerships generating revenue through virtual experiences",
    ],
    technologies: ["Three.js", "WebGL", "React", "Node.js", "WebSocket", "Blockchain", "3D Rendering"],
    color: "#E11D48",
  },
  {
    slug: "grt-health",
    title: "GRT Health",
    subtitle: "Healthcare technology and patient management",
    industry: "HealthTech",
    role: "Solution Architect & Technical Lead",
    overview:
      "GRT Health is a healthcare technology platform streamlining patient management, clinical workflows, and health data analytics for healthcare providers and organizations.",
    challenge:
      "Building a healthcare platform that meets strict regulatory requirements (HIPAA compliance), integrates with existing clinical systems, and improves workflow efficiency without disrupting established medical practices.",
    solution:
      "Designed a HIPAA-compliant architecture with end-to-end encryption, built integration layers for existing EHR systems, and created clinical workflow tools that reduce administrative burden while improving data accuracy.",
    impact: [
      "HIPAA-compliant platform serving healthcare organizations",
      "40% reduction in administrative workflow time",
      "Seamless EHR integration reducing data entry duplication",
      "Improved patient data accuracy and accessibility",
    ],
    technologies: ["React", "Node.js", "PostgreSQL", "HL7 FHIR", "AWS", "HIPAA Compliance", "REST APIs"],
    color: "#16A34A",
  },
];

export const experiences = [
  {
    company: "DHRP / ARMUP",
    period: "2022 — Present",
    roles: [
      {
        title: "Chief Technology Officer",
        description:
          "Defining technology vision, leading architecture decisions, and building engineering culture across multiple blockchain products.",
      },
      {
        title: "Product Owner",
        description:
          "Driving product strategy, managing backlogs, and aligning engineering execution with business objectives and market opportunities.",
      },
      {
        title: "SCRUM Master",
        description:
          "Facilitating agile ceremonies, removing blockers, and continuously improving team delivery processes and velocity.",
      },
      {
        title: "Solution Architect",
        description:
          "Designing system architectures for scalability, security, and maintainability across the product ecosystem.",
      },
    ],
  },
  {
    company: "Troon Technologies",
    period: "2014 — 2022",
    roles: [
      {
        title: "Project Manager",
        description:
          "Managing cross-functional teams and project delivery for enterprise clients, ensuring on-time and on-budget execution.",
      },
      {
        title: "SCRUM Master",
        description:
          "Introducing and coaching agile methodologies, improving sprint predictability and team collaboration.",
      },
      {
        title: "Blockchain Development Lead",
        description:
          "Pioneering blockchain development practice, building smart contracts, DeFi protocols, and Web3 applications.",
      },
      {
        title: "Full Stack Web Developer",
        description:
          "Building scalable web applications with modern JavaScript frameworks, APIs, and cloud infrastructure.",
      },
      {
        title: "Mobile Developer",
        description:
          "Developing native Android and cross-platform mobile applications for diverse client requirements.",
      },
    ],
  },
  {
    company: "Freelancer",
    period: "2014 — 2016",
    roles: [
      {
        title: "Android Developer",
        description:
          "Building Android applications for clients worldwide, establishing the foundation for a career in technology product development.",
      },
    ],
  },
];

export const blogPosts = [
  {
    slug: "what-startups-get-wrong-about-hiring-a-cto",
    title: "What Startups Get Wrong About Hiring a CTO",
    excerpt:
      "Most early-stage startups hire a CTO too early, too late, or for the wrong reasons. Here is what founders should actually look for — and when a fractional CTO makes more sense.",
    date: "2024-12-15",
    readTime: "8 min read",
    category: "Leadership",
  },
  {
    slug: "building-secure-fintech-products",
    title: "Building Secure FinTech Products: A Technical Leader's Perspective",
    excerpt:
      "Security in financial technology is not a feature — it is the product. Lessons from building payment systems, DeFi protocols, and digital asset platforms.",
    date: "2024-11-28",
    readTime: "10 min read",
    category: "FinTech",
  },
  {
    slug: "blockchain-beyond-hype",
    title: "Blockchain Beyond the Hype: Where It Actually Delivers Value",
    excerpt:
      "After years of building blockchain products, here is an honest assessment of where the technology delivers real business value — and where it does not.",
    date: "2024-11-10",
    readTime: "7 min read",
    category: "Blockchain",
  },
  {
    slug: "ai-opportunities-for-traditional-businesses",
    title: "AI Opportunities for Traditional Businesses",
    excerpt:
      "You do not need to be a tech company to benefit from AI. A practical framework for identifying and prioritizing AI opportunities in traditional industries.",
    date: "2024-10-22",
    readTime: "9 min read",
    category: "AI",
  },
  {
    slug: "lessons-from-leading-engineering-teams",
    title: "Lessons From Leading 100+ Engineers Across 50+ Products",
    excerpt:
      "Thirteen years of building and leading engineering teams has taught me that the hardest problems are rarely technical. Here is what actually matters.",
    date: "2024-10-05",
    readTime: "11 min read",
    category: "Leadership",
  },
];
