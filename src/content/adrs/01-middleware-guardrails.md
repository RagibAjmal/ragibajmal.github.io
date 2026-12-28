---
id: "ADR-01"
title: "Why Guardrails Belong in a .NET Middleware Proxy, Not the LLM Prompt"
summary: "Comparing deterministic network-layer enforcement against prompt-level instructions for RBAC, rate limits, and cost caps."
date: "2026-12"
status: "Accepted"
tags: [".NET", "Security", "Architecture"]
---

## Context
Enterprise teams connecting AI agents to internal REST/SQL APIs often start by placing security rules in the system prompt ("Never call `/refunds` unless the user is an Admin").

## Decision
Enforce RBAC, rate limiting, and token/cost budgets inside a deterministic **ASP.NET Core middleware proxy** sitting between the agent and legacy APIs.

## Trade-Offs
- **Pros:** Immune to prompt injection, auditable with structured logs, and enforces hard cost stops before upstream calls execute.
- **Cons:** Adds an extra network hop (~5–15ms) and requires maintaining route-to-role policy mappings.