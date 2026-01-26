# Low‑Level Design (LLD) — Guidelines

## Purpose
Translate HLD into **implementation‑level plan** (files, APIs, data changes, edge cases).

## Required Sections
1. **File/Module Changes** (add/modify)
2. **Data Model Changes** (fields, migrations)
3. **API Changes** (routes, payloads)
4. **State Management** (stores, caching)
5. **Error Handling**
6. **Performance Considerations**

## Quality Bar
- A developer can implement directly from this without guessing.
- Explicitly cover edge cases and error flows.

## Template
```md
## File/Module Changes
- Add: …
- Modify: …

## Data Model
- New fields: …
- Migrations: …

## API
- Endpoint: …
- Request: …
- Response: …

## State
- Store changes: …

## Error Handling
- …

## Performance
- …
```

## If Feature Already Exists
Add **Current vs Desired Implementation**:
- Current files/behavior:
- Desired files/behavior:
- Concrete changes needed:
