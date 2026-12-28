// src/data/caseStudies.ts
export interface CaseStudy {
  id: string;
  tag: string;
  title: string;
  problem: string;
  metrics: string[];
  loomUrl: string | null;       // Paste Loom embed URL later (e.g., https://www.loom.com/embed/...)
  diagramPath: string | null;   // Drop PNG/SVG in /public/diagrams/ later
  githubUrl: string;
  docsUrl: string;
  docsLabel: string;
}

export const caseStudies: CaseStudy[] = [
  {
    id: "fde-ops-copilot",
    tag: "Applied AI / Agentic Systems",
    title: "fde-ops-copilot",
    problem:
      "Operations teams waste hours correlating scattered runbooks, incident logs, and internal alerts—while standard LLM wrappers hallucinate or leak restricted data across user roles.",
    metrics: [
      "RBAC-Enforced RAG",
      "Hybrid Search + Reranking",
      "LangGraph + MCP Tools",
    ],
    loomUrl: null,
    diagramPath: null,
    githubUrl: "https://github.com/yourusername/fde-ops-copilot",
    docsUrl: "#adrs",
    docsLabel: "Architecture & Evals",
  },
  {
    id: "enterprise-bridge",
    tag: ".NET / Azure / Security",
    title: "Enterprise Bridge: AI Guardrail Proxy",
    problem:
      "Enterprises want to connect AI agents to legacy REST/SQL backends, but cannot risk unredacted PII leaving the network, runaway token costs, or unauthorized write actions.",
    metrics: [
      "< 15ms Proxy Overhead",
      "5 Enforced Guardrails",
      "Bicep IaC on Azure",
    ],
    loomUrl: null,
    diagramPath: null,
    githubUrl: "https://github.com/yourusername/enterprise-ai-guardrail-proxy",
    docsUrl: "#adrs",
    docsLabel: "API Docs & Demo",
  },
];