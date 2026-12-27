# Technical Architecture

**Status:** Proposed; not yet locked.

## Prototype recommendation
A web-first prototype is recommended for rapid iteration and easy collaboration.

| Layer | Candidate | Purpose |
|---|---|---|
| Client | TypeScript + React | UI |
| Build | Vite | Development/build |
| Styling | CSS modules or Tailwind | Design system |
| Map | SVG initially; Canvas/WebGL later | Interactive territories |
| State | Zustand or Redux Toolkit | Testable campaign state |
| Local persistence | IndexedDB | Local saves |
| Backend later | Supabase or equivalent | Auth, cloud saves, shared campaigns |
| Database | PostgreSQL | Research metadata |
| Tests | Vitest + Playwright | Unit and end-to-end |

This is a recommendation only. Confirm target platform, hosting, privacy and maintenance before committing.

## Logical modules
Presentation: menu, map, institution dashboard, mission viewer, technology tree, alliance council, paper codex.

Application: campaign manager, turn resolver, resource manager, mission evaluator, collaboration manager, save/load.

Domain: institution, researcher, publication, campaign, mission, technology, territory, evidence record.

Infrastructure: local save adapter, database adapter, DOI/source resolver.

## Data separation
Keep fictional game definitions, public research metadata and player campaign saves logically separate. Store only necessary public professional information. Avoid private personal data.

## Turn processing
Validate command → check costs → apply action → resolve events → update state → write event log → persist save. Use versioned save schemas and safe migrations.

## Security
Never commit API keys or passwords. Use environment variables and a committed `.env.example`. Apply least privilege, validate imports and keep analytics opt-in.

## Testing
Test turn/resource rules, content schemas, save/load, migrations, source links and a full end-to-end campaign.

## Decisions still required
Browser-only or native; solo or multiplayer; local/cloud save; account model; metadata providers/licences; supported devices and minimum hardware.


## 11. Cross-device product requirements

The first client should be responsive web software, tested on Android/iOS phone-sized viewports, tablets and laptop/desktop browsers. Use progressive enhancement and avoid relying on hover, large-screen-only layouts or precision mouse input.

Define responsive breakpoints in the design system. Test portrait and landscape tablet modes. Keep mission content, game rules and campaign state independent of screen layout. A PWA can later provide installability and selected offline capabilities. Do not promise full offline multiplayer or background sync until implemented and tested.

## 12. Identity, player pathway and affiliation model

Keep these concepts separate:
- Player pathway: MSc Year 1, MSc Year 2, MSc Year 3/equivalent, PhD, faculty, external institution, independent/guest.
- Affiliation type: CUHP, another institution, independent, undisclosed.
- In-game institution: selected fictional institution, if any.
- Real-world affiliation: optional, user-entered and private by default.
- Role: permissions such as player, team moderator or campaign host.

Do not use student/faculty category as a privilege ladder. Use it for onboarding and recommended content only. Allow pathway changes. Avoid collecting real-world academic details unless necessary.

## 13. Multiplayer and sync architecture

Plan for account identity and device-independent campaign IDs; server-authoritative shared state for multiplayer; per-player contribution logs; role-based access; conflict handling and versioned saves; private cohort spaces and public opt-in events; notification preferences and data export/deletion.

Cloud saves and multiplayer are not implemented yet; they require later security, privacy and hosting review.
