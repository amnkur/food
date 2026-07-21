# 5-Min Workflow Relevant JKL Fixes Implementation Plan

> **For agentic workers:** REQUIRED SUB-SKILL: Use superpowers:subagent-driven-development (recommended) or superpowers:executing-plans to implement this plan task-by-task. Steps use checkbox (`- [ ]`) syntax for tracking.

**Goal:** Transfer relevant JKL director fixes into the 5-minute cinematic food workflow while preserving exactly 300 seconds / 30 blocks.

**Architecture:** This is a markdown rules update in `dish-to-5min-cinematic-story-workflow.md`. The implementation touches global identity/style/cooking/world rules, blueprint/final output sections, and metadata/audit language.

**Tech Stack:** Markdown prompt workflow, PowerShell, `rg` text audits, git commits.

## Global Constraints

- Preserve exactly 300 seconds / 30 ten-second blocks unless the user asks otherwise.
- Do not apply the 130-second Shorts cap.
- Do not add provider-specific video platform rules.
- Preserve unrelated dirty or untracked user files.

---

### Task 1: Transfer Relevant JKL Fixes

**Files:**
- Modify: `dish-to-5min-cinematic-story-workflow.md`

**Interfaces:**
- Consumes: existing 5-minute workflow global laws, Workflow M/N/O metadata and prompt sections.
- Produces: updated longform workflow rules for channel identity, style consistency, cooking ASMR, harvest/living world, metadata, and audits.

- [ ] **Step 1: Run failing audit**

Run:

```powershell
rg -n "emotional nostalgic Indian village cooking ASMR channel|Cooking ASMR Mini-Story|Backyard and Vegetable-Farm Harvest Beauty|vidIQ-informed|5-8 strong hashtags|sculpted cheekbones|sharp jawline" dish-to-5min-cinematic-story-workflow.md
```

Expected: FAIL for the desired final state because the newer JKL fix language is not present.

- [ ] **Step 2: Patch workflow**

Add the relevant JKL rules while keeping `300 seconds / 30 ten-second blocks`.

- [ ] **Step 3: Run green audit**

Run:

```powershell
rg -n "emotional nostalgic Indian village cooking ASMR channel|Cooking ASMR Mini-Story|Backyard and Vegetable-Farm Harvest Beauty|vidIQ-informed|5-8 strong hashtags|sculpted cheekbones|sharp jawline|300 seconds / 30" dish-to-5min-cinematic-story-workflow.md
rg -n "130 seconds|13 ten-second blocks|2 minutes 10 seconds" dish-to-5min-cinematic-story-workflow.md
```

Expected: first command returns matches; second command returns no matches.

- [ ] **Step 4: Commit**

Run:

```powershell
git add -- docs/superpowers/specs/2026-07-20-5min-workflow-relevant-jkl-fixes-design.md docs/superpowers/plans/2026-07-20-5min-workflow-relevant-jkl-fixes.md dish-to-5min-cinematic-story-workflow.md
git commit -m "fix: apply JKL quality rules to 5min workflow"
```
