---
project_id: "06"
canonical_name: SURBABEL
locale: en
route: "/work?project=06"
content_status: draft
updated_at: 2026-12-04
format: Unity MR transmedia narrative game
project_status: MR game completed, with the AR—VR—AR experience loop substantially implemented and formally exhibited
role:
  - Team lead and game designer
  - Worldbuilding, characters, mechanics, and interaction logic
  - System, level, and narrative design
  - NPC dialogue trees and part of the dynamic-follow system
  - AI video creation and cross-functional coordination
deliverables:
  - Unity MR game
  - Three narrative spaces and a cross-time experience loop
  - NPC dialogue and behaviour systems
  - AIGC environmental narrative films
  - Exhibition and transmedia materials
source_documents:
  - knowledge/public/projects/06-surbabel/overview.md
  - knowledge/public/projects/06-surbabel/02-research-and-design-decisions.md
  - knowledge/public/projects/06-surbabel/03-world-and-gameplay.md
  - knowledge/public/projects/06-surbabel/04-technical-implementation.md
  - knowledge/public/projects/06-surbabel/05-aigc-and-production.md
---

# SURBABEL

## Hero Summary

SURBABEL is a transmedia MR narrative game developed in Unity. Players enter a solarpunk civilisation that has removed emotion in pursuit of efficiency, using bodily action, spatial transitions, and an NPC companion to take part in a decision about reason, feeling, and collective renewal.

## Project Facts

- **Format:** Unity MR transmedia narrative game
- **Period:** 2024–2025
- **Status:** Completed and formally exhibited
- **My role:** Team lead, game designer, interaction logic, and selected system implementation
- **Core experience:** An AR → VR → AR transition loop

## 01 — Bringing the player’s own body into the story

The project developed from a 2024 course project into my undergraduate graduation work. Its final world imagines a solarpunk civilisation that removed irrational qualities for the sake of efficient energy, only to lose its capacity for action and lived experience. META, an AI character within that world, invites a player from another time to enter.

I served as team lead and game designer, shaping the world, characters, mechanics, level flow, and interaction logic. The player no longer performs a predefined role. Their real identity, the headset, the physical room, and the act of accepting META’s invitation all become part of the fiction.

## 02 — Letting space and action carry the narrative

The experience moves through a physical exhibition, the Flower Staircase, the Quantum Garden, the Sea of Stagnation, and a return to reality. Players examine documents, wear a virtual bracelet, cross a portal, collect emotional modules through plant and sound interactions, and finally choose whether to awaken the civilisation.

The bracelet acts as a story object, progress indicator, and condition for transition. Portal preview, contact, tunnel movement, and landing feedback form one continuous event, making the spatial shift part of the narrative rather than a visual cut. Letters, identity cards, film, and exhibition objects extend the same world across media.

## 03 — Carrying game-design logic into the engine

I built dialogue trees in VIDE and part of the character-follow logic in Blaze AI. Player events trigger different dialogue, waiting, navigation, guidance, and animation states. The systems distinguish correct actions, mistakes, repeated failure, and final choices. They are rule-based dialogue and behaviour systems, not runtime large-language-model agents.

I also worked on character rigging and animation, the tunnel model and basic materials, particles, Timeline sequences, and character voice production. Meta SDK, Passthrough, Stencil, and Shader Graph belong to the team’s technical implementation and are not presented as my sole work.

## 04 — Completing the loop through cross-functional work

I coordinated planning, technical art, and programming, using level requirement sheets to connect props, player actions, NPC behaviour, program conditions, and narrative feedback. AIGC films within the Flower Staircase communicated the civilisation’s history and visual language, with tools selected by shot requirements and footage unified in editing.

The team substantially completed the AR—VR—AR loop and formally exhibited the work. Some planned features were reduced because of the schedule, project scale, and the team’s first MR development process; unverified release claims or metrics are not added.

## Outcome & Boundary

SURBABEL delivered a Unity MR game, transmedia narrative materials, NPC systems, AIGC films, and an exhibition. Public copy distinguishes my implementation from team technology and does not describe the fictional AI character META as an LLM-powered agent.

## Source Mapping

- Evolution, role, and outcomes: `overview.md`
- Research and decisions: `02-research-and-design-decisions.md`
- World, flow, and mechanics: `03-world-and-gameplay.md`
- Personal and team implementation: `04-technical-implementation.md`
- AIGC and team collaboration: `05-aigc-and-production.md`
