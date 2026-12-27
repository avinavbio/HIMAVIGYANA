# HIMAVIGYĀNA — Knowledge Without Boundaries

A collaborative grand-strategy game about scientific discovery.

**Status:** Concept / pre-production · **Version:** 0.1.0

HIMAVIGYĀNA places six fictional, Indian-contextual research institutions in a shared world of scientific exploration. They have distinct expertise and may pursue different research priorities, but major campaigns require interdisciplinary collaboration to investigate real biological and biomedical challenges.

> Competition between ideas. Collaboration between scholars. Respect for knowledge.

## Six fictional research institutions

| Working name | Research specialisation |
|---|---|
| ANVIKSHA | Structural bioinformatics |
| SUTRIX | Protein engineering |
| MANOVIA | Neuroscience |
| TATTVARA | Systems biology |
| DRAVYA | Molecular biology and drug discovery |
| YANTRIKA | Computational bioinformatics |

Names are provisional creative working names, not official organisations, translations, endorsements or verified trademarks.

## Core gameplay
1. Select or lead an institution.
2. Explore a scientific challenge on the strategic map.
3. Allocate research capacity, compute and funding.
4. Investigate using methods grounded in real research.
5. Evaluate evidence, uncertainty and limitations.
6. Collaborate across institutions.
7. Unlock technologies and research capabilities.
8. Synthesize findings; an evidence-based unresolved result can be a valid outcome.

## Campaign challenges
Possible campaigns include biological complexity, neurodegeneration, protein homeostasis and aggregation, antimicrobial resistance, cancer evolution and metabolic dysregulation. Each campaign must have a defined scope and verified evidence map. Do not imply all six institutions or any real faculty member work on every topic.

## Project status
This repository currently contains the concept and pre-production documentation. A production game engine, backend, complete research corpus and polished game have **not** yet been implemented.

## Repository guide
- `docs/GAME_DESIGN_DOCUMENT.md` — pillars, gameplay loop and systems.
- `docs/TECHNICAL_ARCHITECTURE.md` — proposed architecture and stack.
- `docs/RESEARCH_AND_EVIDENCE_POLICY.md` — source verification and scientific integrity.
- `docs/CONTENT_DATA_SCHEMA.md` — proposed data structures.
- `docs/ART_AND_UI_GUIDE.md` — visual direction and screens.
- `docs/ROADMAP.md` — staged development plan.
- `docs/TEAM_ONBOARDING.md` — guide for new contributors.
- `docs/AI_COLLABORATION_GUIDE.md` — instructions for AI assistants.
- `docs/DECISIONS.md` — durable product decisions.
- `research/` — publication and scholar register templates.

## First milestone
Build a small vertical slice: one Biological Complexity campaign, six institution profiles, a compact strategic map, one evidence-backed mission per institution, a shared alliance objective, a basic technology tree and local save/load.

## Principles
- Scientific accuracy over dramatic storytelling.
- Real academics are represented respectfully; they are not combat units or villains.
- Coauthorship does not establish PhD supervision.
- Computational predictions are not experimental or clinical validation.
- Every research mission needs traceable sources and limitations.
- Do not invent papers, affiliations, researcher relationships or scientific results.

## Contributing
Read [CONTRIBUTING.md](CONTRIBUTING.md) and [docs/TEAM_ONBOARDING.md](docs/TEAM_ONBOARDING.md) before contributing. Research content requires verification under the evidence policy.


## Cross-device and player pathways

The game is planned for **phones, tablets and laptops/desktops**. The interface should be responsive and touch-first where appropriate, with the same campaign account and save available across devices once cloud saves are implemented. The initial prototype should work in a mobile browser as well as on desktop; native apps are not required for the first release.

Players may join through distinct, respectful pathways:
- MSc Year 1
- MSc Year 2
- MSc Year 3 / integrated or equivalent postgraduate stage (final label to be configurable by institution)
- PhD researcher
- Faculty / Professor
- Researcher or student from another institution
- Independent researcher / guest

These are **player pathways**, not a ranking of human worth or scientific ability. The game should adapt onboarding, recommended missions and learning support to the selected pathway while keeping shared campaign objectives accessible to everyone. A player pathway is separate from institutional affiliation. See [Player Pathways and Cross-Device Design](docs/PLAYER_PATHWAYS_AND_CROSS_DEVICE.md).

## Run the prototype locally

The initial responsive player-profile prototype is scaffolded with Vite, React and TypeScript.

```bash
npm install
npm run dev
```

Use the local URL printed by Vite. To verify a production build:

```bash
npm run build
npm run preview
```

The current demo profile is stored in the browser on the current device only. Authentication, cloud sync, cross-device saves and multiplayer are planned—not implemented.
