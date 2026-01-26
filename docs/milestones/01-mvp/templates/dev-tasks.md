# Dev Tasks — Guidelines

## Purpose
Create **implementation tasks** only after spec artefacts are complete.

## Required Sections
1. **Prerequisites** (links to spec artefacts)
2. **Tasks List** (each with reference to AC/LLD/UX)
3. **Definition of Ready** for tasks
4. **Notes / Risks**

## Quality Bar
- Each task references requirements (AC + design + LLD)
- No task exists without a validated spec

## Template
```md
## Prerequisites
- user-stories.md
- ux-design.md
- ui-design.md
- high-level-design.md
- low-level-design.md
- acceptance-criteria.md
- test-plan-automated.md
- test-plan-manual.md

## Tasks
- [ ] T01 — <Task name> (refs: AC‑1, LLD‑2, UX‑3)
- [ ] T02 — …

## Definition of Ready
- All prereqs complete
- Open questions resolved

## Notes / Risks
- …
```

## If Feature Already Exists
Tasks should be **gap‑driven**:
- Audit current behavior → list deltas → implement deltas
