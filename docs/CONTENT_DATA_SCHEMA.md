# Content Data Schema (Draft)

The following JSON examples are illustrative. Convert to JSON Schema or TypeScript types during implementation.

## Institution
```json
{
  "id": "anviksha",
  "name": "ANVIKSHA",
  "displayName": "ANVIKSHA Institute",
  "specialisation": ["structural_bioinformatics"],
  "description": "Fictional research institution.",
  "startingCapabilities": ["structure_analysis"],
  "visual": {"primaryColor": "#234A70", "secondaryColor": "#D5B36A", "emblemAsset": null},
  "fictional": true,
  "status": "provisional"
}
```

## Publication
```json
{
  "id": "publication-example-001",
  "title": "Exact publication title",
  "authors": ["Author One", "Author Two"],
  "journalOrRepository": "Journal or repository",
  "publicationDate": "2026-01-01",
  "doi": "10.xxxx/example",
  "url": "https://doi.org/10.xxxx/example",
  "articleType": "research_article",
  "peerReviewStatus": "peer_reviewed",
  "affiliations": [],
  "verificationStatus": "unverified"
}
```

## Mission
```json
{
  "id": "mission-example-001",
  "title": "Evaluate a scientific hypothesis",
  "challengeId": "biological-complexity",
  "institutionId": "anviksha",
  "publicationIds": ["publication-example-001"],
  "researchQuestion": "What question is being investigated?",
  "playerTask": "Interpret evidence and choose a defensible next step.",
  "methods": ["structure_analysis"],
  "reportedFindings": [],
  "limitations": [],
  "verificationStatus": "unverified"
}
```

## Campaign save
```json
{
  "saveVersion": 1,
  "campaignId": "biological-complexity",
  "turn": 1,
  "playerInstitutionId": "tattvara",
  "resources": {"researchCapacity": 5, "compute": 3, "funding": 10, "evidence": 0, "reputation": 0, "collaborationCapital": 0},
  "unlockedTechnologies": [],
  "alliances": [],
  "completedMissions": [],
  "eventLog": []
}
```

## Validation
IDs are stable and unique; dates use ISO 8601; missing data remains null/empty; verification status is mandatory; fictional content is marked fictional; factual claims link to sources.
