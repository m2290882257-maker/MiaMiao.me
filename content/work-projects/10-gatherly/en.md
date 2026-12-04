---
project_id: "10"
canonical_name: Gatherly
locale: en
route: "/work?project=10"
content_status: draft
updated_at: 2026-12-04
format: Personal AI-assisted visual inspiration workspace
project_status: Used as a daily Windows application and still evolving; not released as a public commercial product
role:
  - Needs discovery and product planning
  - Interaction and visual design
  - Technical trade-off decisions
  - Manual QA and final acceptance
collaboration: Codex primarily handled technical planning, engineering implementation, automated checks, fixes, and engineering documentation
deliverables:
  - Windows Electron application
  - Day Canvas infinite workspace
  - Media capture and local persistence
  - AI visual-keyword review workflow
  - Search, time navigation, import/export, and backup recovery
source_documents:
  - knowledge/public/projects/10-gatherly/10-gatherly.md
  - knowledge/public/projects/10-gatherly/gatherly-engineering-cases.md
---

# Gatherly

## Hero Summary

Gatherly is a private visual inspiration workspace built around a real creative routine. It brings images, notes, and aesthetic keywords back into one explorable canvas, using AI to help organise the material without deciding what deserves to stay.

## Project Facts

- **Format:** Personal AI-assisted visual inspiration workspace
- **Status:** Used daily on Windows and still evolving
- **My role:** Needs discovery, product planning, interaction and visual design, technical trade-offs, manual QA, and final acceptance
- **Collaboration:** Codex primarily handled engineering planning and implementation; I owned product direction, priorities, and final decisions
- **Core stack:** Electron, HTML/CSS/JavaScript, Node.js, and SQLite

## 01 — From collecting images to building a visual language

Gatherly began with a specific problem: visual references kept accumulating, but collecting them did not make them easier to reuse. Images remained scattered across platforms, while the words that described why they mattered were easily lost.

I wanted the product to feel like a quiet, private workspace before anything else. In the Day Canvas, images, Quick Notes, and keywords gather through time and space. Panning, zooming, and dragging remain direct, without being interrupted by save messages or AI tasks. Time navigation, local search, import and export, and backup recovery all serve the same goal: once inspiration enters the workspace, it should remain findable and useful.

## 02 — AI proposes; the user decides

Gatherly uses AI to suggest visual keywords, but model output never becomes knowledge automatically. Responses are validated, deduplicated, and limited before entering an Accept, Pin, or Dismiss review flow. Only keywords that have been approved or pinned and successfully persisted are added to the search index.

External AI is disabled by default. When enabled, it receives working images and limited text context. A failed AI request remains isolated to that task, leaving the core canvas available. The aim is not to let a model define my taste, but to place uncertain output inside a workflow where it can be inspected, corrected, or rejected.

## 03 — Making “visible” mean “safely stored”

A visual workspace can create a misleading sense of completion: once an image appears on the canvas, it feels saved. Gatherly separates those states. Media passes through a Durable Media pipeline that verifies the file format, deduplicates content with SHA-256, stores the original locally, and creates working and thumbnail versions. Failures, interruptions, and repairs remain explicit states.

Canvas changes stay responsive first, then move through structured mutations, revision acknowledgements, atomic writes, and recovery mechanisms. JSON snapshots hold the authoritative canvas state, while SQLite supports search and recovery. Reliability and failure handling become part of the product experience rather than invisible engineering details.

## 04 — Making AI-assisted development controllable

I used ongoing conversations with AI to clarify needs, define scope, and examine technical choices. Complex features were not handed to Codex as one large request. Product requirements, information architecture, and interaction flows established the intent first; the work was then divided into vertical slices that could be reviewed independently.

Codex primarily handled technical planning, code implementation, automated checks, and fixes. I was responsible for product trade-offs, priorities, manual QA, and final acceptance. Gatherly is both a tool I use and an ongoing practice in keeping design judgement, engineering constraints, and AI collaboration aligned.

## Outcome & Boundary

Gatherly is in daily use as a Windows Electron application. It supports canvas organisation, media capture, Quick Notes, AI keyword review, time navigation, local search, import and export, and backup recovery. It remains an evolving personal product and is not presented as a publicly released or commercially launched service.

## Source Mapping

- Product definition, personal role, features, and current status: `10-gatherly.md`
- Media reliability and capture lifecycle: `gatherly-engineering-cases.md`, Case 01
- Autosave and recovery: `gatherly-engineering-cases.md`, Case 02
- AI review and user control: `gatherly-engineering-cases.md`, Case 03
- Canvas performance and design trade-offs: `gatherly-engineering-cases.md`, Case 04
- Codex collaboration and acceptance: `gatherly-engineering-cases.md`, Case 05
