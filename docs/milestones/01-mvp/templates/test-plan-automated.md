# Automated Test Plan — Guidelines

## Purpose
Specify **automated tests** required for the epic.

## Required Sections
1. **Test Types** (unit/integration/e2e)
2. **Mapping to AC** (which AC is covered by which test)
3. **Fixtures / Mocks** needed
4. **Where tests live** (paths)

## Quality Bar
- No critical AC without automated coverage (unless explicitly waived)
- Each test case has clear intent

## Template
```md
## Test Types
- Unit: …
- Integration: …
- E2E: …

## AC Coverage Map
- AC‑1 → Test: …
- AC‑2 → Test: …

## Fixtures / Mocks
- …

## Test Locations
- /bandspace-web/…
- /bandspace-backend/…
```

## If Feature Already Exists
Add **Existing Tests Audit**:
- Current tests:
- Gaps:
- New tests required:
