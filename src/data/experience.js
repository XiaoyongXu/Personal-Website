export const experience = [
  {
    role: "Staff Software Engineer / Platform Engineer",
    company: "UniUni (Uni Express Inc.)",
    range: "Apr 2026 — Present",
    themes: [
      {
        label: "Production Release Engineering",
        bullets: [
          "Built a blue-green release orchestrator for multiple services across the U.S. and Canada. It checks ticket scope, target environments, and expected versions before deployment.",
          "Automated standby scale-up and service health checks before switching traffic. Added post-release monitoring and a traffic rollback command used during a production incident.",
          "Automated standby scale-down based on release risk, keeping the previous environment available longer for higher-risk changes.",
        ],
      },
      {
        label: "Jira Service Management & Change Control",
        bullets: [
          "Designed a shared service desk for deployments, environment changes, database requests, and access. Configured conditional forms, linked tickets, and automatic assignment.",
          "Added a second human approval step during a production code freeze and restored the standard workflow afterward. Verified routing fixes with test requests.",
        ],
      },
      {
        label: "Shipment Tracking Migration",
        bullets: [
          "Planned and executed a phased cutover of public shipment tracking from WordPress. Switched routes without changing public DNS and observed no downtime during the cutover.",
          "Separated CloudFront origins so the tracking application could ship independently of WordPress. Verified origin access controls and existing tracking URLs.",
        ],
      },
      {
        label: "Production Operations",
        bullets: [
          "Diagnosed failed deployments involving container images, registry authentication, and AWS Auto Scaling. Turned recurring recovery steps into runbooks for engineers on call.",
          "Reviewed Terraform and Terragrunt changes for Amazon EKS, load balancing, and networking. Coordinated release readiness with application teams and infrastructure partners.",
        ],
      },
      {
        label: "AI-Augmented Engineering",
        bullets: [
          "Built reusable workflows for AI agents to prepare releases from tickets and assist with troubleshooting. Used dry runs and explicit operator confirmation before production changes.",
        ],
      },
    ],
  },
  {
    role: "Senior Software Developer",
    company: "UniUni (Uni Express Inc.)",
    range: "Dec 2025 — Apr 2026",
    themes: [
      {
        label: "Uni Retail Platform (URP)",
        bullets: [
          "Built and scaled backend services for URP across shipments, payments, carrier integrations, merchant webhooks, campaign automation, cross-border shipping, and analytics.",
          "Delivered merchant-facing APIs with AWS Lambda, TypeScript, Prisma, and Zod, improving validation, API contract clarity, and service evolution across platform boundaries.",
        ],
      },
      {
        label: "Cross-Border & Logistics",
        bullets: [
          "Supported the U.S. cross-border soft launch with HTS-based duty automation, tariff transparency, and pickup/serviceability logic across U.S. and Canada shipment flows.",
          "Helped enable Delivered Duty Paid shipping so merchants and buyers could see landed costs upfront before cross-border delivery.",
        ],
      },
      {
        label: "Campaigns, Webhooks & Analytics",
        bullets: [
          "Contributed to the marketing campaign MVP with backend business logic, event-driven payment-method triggers, referral workflows, and campaign automation foundations.",
          "Built merchant-facing webhook self-service flows and migrated configuration away from AWS Secrets Manager fallback logic toward a DB-driven model with stronger auth validation and HTTPS enforcement.",
          "Improved analytics and internal operations tooling by resolving KPI discrepancies end to end, expanding reporting APIs, and reducing reliance on manual Retool workflows.",
        ],
      },
      {
        label: "Production Debugging",
        bullets: [
          "Investigated and fixed production issues across Lambda, Prisma, ShipStation, webhook delivery flows, and analytics data paths.",
        ],
      },
    ],
  },
  {
    role: "Senior Software Developer",
    company: "Orium / Myplanet",
    range: "2021 — 2025",
    bullets: [
      "Designed and built a dedicated inventory service for Harry Rosen to replace a chain of cloud functions that struggled with peak traffic. The service synchronized stock updates from Kafka to commercetools.",
      "Built order-event orchestration middleware on Kafka that sequences updates to CommerceTools, resolving concurrent update conflicts and eliminating Narvar email mismatches.",
      "Led production integration of Bold Commerce headless checkout (beta API) with modular adapters and fault-tolerant fallbacks — launched with zero downtime.",
      "Led the migration from IBM Cloud to Google Cloud, rewriting serverless functions, moving services to GKE, and introducing CI/CD with GitHub Actions and Cloud Build.",
      "Improved backend reliability by adding short-term caching and refactoring grouped MongoDB updates, solving Kafka offset lag and Cloud Function timeouts during peak load.",
      "Resolved data-sync race conditions for a Jesta → Kafka connector by introducing staggered query intervals and a next-day reconciliation job.",
    ],
  },
  {
    role: "Software Developer & Team Lead",
    company: "Convergence Concept Inc.",
    range: "2019 — 2021",
    bullets: [
      "Led engineering and contributed across the stack on a real-time affiliate marketing platform for banks and fintechs, focusing on event-driven tracking, reporting pipelines, and AWS infrastructure (Lambda, EC2, MongoDB, Auth0).",
      "Designed modular, testable flows for affiliate tracking and financial event processing. The platform was adopted by major clients and won two FinXTech Awards, including Best Solution for Revenue Growth.",
    ],
  },
];
