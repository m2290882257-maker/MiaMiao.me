---
project_id: "11"
canonical_name: Mist Canvas
locale: en
route: "/work?project=11"
content_status: draft
updated_at: 2026-12-04
format: Browser-based creative coding and interactive artwork
project_status: Interactive work completed; no commercial release, user-scale, or measured performance claims
role:
  - Creative direction and requirements
  - Visual judgement and reference review
  - Experience boundaries and interaction requirements
  - Collaborative development and final acceptance
deliverables:
  - Interactive mist-drawing canvas
  - WebGL rain and refraction effect
  - Local background gallery
  - History snapshots and image export
source_documents:
  - knowledge/public/projects/11-mist-canvas/overview.md
  - knowledge/public/projects/11-mist-canvas/mist-canvas-engineering-cases.md
  - knowledge/public/projects/11-mist-canvas/aesthetic-preferences.md
  - knowledge/public/projects/11-mist-canvas/collaboration-playbook.md
---

# Mist Canvas

## Hero Summary

Mist Canvas turns the childhood memory of drawing on a fogged window into a browser-based interaction. Mist, rain, wiped marks, and the view beyond the glass share one canvas, allowing each touch to leave a temporary, private trace.

## Project Facts

- **Format:** Creative Coding / Interactive Art
- **Status:** Interactive work completed
- **My role:** Creative direction, requirements, visual judgement, experience boundaries, and acceptance
- **Technology:** React, TypeScript, Canvas 2D, WebGL, and Web Audio
- **Deliverables:** Interactive canvas, rain system, local gallery, history, and image export

## 01 — Building interaction from sensory memory

The work begins with a familiar physical experience: a finger clears mist from a car window, briefly revealing the light outside while leaving a personal line behind. It is not intended as a generic drawing board. The obstruction of mist, the material quality of water, and the act of wiping carry the memory.

I led the creative direction, requirements, and visual judgement, with one firm boundary: new rain features could not damage the original drawing experience. Rain is off by default, its controls appear only when enabled, and the addition must preserve drawing, history, background selection, and export.

## 02 — Using a composite canvas to protect different materials

The final experience combines a sharp background, mist, drawing overlays, a WebGL rain layer, and window frames. Canvas 2D preserves drawing and snapshots, while WebGL handles per-pixel refraction and highlights. Export recomposes the layers in the correct order, allowing rain to evolve without replacing the core drawing system.

Rounded droplets, background refraction, dark edges, and highlights became the visual baseline. When an early version produced white particles and needle-like trails, I identified the gap and asked to remove unrelated lightning, camera zoom, and global lighting effects. The graphics implementation came through collaborative development and is not presented as my independent algorithm work.

## 03 — Turning parameters and states into understandable behaviour

Rain frequency and sliding speed were initially tied to the same time value. Separate time integrators later allowed one to change without unexpectedly altering the other. Disabling rain stops the animation loop, transparent areas preserve the original background, and a basic fallback remains available when WebGL is unavailable.

The work also includes seven brushes, rain controls, window settings, preset and uploaded backgrounds, canvas ratios, twenty-step history, and image export. The page does not treat the feature count as the achievement; the value is how the functions remain organised around one sensory core.

## 04 — Letting private material return, or leave

The gallery accepts click and drag uploads, compresses images, and stores them locally in the browser. Users can revisit a background or remove it after confirmation; deleting the active image safely returns the canvas to a default. First-use guidance recedes after interaction instead of occupying the creative space permanently.

The project also established a practical collaboration method: set the visual reference and protected boundaries first, then separate reproducible symptoms, local implementation, and experience review. A successful build is not completion; resize, export, toggles, fallbacks, and reference quality require their own checks.

## Outcome & Boundary

Mist Canvas is a completed browser interaction whose core graphics run locally without remote AI. Public copy does not claim that I independently wrote all code, nor does it add commercial-release, user-count, algorithm-originality, or measured-frame-rate claims.

## Source Mapping

- Definition, features, and contribution boundaries: `overview.md`
- Graphics and product cases: `mist-canvas-engineering-cases.md`
- Sensory memory and aesthetic context: `aesthetic-preferences.md`
- Collaborative development method: `collaboration-playbook.md`
