export const profile = {
  name: process.env.NEXT_PUBLIC_NAME || "John Kipruto",
  github: process.env.NEXT_PUBLIC_GITHUB || "https://github.com/John-Kipruto",
  email: process.env.NEXT_PUBLIC_EMAIL || "",
  linkedin: process.env.NEXT_PUBLIC_LINKEDIN || "",
};
export type Project = {
  slug: string;
  number: string;
  name: string;
  category: string;
  summary: string;
  stack: string[];
  accent: string;
  problem: string;
  solution: string;
  flow: string[];
  decisions: { title: string; body: string }[];
  limitations: string;
  live?: string;
  repo?: string;
};
export const projects: Project[] = [
  {
    slug: "ledgerbank",
    number: "01",
    name: "LedgerBank",
    category: "Financial systems / Backend",
    summary:
      "A simulated banking system built around atomic transfers, double-entry accounting and reliable event delivery.",
    stack: ["TypeScript", "NestJS", "Next.js", "Expo", "PostgreSQL", "Kafka"],
    accent: "mint",
    problem:
      "Financial transfers need consistent balances, protection against duplicate requests and reliable downstream events even when infrastructure fails.",
    solution:
      "A modular NestJS service owns the financial transaction. PostgreSQL commits balances, ledger postings and an outbox event together; Kafka distributes events to a deduplicating audit consumer.",
    flow: [
      "Next.js + Expo",
      "NestJS API",
      "PostgreSQL ledger + outbox",
      "Kafka",
      "Audit consumer",
    ],
    decisions: [
      {
        title: "Atomic money movement",
        body: "Use integer minor units, deterministic row locking and a single database transaction for both postings.",
      },
      {
        title: "Idempotency",
        body: "Serialize repeated request keys and reject reuse with a different payload.",
      },
      {
        title: "Reliable events",
        body: "Use a transactional outbox and at-least-once Kafka delivery with consumer deduplication.",
      },
    ],
    limitations:
      "Educational sandbox, not a regulated bank. No real payment rails; workspace-level demo accounts, not customer-level bank accounts. Full source application build and integration tests are not yet verified.",
    live: process.env.NEXT_PUBLIC_LEDGERBANK_LIVE,
    repo: process.env.NEXT_PUBLIC_LEDGERBANK_REPO,
  },
  {
    slug: "tenantflow",
    number: "02",
    name: "TenantFlow",
    category: "SaaS / Full stack",
    summary:
      "Multi-tenant business operations with organization isolation, role-based access and accountable approvals.",
    stack: ["TypeScript", "NestJS", "Next.js", "Expo", "PostgreSQL", "Redis"],
    accent: "blue",
    problem:
      "Organizations need shared infrastructure without exposing another tenant’s data, and approval processes need separation of duties.",
    solution:
      "A NestJS API provides tenant-scoped queries, authenticated workflows and atomic audit records. Web and mobile clients share the API, while Redis caches dashboard aggregates; BullMQ processes notification jobs.",
    flow: [
      "Next.js + Expo",
      "NestJS API",
      "Tenant-scoped PostgreSQL",
      "Redis + BullMQ",
    ],
    decisions: [
      {
        title: "Tenant isolation",
        body: "Derive tenant identity from verified JWT claims rather than trusting client-supplied organization IDs.",
      },
      {
        title: "Workflow integrity",
        body: "Use row locks, explicit status transitions and a reviewer distinct from the submitter.",
      },
      {
        title: "Shared contracts",
        body: "Provide one REST API for browser and mobile interfaces.",
      },
    ],
    limitations:
      "Subscriptions are simulated; documents are text-based; tenant isolation is application-enforced, not database RLS. Full TypeScript builds and integration tests are unverified.",
    live: process.env.NEXT_PUBLIC_TENANTFLOW_LIVE,
    repo: process.env.NEXT_PUBLIC_TENANTFLOW_REPO,
  },
  {
    slug: "docintel",
    number: "03",
    name: "DocIntel",
    category: "Applied AI / Retrieval",
    summary:
      "Document intelligence with tenant-scoped retrieval, source-backed answers and human review.",
    stack: [
      "TypeScript",
      "NestJS",
      "Next.js",
      "pgvector",
      "PostgreSQL",
      "LLM APIs",
    ],
    accent: "amber",
    problem:
      "Teams need to find relevant information in documents and review generated answers rather than relying on unsupported model outputs.",
    solution:
      "NestJS manages workspaces and records; an internal TypeScript service chunks text and generates embeddings. PostgreSQL with pgvector retrieves relevant chunks; optional OpenAI generation uses the retrieved context.",
    flow: [
      "Next.js workspace",
      "NestJS API",
      "TypeScript embeddings",
      "pgvector retrieval",
      "Answer + human review",
    ],
    decisions: [
      {
        title: "Retrieval before generation",
        body: "Retrieve workspace-scoped passages and retain source identifiers with each answer.",
      },
      {
        title: "Provider flexibility",
        body: "Support a deterministic lexical fallback without an API key and optional model embeddings and generation.",
      },
      {
        title: "Human review",
        body: "Store approval decisions and basic evaluation scores; never treat citations as guaranteed correctness.",
      },
    ],
    limitations:
      "Text ingestion only; no PDF/OCR or autonomous agents. The local mode is lexical and extractive, not generative AI. Full integration is unverified.",
    live: process.env.NEXT_PUBLIC_DOCINTEL_LIVE,
    repo: process.env.NEXT_PUBLIC_DOCINTEL_REPO,
  },
  {
    slug: "fleettrack",
    number: "04",
    name: "FleetTrack",
    category: "Logistics / Real-time systems",
    summary:
      "Dispatch and driver operations with GPS updates, spatial queries and offline event replay.",
    stack: [
      "TypeScript",
      "NestJS",
      "Next.js",
      "Expo",
      "PostGIS",
      "Redis",
      "Socket.IO",
    ],
    accent: "blue",
    problem:
      "Dispatch teams need current vehicle locations while drivers may have intermittent connections.",
    solution:
      "A tenant-scoped NestJS API persists location events in PostGIS. Redis pub/sub broadcasts location changes to authorized dispatcher sockets. The Expo app queues events locally and retries with stable IDs.",
    flow: [
      "Expo driver app",
      "NestJS API",
      "PostGIS history",
      "Redis pub/sub",
      "Next.js dispatch",
    ],
    decisions: [
      {
        title: "Stable event IDs",
        body: "Duplicate location submissions return the original record; conflicting payloads are rejected.",
      },
      {
        title: "Spatial queries",
        body: "PostGIS computes proximity in meters from each vehicle’s latest location.",
      },
      {
        title: "Live updates",
        body: "WebSocket events trigger a fresh read from the database; location history is the source of truth.",
      },
    ],
    limitations:
      "Foreground device location only, with explicit permission. No routing engine, turn-by-turn navigation, background tracking or commercial fleet integration. Full builds and runtime integration remain unverified.",
    live: process.env.NEXT_PUBLIC_FLEETTRACK_LIVE,
    repo: process.env.NEXT_PUBLIC_FLEETTRACK_REPO,
  },
];
export function safeLink(value?: string) {
  if (!value) return undefined;
  try {
    const u = new URL(value);
    if (
      u.protocol === "https:" ||
      (u.protocol === "http:" &&
        ["localhost", "127.0.0.1"].includes(u.hostname))
    )
      return u.href;
  } catch {}
  return undefined;
}
