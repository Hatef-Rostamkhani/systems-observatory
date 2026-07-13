import type { CaseStudy } from "../types";

export const caseStudies: readonly CaseStudy[] = [
  {
    slug: "behravan-quickhands",
    organization: "Behravan.ai / QuickHands",
    kicker: "Cloud architecture · Applied AI · Delivery",
    title: "Building the cloud and AI delivery system behind two SaaS products",
    summary:
      "AWS architecture, infrastructure as code, production AI workflows, security controls, and delivery pipelines for two Canada-based AI-enabled SaaS products.",
    formalRole: "DevOps Engineer (AWS Architecture, IaC and Security)",
    period: "Jan 2024 – Sep 2025",
    engagement: "Contract; remote; shared engineering team across both products",
    technologies: [
      "AWS",
      "CloudFormation",
      "Terraform",
      "ECS Fargate",
      "VPC",
      "Aurora PostgreSQL",
      "CloudWatch",
      "Route 53",
      "OpenAI",
      "Amazon Bedrock",
      "Gemini",
      "Google Maps APIs",
    ],
    metricIds: ["behravan-cloud-cost", "quickhands-cloud-cost", "behravan-release-time"],
    narrative: {
      challenge:
        "Two AI-enabled SaaS products needed repeatable AWS environments, reliable delivery, controlled cloud spend, security controls, and production AI capabilities tied to real product workflows.",
      role:
        "As DevOps Engineer (AWS Architecture, IaC and Security), Hatef owned AWS architecture and infrastructure as code across development, staging, and production, alongside architecture and production delivery for the documented AI workflows.",
      decisions: [
        {
          title: "Codify the platform",
          detail:
            "Provisioned environments with CloudFormation and Terraform across ECS Fargate, VPC, Aurora PostgreSQL, CloudWatch, and Route 53.",
        },
        {
          title: "Connect AI to product context",
          detail:
            "Delivered QuickHands workflows in which OpenAI and Amazon Bedrock identified home-service issues from customer images, plus an OpenAI assistant driven by product- and job-specific prompts.",
        },
        {
          title: "Turn session content into follow-up",
          detail:
            "Directed production delivery of a Gemini workflow at Behravan.ai that processed Google Meet session content into client-facing summaries and structured follow-up points.",
        },
        {
          title: "Treat access and delivery as architecture",
          detail:
            "Established least-privilege controls with IAM Identity Center, SSO/MFA, RBAC, AWS WAF, KMS, and Secrets Manager, and built delivery pipelines for six services.",
        },
      ],
      outcomes: [
        "Reduced Fargate costs by 40% at Behravan.ai.",
        "Reduced Fargate costs by 30% at QuickHands.",
        "Reduced Behravan.ai release time from two hours to 15 minutes with automated tests and zero-downtime patterns.",
        "Converted incident findings into monitoring, security, delivery, and architecture improvements.",
      ],
    },
    seo: {
      title: "Behravan.ai & QuickHands cloud and AI case study",
      description:
        "How Hatef Rostamkhani owned AWS architecture, infrastructure as code, production AI delivery, security controls, and delivery improvements across two SaaS products.",
      canonicalPath: "/en/work/behravan-quickhands",
    },
  },
  {
    slug: "tsetab",
    organization: "Tose'e Abzar Bazar-e-Sarmaye (TSETAB)",
    kicker: "Capital markets · Product leadership · eKYC",
    title: "Owning four capital-markets platforms from roadmap to production",
    summary:
      "End-to-end product and technology accountability for registration, identity verification, brokerage onboarding, and offline order-entry platforms.",
    formalRole: "Full-Stack Developer",
    period: "2019 – 2024",
    engagement: "Financial services; hybrid",
    technologies: ["Python", "Linux containers", "Grafana", "Zabbix", "Splunk"],
    metricIds: ["capital-markets-users", "brokerage-reach", "tsetab-infrastructure"],
    narrative: {
      challenge:
        "Four capital-markets products required coordinated product delivery, infrastructure ownership, production reliability, and a clear technical escalation path across brokerage workflows.",
      role:
        "With the formal title Full-Stack Developer, Hatef held end-to-end product and technology accountability and led a four-person engineering team, including hiring, technical interviews, prioritization, delivery, infrastructure, production reliability, and final technical escalation.",
      decisions: [
        {
          title: "Own the full platform portfolio",
          detail:
            "Designed and delivered Sejam registration, Sejam identity verification, brokerage onboarding, and offline brokerage order-entry platforms.",
        },
        {
          title: "Add AI inside a bounded workflow",
          detail:
            "Deployed a Python-based AI component to production for comparing customer-submitted photographs with national-ID portraits within eKYC workflows.",
        },
        {
          title: "Move legacy workloads to Linux containers",
          detail:
            "Migrated legacy Windows applications and data workloads to containerized Linux services and improved production visibility with Grafana, Zabbix, and Splunk.",
        },
      ],
      outcomes: [
        "The broader four-platform portfolio served 2M+ users across 8+ brokerages.",
        "Reduced infrastructure requirements by more than 1 TB of storage and 100 GB of memory.",
        "Put identity-image comparison into production as part of the eKYC workflow.",
      ],
    },
    seo: {
      title: "TSETAB capital-markets platform case study",
      description:
        "How Hatef Rostamkhani led product and technology delivery for four capital-markets platforms, production eKYC AI, and a legacy-to-container migration.",
      canonicalPath: "/en/work/tsetab",
    },
  },
  {
    slug: "hatef-ir",
    organization: "Hatef.ir",
    kicker: "Founder-led · Search systems · Open source",
    title: "Taking an open-source search platform from idea to live operation",
    summary:
      "A founder-led search platform with a C++20 core, SPA-aware crawling, session-based APIs, and event-driven supporting services.",
    formalRole: "Founder / Full-Stack Engineer",
    period: "2024 – Present",
    engagement: "Open-source search platform",
    technologies: ["C++20", "MongoDB", "Redis", "Kafka", "Docker"],
    metricIds: [],
    narrative: {
      challenge:
        "Define, build, deploy, and operate an open-source search platform as a founder-led product rather than a bounded implementation assignment.",
      role:
        "As Founder / Full-Stack Engineer, Hatef owns product scope, architecture, full-stack implementation, deployment, and operations.",
      decisions: [
        {
          title: "Build the search core in C++20",
          detail:
            "Implemented the open-source search core in C++20 and designed session-based APIs around it.",
        },
        {
          title: "Crawl modern web applications",
          detail: "Added SPA-aware crawling to handle client-rendered web experiences.",
        },
        {
          title: "Separate storage, caching, and events",
          detail:
            "Used MongoDB, Redis, Kafka, and Docker as part of the platform architecture and operating model.",
        },
      ],
      outcomes: [
        "Took the product from problem definition to live operation.",
        "Released the C++20 search core as open source.",
        "Established a working platform spanning product scope, architecture, implementation, deployment, and operations.",
      ],
    },
    links: [
      {
        label: "Visit Hatef.ir",
        href: "https://hatef.ir",
        kind: "external",
        accessibleLabel: "Visit the Hatef.ir website",
      },
      {
        label: "GitHub profile",
        href: "https://github.com/Hatef-Rostamkhani",
        kind: "external",
        accessibleLabel: "Visit Hatef Rostamkhani on GitHub",
      },
    ],
    seo: {
      title: "Hatef.ir open-source search platform case study",
      description:
        "How Hatef Rostamkhani built and operates an open-source C++20 search platform with MongoDB, Redis, Kafka, Docker, and SPA-aware crawling.",
      canonicalPath: "/en/work/hatef-ir",
    },
  },
];
