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
