# Thought Dump — Manual Test Plan Generation for E01 Auth & Onboarding

**Timestamp:** 2026-01-27 10:08:32 (Europe/Warsaw)  
**Artifact:** `test-plan-manual.md`  
**Author:** Natalie (AI Agent)

---

## Context
Create step-by-step manual test plan covering happy paths, edge cases, and data setup. Update spec checklist.

## What I Did
1. Built data setup for users/invites and auth state.
2. Wrote happy path tests for login, welcome, create band, invite accept, profile update.
3. Added edge cases (invalid/expired/already-member invites, 401 handling, validation, rollback).
4. Added regression checklist.
5. Updated `spec-tasks.md` to mark manual test plan complete.

## Key Decisions/Assumptions
- Manual tests assume ability to force 401 (token expiry) and pre-create invite tokens.

## Gaps Identified
1. Need a defined way to force 401 in QA environment for invite/onboarding endpoints.

## Artifacts Updated
- ✅ `test-plan-manual.md`
- ✅ `spec-tasks.md`
- ✅ This log file

---

**End of Log**  
Natalie 🌸
