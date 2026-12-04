---
project_id: "07"
canonical_name: Gait Planet
locale: en
route: "/work?project=07"
content_status: draft
updated_at: 2026-12-04
format: Smart gait-health product and system for young users
project_status: University research and prototype project; completed a machine-learning model, hardware feedback prototype, and high-fidelity app design
role:
  - Technical and interaction concept development
  - Product planning
  - Participation in user research
deliverables:
  - Smart footwear concept
  - Three-point plantar-pressure feedback prototype
  - Gait-recognition machine-learning model
  - App information architecture and high-fidelity interface
source_documents:
  - knowledge/public/projects/07-gait-planet/overview.md
  - knowledge/public/projects/07-gait-planet/03-user-research.md
  - knowledge/public/projects/07-gait-planet/04-product-decisions.md
  - knowledge/public/projects/07-gait-planet/05-technical-architecture.md
  - knowledge/public/projects/07-gait-planet/07-product-case-library.md
---

# Gait Planet

## Hero Summary

Gait Planet is a smart-footwear and companion-app concept for adolescent gait health. It translates easily overlooked walking habits into measurable plantar signals, understandable feedback, and actions that can support continued practice.

## Project Facts

- **Format:** Smart wearable and AIoT product system
- **Status:** University research and prototype project
- **My role:** Technical and interaction concept development, product planning, and participation in user research
- **Research:** 147 questionnaires, 20 behavioural observations, and 10 interviews
- **Deliverables:** Machine-learning model, hardware feedback prototype, and high-fidelity app design

## 01 — Turning “poor posture” into a designable problem

Gait is a long-formed bodily habit, and a person’s self-perception may not match observed behaviour. The team combined questionnaires, natural walking observation, and interviews to understand awareness, behaviour, motivation, and acceptable feedback. I helped translate the findings into a product journey: recognise a state, receive feedback, take action, and continue training.

The research also revealed a conflict. Users wanted timely feedback without attracting attention in work or public settings. The concept therefore uses context modes to vary when and how reminders appear, instead of treating intervention as an always-on feature.

## 02 — Translating behaviour into measurable signals

“Improve gait” is too abstract to implement directly. Forefoot-first landing can be expressed as the timing of plantar pressure, left-right balance as synchronised pressure sequences, and foot orientation as a combination of direction and motion data. The team prioritised three sensing points at the heel and inner and outer forefoot to test the core feedback mechanism.

The hardware prototype used pressure sensors, an ESP32-S3, and LED feedback. The wider product concept also considered motion data, vibration, and wireless communication. The team completed a gait-recognition machine-learning model; its training data remains confidential.

## 03 — Dividing responsibilities by task timing

The shoe handles sensing, recognition, and immediate feedback. The app explains data, supports guided training, manages the device, and records longer-term patterns. The division follows response time, attention cost, and information complexity: immediate judgements stay local, while richer explanations remain available when users choose to review them.

The app is therefore more than a dashboard. It extends a single alert into understanding, action, and reflection. The project made soft-hardware collaboration concrete as a flow of sensing, judgement, feedback, and continued use.

## 04 — Testing the critical mechanism first

The complete system would involve footwear, sensors, communication, feedback, a model, and an app. The prototype did not attempt to prove everything at once. It focused on whether plantar pressure could trigger perceivable feedback, while high-fidelity interfaces communicated the intended training and record-keeping experience.

Gait Planet remains a research and prototype project. It is not presented as medically validated, manufactured, or commercially deployed.

## Outcome & Boundary

The project produced a gait-recognition model, a three-point pressure feedback prototype, a smart-footwear concept, and a high-fidelity companion app. Public copy excludes confidential training data and does not describe the concept as a diagnostic product.

## Source Mapping

- Project definition, role, and outcomes: `overview.md`
- Research evidence: `03-user-research.md`
- Product decisions and device responsibilities: `04-product-decisions.md`
- Prototype and technical boundaries: `05-technical-architecture.md`
- Case structure: `07-product-case-library.md`
