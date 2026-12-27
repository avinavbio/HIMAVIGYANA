# Game Design Document

**HIMAVIGYĀNA — Knowledge Without Boundaries**  
Version 0.1.0 · Concept baseline

## High concept
A collaborative grand-strategy game in which six fictional research institutions investigate complex biological challenges. The strategic conflict is intellectual: prioritising questions, building capabilities, evaluating evidence and coordinating research.

## Design pillars
1. Scientific integrity and traceable sources.
2. Interdisciplinary cooperation.
3. Respectful representation of real academics.
4. Meaningful strategic choices.
5. Readable complexity and accessible UX.
6. Replayability through different research paths.

## Player role
The player is a research director or alliance coordinator, not a military commander.

## Institutions
- **ANVIKSHA:** structural bioinformatics — structure interpretation and binding-site analysis.
- **SUTRIX:** protein engineering — protein design, expression and optimisation.
- **MANOVIA:** neuroscience — neural systems and neurobiology.
- **TATTVARA:** systems biology — pathways, networks and integrated models.
- **DRAVYA:** molecular biology and drug discovery — molecular mechanisms and candidate evaluation.
- **YANTRIKA:** computational bioinformatics — data integration, machine learning and prediction.

These are game abstractions, not claims that any real group exclusively owns a method.

## Core loop
Observe challenge → prioritise a question → allocate teams/resources → investigate → evaluate evidence → collaborate → unlock capabilities → synthesise findings.

## Strategic resources
- Research Capacity
- Compute
- Funding
- Evidence
- Reputation
- Collaboration Capital

Do not use citation count as a proxy for truth or quality.

## Research territories
Territories represent capability areas or infrastructure, not ownership of knowledge: structural analysis, protein design, neural systems, molecular mechanisms, omics integration, network modelling and translational validation.

## Technology tree
Potential branches: sequence analysis, structural modelling, docking, molecular dynamics, protein engineering, transcriptomics, network biology, machine learning, causal inference, experimental validation and reproducibility.

## Diplomacy
Institutions can share datasets, co-develop methods, exchange compute, form joint programmes and peer-review findings. Collaboration agreements should address attribution, data rights and publication expectations.

## Missions
Missions should teach scientific reasoning rather than trivia. Ask players to assess controls, compare methods, interpret limitations, choose validation steps or integrate evidence. Each mission needs paper metadata, source links, reported findings and limitations.

## Outcomes
Evaluate evidence strength, reproducibility, interdisciplinary integration, methodological fit and responsible interpretation. A campaign may conclude that evidence is insufficient; that can be a scientifically successful outcome.

## Tone and visual direction
Modern Indian scientific identity with international presentation. Contemporary research campuses, subtle Himalayan geography and restrained design references. Avoid caricature, misuse of sacred symbols and militarised portraits of real people.

## Accessibility
Keyboard navigation, scalable text, colour-blind-safe indicators, captions/alt text, reduced motion and future Hindi localisation.

## Non-goals
No real-world warfare simulation; no ranking real teachers by personal worth; no clinical advice; no claim of treatment efficacy from in-silico predictions.


## 13. Player pathways and participation

The game supports MSc Year 1, MSc Year 2, MSc Year 3/equivalent, PhD researcher, faculty/professor, student or researcher from another institution, and independent/guest pathways. These tailor onboarding, terminology, recommended missions, optional hints and progression goals. They must not create a hierarchy of intelligence, authority or scientific worth. Outcomes depend on decisions, evidence and collaboration.

A player may choose a learning pathway separately from institutional affiliation or in-game institution. A PhD researcher from another university can join a cross-institution team without claiming a CUHP affiliation. Allow a guest/independent route. MSc year labels must be configurable because programme structures differ.

## 14. Cross-device experience

Target phone, tablet and laptop/desktop browsers from the beginning:
- Phone: compact map, bottom navigation, concise panels and one-handed actions.
- Tablet: expanded map and side panels; support portrait and landscape.
- Laptop/desktop: full strategic map, persistent sidebars and keyboard shortcuts.
- Avoid hover-only interactions; all essential actions must work with touch and keyboard.
- Provide accessible text sizes, contrast, reduced motion and screen-reader labels.

The first milestone should be a responsive web app. PWA installability and offline play can be evaluated after the core prototype. Native mobile apps are a later option, not a launch dependency.

## 15. Shared accounts and multiplayer

Design the data model for a player to access the same campaign on multiple devices. Cloud sync, authentication and cooperative multiplayer are later implementation phases; do not imply they exist until built and tested.

Potential modes: solo campaign with AI institutions; cooperative alliance with players from different institutions; classroom/cohort season; research-group campaign; open inter-institution challenge. Include invite codes, clear host permissions and contribution logs. Private cohort spaces should be invite-only. Do not expose academic status or personal profile publicly by default.
