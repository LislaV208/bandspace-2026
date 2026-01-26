# Acceptance Criteria — Guidelines

## Purpose
Define **verifiable outcomes** using Given/When/Then format.

## Required Sections
1. **Happy Path AC**
2. **Edge Cases AC**
3. **Role‑based AC** (if roles differ)

## Quality Bar
- Each criterion is testable and unambiguous.
- AC map directly to user stories and flows.

## Template
```md
## Happy Path
- Given ___, when ___, then ___

## Edge Cases
- Given ___, when ___, then ___

## Role‑based
- Given ___ role, when ___, then ___
```

## If Feature Already Exists
Add **Regression AC**:
- Given existing data, when upgrading, then ___
