# High‑Level Design (HLD) — Guidelines

## Purpose
Define **architecture and boundaries**: what components/services participate and how they interact.

## Required Sections
1. **Scope & Boundaries**
2. **Components/Modules** involved
3. **Data Flow** (request → processing → response)
4. **Integration Points** (APIs, storage, auth)
5. **Dependencies** (internal/external)
6. **Non‑Functional Requirements** (perf, security)

## Quality Bar
- Clear enough to estimate effort and identify dependencies.
- No file‑level detail here (that’s LLD).

## Template
```md
## Scope & Boundaries
- In scope: …
- Out of scope: …

## Components
- Frontend: …
- Backend: …
- Storage: …

## Data Flow
1. …
2. …

## Integrations
- …

## Dependencies
- …

## Non‑Functional Requirements
- …
```

## If Feature Already Exists
Add **Architecture Gap Analysis**:
- Current architecture:
- Desired architecture:
- Delta:
