# Player Pathways and Cross-Device Design

## Purpose
HIMAVIGYĀNA should welcome learners and researchers at different career stages and support play on phones, tablets and laptops. Player categories tailor the experience; they must never rank a person's intelligence, value or right to participate.

## 1. Player pathways

| Pathway | Suggested onboarding | Example mission support |
|---|---|---|
| MSc Year 1 | Foundations and guided exploration | Glossary, concept refreshers, step-by-step hints |
| MSc Year 2 | Applied methods and interpretation | Method comparison, data interpretation |
| MSc Year 3 / equivalent | Independent project thinking | Study design, limitations and synthesis |
| PhD researcher | Advanced research planning | Critical appraisal, reproducibility, interdisciplinary design |
| Faculty / Professor | Mentorship and campaign leadership | Team mentoring, review, challenge authoring |
| Other institution | Cross-institution participation | Institution-neutral onboarding and collaboration |
| Independent researcher / guest | Open learning route | Guided introduction and public campaigns |

The exact postgraduate year labels must be configurable because programmes differ across universities and countries. Do not assume every institution has an MSc Year 3.

## 2. Keep three selections separate

At onboarding, ask separately:
1. Player pathway: learning/research stage.
2. Affiliation: CUHP, another institution, independent, or prefer not to say.
3. In-game institution: one of the six fictional institutions, or a neutral/guest participant option.

A player from another university must be able to join a mixed team without claiming a CUHP affiliation. Real university affiliation must not be mandatory.

## 3. Fair participation
- No automatic score multiplier for PhD or faculty status.
- Different pathways may receive different tutorials, hints and suggested missions.
- Shared campaigns should include tasks at different levels of depth.
- Credit contributions based on in-game work and evidence quality, not academic title.
- Allow players to change pathway or hide their profile category.
- Faculty may mentor or review, but must not automatically control every team.

## 4. Game modes

### Solo research campaign
One player leads an institution; other institutions are AI-controlled.

### Cooperative alliance
Players from different institutions jointly contribute to a common scientific challenge.

### MSc cohort season
A class or cohort can play a time-bounded campaign with team-based objectives and private access.

### PhD and research group campaign
A research group can create a private campaign with advanced evidence review and collaborative missions.

### Open inter-institution challenge
Players from different universities and independent backgrounds form mixed teams. Public participation is opt-in.

## 5. Cross-device requirements

| Device | Main experience |
|---|---|
| Phone | Compact map, bottom navigation, stacked panels, large touch targets |
| Tablet | Expanded map, side panels, portrait and landscape support |
| Laptop/desktop | Full map, persistent sidebars, keyboard shortcuts |

All devices should access the same campaign identity and save once cloud sync is implemented. The first release should be a responsive web app. A PWA can be considered later; native apps are not required for the first prototype.

Interaction rules:
- No essential hover-only controls.
- Map selection supports touch, mouse and keyboard.
- Text remains readable without pinch-zoom.
- Respect reduced-motion settings.
- Provide accessible labels and focus states.
- Preserve state when the device rotates or viewport changes.

## 6. Privacy and safety
- Academic pathway and real-world affiliation are private by default.
- Do not display student status publicly without explicit opt-in.
- Collect only minimum necessary data.
- Provide profile visibility controls.
- Cohort spaces are invite-only unless deliberately made public.
- Plan for account export and deletion.
- Never imply official university endorsement without permission.

## 7. Acceptance criteria for first responsive prototype
- Main menu and one campaign are usable on a phone viewport.
- Institution and mission screens work on tablet and laptop.
- Core actions work with touch and keyboard.
- Player pathway selection changes onboarding content, not scoring fairness.
- External-institution and independent players can enter without false affiliation.
- Layout survives portrait/landscape changes without losing campaign state.

## 8. Not yet implemented
Responsive production UI, accounts, cloud sync, multiplayer, cohort spaces and notifications are planned requirements—not current features. Implement and test them before advertising availability.
