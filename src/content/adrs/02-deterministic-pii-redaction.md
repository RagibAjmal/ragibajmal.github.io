---
id: "ADR-02"
title: "Deterministic C# PII Redaction vs. ML NER on CPU-Constrained Infrastructure"
summary: "Why compiled regex + Luhn validation beats heavy Python NLP models for predictable, low-latency enterprise proxies."
date: "2026-12"
status: "Accepted"
tags: ["C#", "PII", "Performance"]
---

## Context
Legacy enterprise databases frequently return raw emails, phone numbers, and payment identifiers in JSON payloads that must not leak to external LLM providers.

## Decision
Implement a zero-dependency C# scrubbing pipeline using source-generated regexes and checksum validation (e.g., Luhn for card numbers) rather than hosting a Python NER sidecar.

## Trade-Offs
- **Pros:** Sub-millisecond latency on CPU-only hardware, deterministic unit-test coverage, and zero GPU/container bloat.
- **Cons:** Does not catch unstructured free-text entities (like person names in notes) without an optional secondary pass.