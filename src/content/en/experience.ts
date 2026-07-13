import type { Experience } from "../types";

export const experience: readonly Experience[] = [
  {
    id: "vasl",
    organization: "Vasl Innovation / Vasl.ir",
    role: "DevOps Engineer",
    period: "Dec 2025 – Apr 2026",
    engagement: "Short-term contract",
    locationMode: "On-site",
    summary:
      "Standardized HAProxy operations and strengthened security and audit readiness for production infrastructure.",
    achievements: [
      "Used Ansible and Jinja2 to reduce configuration drift.",
      "Applied CIS-informed auditd and Wazuh controls to reduce operational risk.",
    ],
    technologies: ["HAProxy", "Ansible", "Jinja2", "auditd", "Wazuh"],
    featured: false,
  },
  {
    id: "baham",
    organization: "Baham Social Media",
    role: "DevOps Engineer",
    period: "Sep 2025 – Dec 2025",
    engagement: "Project-based",
    locationMode: "Hybrid",
    summary:
      "Designed database high availability and documented backup and recovery procedures for a large social platform.",
    achievements: [
      "Designed a MariaDB Galera and ProxySQL high-availability architecture.",
      "Documented streaming-backup and recovery procedures for a platform reported to support 30K concurrent users and 2M daily active users.",
    ],
    technologies: ["MariaDB Galera", "ProxySQL"],
    featured: false,
  },
  {
    id: "behravan-quickhands",
    organization: "Behravan.ai / QuickHands",
    role: "DevOps Engineer (AWS Architecture, IaC and Security)",
    period: "Jan 2024 – Sep 2025",
    engagement: "Contract; shared engineering team across two Canada-based SaaS products",
    locationMode: "Remote",
    summary:
      "Owned AWS architecture, infrastructure as code, security controls, delivery pipelines, and production AI delivery across two AI-enabled SaaS products.",
    achievements: [
      "Provisioned development, staging, and production environments with CloudFormation, Terraform, ECS Fargate, VPC, Aurora PostgreSQL, CloudWatch, and Route 53.",
      "Delivered QuickHands image-analysis and context-aware assistant workflows with OpenAI and Amazon Bedrock, plus Google Maps inputs for product estimates.",
      "Directed production delivery of a Gemini workflow that turned Google Meet session content into client-facing summaries and structured follow-up points for Behravan.ai.",
      "Reduced Fargate costs by 40% at Behravan.ai and 30% at QuickHands; reduced Behravan.ai release time from two hours to 15 minutes.",
    ],
    technologies: [
      "AWS",
      "Terraform",
      "CloudFormation",
      "ECS Fargate",
      "Aurora PostgreSQL",
      "OpenAI",
      "Amazon Bedrock",
      "Gemini",
    ],
    featured: true,
  },
  {
    id: "faramin",
    organization: "Faramin Gostar / Danayan Financial Group",
    role: "Senior Backend Engineer",
    period: "2024",
    locationMode: "On-site",
    summary:
      "Translated capital-markets requirements into .NET 8 services and analytics for regulated delivery.",
    achievements: [
      "Supported delivery through Kubernetes and Azure DevOps pipelines.",
      "Used ELK observability to support production reliability.",
    ],
    technologies: [".NET 8", "Kubernetes", "Azure DevOps", "ELK"],
    featured: false,
  },
  {
    id: "tsetab",
    organization: "Tose'e Abzar Bazar-e-Sarmaye (TSETAB)",
    role: "Full-Stack Developer",
    period: "2019 – 2024",
    engagement: "Financial services",
    locationMode: "Hybrid",
    summary:
      "Held end-to-end product and technology accountability for four capital-markets platforms and led a four-person engineering team.",
    achievements: [
      "Owned hiring, technical interviews, prioritization, delivery, infrastructure, production reliability, and final technical escalation.",
      "Delivered Sejam registration, Sejam identity verification, brokerage onboarding, and offline brokerage order-entry platforms; the broader portfolio served 2M+ users across 8+ brokerages.",
      "Deployed a Python AI component for identity-image comparison within eKYC workflows.",
      "Migrated legacy Windows applications and data workloads to containerized Linux services, reducing requirements by more than 1 TB of storage and 100 GB of memory.",
    ],
    technologies: ["Python", "Linux containers", "Grafana", "Zabbix", "Splunk"],
    featured: true,
  },
  {
    id: "hatef-ir",
    organization: "Hatef.ir",
    role: "Founder / Full-Stack Engineer",
    period: "2024 – Present",
    engagement: "Open-source search platform",
    summary:
      "Took an open-source search platform from problem definition to live operation, owning product scope, architecture, implementation, deployment, and operations.",
    achievements: [
      "Built the C++20 search core with session-based APIs and SPA-aware crawling.",
      "Integrated MongoDB, Redis, Kafka, and Docker into the platform architecture.",
    ],
    technologies: ["C++20", "MongoDB", "Redis", "Kafka", "Docker"],
    featured: true,
  },
  {
    id: "persian-mail",
    organization: "Persian Mail Platform",
    role: "Independent Systems Project",
    period: "2026",
    engagement: "Completed; private repository; validated locally",
    summary:
      "Designed and implemented a standards-based Go mail platform and validated it through end-to-end testing in a local environment.",
    achievements: [
      "Implemented SMTP sending and receiving, mailbox services, queued processing, and domain and account management.",
      "Implemented TLS, SPF, DKIM, and DMARC support.",
    ],
    technologies: ["Go", "SMTP", "TLS", "SPF", "DKIM", "DMARC"],
    featured: false,
  },
  {
    id: "stocksearch",
    organization: "StockSearch.ir",
    role: "Full-Stack Developer",
    period: "2019 – 2024",
    engagement: "Part-time during part of the engagement",
    locationMode: "Hybrid",
    summary:
      "Optimized and extended a financial-analysis platform processing more than 20 million records.",
    achievements: [
      "Automated market-data ingestion and analysis for Iranian equities, foreign exchange, crypto assets, and NASDAQ market data.",
    ],
    featured: false,
  },
  {
    id: "geek-wordup",
    organization: "Geek LTD / WordUp",
    role: "Backend Developer",
    period: "2018 – 2019",
    locationMode: "Remote",
    summary:
      "Owned architecture, core implementation, and v1.0 delivery of DbDarwin while supporting delivery and operations for WordUp.",
    achievements: [
      "Built the open-source C#/.NET DbDarwin CLI and WPF UI for SQL Server comparison and T-SQL migration generation.",
      "Containerized workloads, implemented GitLab CI/CD, deployed Node.js services, integrated translation APIs, and automated database backups for WordUp, an AI-assisted language product serving more than 1 million learners.",
    ],
    technologies: ["C#", ".NET Core", "WPF", "SQL Server", "Node.js", "GitLab CI/CD"],
    featured: false,
  },
  {
    id: "sahra",
    organization: "Rahpouyan Pardazesh Gostar Sahra",
    role: "Full-Stack Developer",
    period: "2016 – 2018",
    summary:
      "Rebuilt the interface and stabilized the backend of a commodity-futures order-management system.",
    achievements: [
      "Supported gold and saffron trading across more than 20 brokerages.",
      "Worked with .NET Framework 4.5, WebSocket, and TCP/UDP integrations.",
    ],
    technologies: ["HTML", "CSS", ".NET Framework 4.5", "WebSocket", "TCP/UDP"],
    featured: false,
  },
  {
    id: "pishtaz",
    organization: "Pishtaz Jadid",
    role: "Windows Developer",
    period: "2015 – 2016",
    summary: "Developed MySD, a Windows cloud file-sharing client and its account services.",
    achievements: [
      "Built the client with WPF and .NET Framework 4.6.",
      "Implemented account registration and authentication services.",
    ],
    technologies: ["WPF", ".NET Framework 4.6"],
    featured: false,
  },
  {
    id: "exir",
    organization: "Exir Techsun",
    role: "Full-Stack Developer",
    period: "2014 – 2015",
    summary:
      "Delivered systems for aviation, travel, and pharmaceutical clients across desktop and web stacks.",
    achievements: [
      "Delivered an examination system for Mahan Airlines, a travel application for Qasr Shirin, and software for Qanoon Pharma.",
      "Built an InstallShield updater deployed to more than 100 pharmacies.",
    ],
    technologies: [".NET Framework", "ASP.NET", "WinForms", "SQL Server", "SSIS", "InstallShield"],
    featured: false,
  },
  {
    id: "peyvandnik",
    organization: "Peyvandnik",
    role: "Founder / Full-Stack Developer",
    period: "2009 – 2014",
    engagement: "Consumer web product",
    summary:
      "Founded and operated a consumer web product, owning development, infrastructure, analytics, SEO, and paid acquisition.",
    achievements: [
      "Increased traffic by 30% and conversion by 30%.",
      "Reduced advertising costs by 50%.",
    ],
    technologies: [".NET", "SQL Server", "IIS"],
    featured: false,
  },
];
