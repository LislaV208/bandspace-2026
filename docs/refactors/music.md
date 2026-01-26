# Refactor plan: Music module

## Goals
- Stabilize Music module by enforcing layers: UI → state → (logic) → API
- Reduce component-side effects and cross-dependencies
- Keep app functional after each step

## Branch strategy
- Base branch: `refactor-music`
- Step branches: `refactor-music-step-1-list`, `refactor-music-step-2-workspace`, `refactor-music-step-3-player`, `refactor-music-step-4-cleanup`
- Each step merged into `refactor-music` only after verification

## Smoke tests (each step)
- Pulpit
- Muzyka (lista + filtr + dodanie utworu)
- Zespół
- Odtwarzacz (jeśli dotyczy danego kroku)
- `npm run lint` clean

## Steps

### Step 1 — Music list (store)
**Goal**: list view + create song uses store (Zustand)
- Add `features/music/stores/songs.store.ts`
- Add `features/music/logic/create-song.flow.ts`
- UI list uses store; context remains only for detail view
- Verification: list view works + create song works + lint clean

### Step 2 — Song workspace (store)
**Goal**: song detail + versions via store
- Add `features/music/stores/song-workspace.store.ts`
- Move workspace logic from hooks/context
- Verification: open song, add version, player still works, lint clean

### Step 3 — Music player (store)
**Goal**: player state in store
- Add `features/music/stores/music-player.store.ts`
- Replace context usage
- Verification: play/pause from list + detail, lint clean

### Step 4 — Cleanup
**Goal**: remove old contexts/hooks, remove dead code
- Remove `SongsContext` and unused hooks
- Verification: no runtime errors, lint clean
