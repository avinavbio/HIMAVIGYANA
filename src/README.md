# Source Code

The application has not yet been scaffolded. This directory is reserved for the first implementation.

Suggested modules:
- app/ — routes and application shell
- components/ — reusable UI
- features/map/ — strategic map
- features/institutions/ — institution profiles
- features/missions/ — mission briefing and resolution
- features/technology/ — technology tree
- features/campaign/ — turns and campaign state
- domain/ — types and rules
- data/ — fictional definitions and validated research records
- persistence/ — save/load
- tests/ — unit and integration tests

Never commit secrets or private researcher data.
# Source Code

The first UI slice is scaffolded with Vite, React and TypeScript.

## Run locally
```bash
npm install
npm run dev
```

Open the local Vite URL in a browser. To create a production build:
```bash
npm run build
npm run preview
```

## Current screen
Responsive three-step player profile setup:
1. Display name (optional; nickname allowed).
2. Player pathway (MSc 1/2/3-equivalent, PhD, faculty, external institution, independent/guest).
3. Affiliation and fictional in-game research house.

The demo saves profile data to browser localStorage on the current device only. It does not provide authentication, cloud sync, cross-device saves or multiplayer. Do not enter sensitive personal data. This is a prototype, not a production account system.
