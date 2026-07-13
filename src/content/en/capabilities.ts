import type { CapabilityGroup } from "../types";

export const capabilities: readonly CapabilityGroup[] = [
  {
    id: "product-people",
    title: "Product & People Leadership",
    summary:
      "Connect product priorities, team decisions, and technical execution to accountable outcomes.",
    capabilities: [
      "End-to-end product ownership",
      "Requirements prioritization and technical planning",
      "Hiring and technical interviews",
      "Stakeholder alignment",
      "Delivery and outcome accountability",
    ],
  },
  {
    id: "platform-architecture",
    title: "Platform Architecture",
    summary:
      "Design full-stack platforms and delivery systems that remain operable as complexity grows.",
    capabilities: [
      "Full-stack systems and integration patterns",
      "AWS and Kubernetes platforms",
      "Data architecture",
      "Infrastructure as code and CI/CD",
      "Observability standards",
    ],
  },
  {
    id: "risk-resilience",
    title: "Operational Risk & Resilience",
    summary:
      "Make reliability, recovery, security, and auditability part of the architecture—not an afterthought.",
    capabilities: [
      "High availability and failover",
      "Backup and recovery",
      "Incident response and postmortems",
      "Auditability",
      "CIS-informed controls",
    ],
  },
  {
    id: "ai-cloud-economics",
    title: "Applied AI & Cloud Economics",
    summary:
      "Ship useful AI workflows with human accountability while treating cloud cost as a design constraint.",
    capabilities: [
      "Production OpenAI, Amazon Bedrock, and Gemini integrations",
      "Structured AI-assisted delivery workflows",
      "Human accountability for architecture, testing, release, and security validation",
      "Rightsizing, Fargate Spot, and autoscaling",
    ],
  },
];
