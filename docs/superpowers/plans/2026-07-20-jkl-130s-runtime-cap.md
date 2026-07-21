# JKL 130s Runtime Cap Implementation Plan

> **For agentic workers:** REQUIRED SUB-SKILL: Use superpowers:subagent-driven-development (recommended) or superpowers:executing-plans to implement this plan task-by-task. Steps use checkbox (`- [ ]`) syntax for tracking.

**Goal:** Enforce a 2:10 maximum runtime: 130 seconds and 13 ten-second blocks.

**Architecture:** This is a narrow markdown director update in `dish-to-cinematic-story-director-jkl-v2.md`. The patch replaces older 140-180s/no-ceiling language in global runtime, Workflow L/K output templates, and Workflow J runtime rules.

**Tech Stack:** Markdown prompt director, PowerShell, `rg` text audits, git commits.

## Global Constraints

- Maximum runtime is 130 seconds.
- Maximum block count is 13 ten-second blocks.
- Fewer blocks are allowed only when the silent story remains complete.
- Do not pad to 13 blocks.
- Do not extend runtime beyond 130 seconds.
- Preserve unrelated dirty or untracked user files.

---

### Task 1: Enforce 130s Runtime Cap

**Files:**
- Modify: `dish-to-cinematic-story-director-jkl-v2.md`

**Interfaces:**
- Consumes: global `## 23. Beat-Earned Runtime and Fast Pacing`, Workflow L `Runtime and Block Count`, Workflow K adaptive block map, and Workflow J `## J3. Runtime and Structure`.
- Produces: consistent max 130s / 13-block runtime contract.

- [ ] **Step 1: Run failing audit**

Run:

```powershell
rg -n "140-180|140–180|180 seconds|beyond 180|no fixed ceiling|Continue until every mandatory beat" dish-to-cinematic-story-director-jkl-v2.md
```

Expected: FAIL for desired final state because old runtime language exists.

- [ ] **Step 2: Patch runtime sections**

Replace old ranges with 70-90s, 90-110s, and 110-130s maximum; add the hard cap rule; replace "no fixed ceiling"; update K block map to stop at block 13 and restructure if more would be needed; update J3 to forbid exceeding 130 seconds.

- [ ] **Step 3: Run green audit**

Run:

```powershell
rg -n "Maximum runtime: 130 seconds|Maximum block count: 13|2 minutes 10 seconds|110-130 seconds maximum|Never exceed 130 seconds|13 ten-second blocks" dish-to-cinematic-story-director-jkl-v2.md
rg -n "140-180|140–180|180 seconds|beyond 180|no fixed ceiling|Continue until every mandatory beat" dish-to-cinematic-story-director-jkl-v2.md
```

Expected: first command returns matches; second command returns no matches.

- [ ] **Step 4: Commit**

Run:

```powershell
git add -- docs/superpowers/specs/2026-07-20-jkl-130s-runtime-cap-design.md docs/superpowers/plans/2026-07-20-jkl-130s-runtime-cap.md dish-to-cinematic-story-director-jkl-v2.md
git commit -m "fix: cap JKL runtime at 130 seconds"
```
