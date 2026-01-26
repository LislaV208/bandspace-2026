# Manual Test Plan — Guidelines

## Purpose
Define **step‑by‑step manual tests** for validation and QA.

## Required Sections
1. **Happy Path Tests** (step‑by‑step)
2. **Edge Case Tests**
3. **Data Setup** (what data is required)

## Quality Bar
- Steps are specific and reproducible
- Expected result listed for every step

## Template
```md
## Data Setup
- …

## Happy Path
1. … → Expected: …
2. … → Expected: …

## Edge Cases
1. … → Expected: …
```

## If Feature Already Exists
Add **Regression Checklist**:
- [ ] Existing functionality still works
- [ ] No UI regressions observed
