# JKL Food-Idea Magnetism Implementation Plan

> **For agentic workers:** REQUIRED SUB-SKILL: Use superpowers:subagent-driven-development (recommended) or superpowers:executing-plans to implement this plan task-by-task. Steps use checkbox (`- [ ]`) syntax for tracking.

**Goal:** Make Workflow L generate better food ideas by requiring famous, high-interest, visually appealing, ASMR-rich Indian dishes before story concepts are selected.

**Architecture:** This is a prompt-governance change contained in the JKL director markdown. Add a discovery gate before premise generation, expand private premise locks and scoring, expose food magnet fields in the output, and add audit checks.

**Tech Stack:** Markdown prompt workflow documentation.

## Global Constraints

- Modify only `dish-to-cinematic-story-director-jkl-v2.md` plus this spec/plan.
- Preserve unrelated dirty and untracked workspace files.
- Do not add model/provider-specific wording.
- Keep the change compatible with existing ASMR cooking, village-life, Ghibli-inspired, lush-green, and 130-second runtime rules.

---

### Task 1: Add food magnetism requirements to Workflow L

**Files:**
- Modify: `dish-to-cinematic-story-director-jkl-v2.md`

**Interfaces:**
- Consumes: Existing Workflow L research, brainstorming, scoring, output, and audit structure.
- Produces: A stricter food-idea selection pipeline for Workflow L concept generation.

- [x] **Step 1: Add Food-Idea Magnetism Gate after L1**

Insert a new `## L1A. Food-Idea Magnetism Gate` section after the live-research fallback. Include requirements for audience recognition, visual appetite appeal, ASMR process richness, transformation drama, emotional/festival/home association, regional specificity, harvest/source/world potential, and title/thumbnail promise.

- [x] **Step 2: Expand L2 private brainstorming**

Require the private 12-15 premise pool to choose hero foods from the magnet shortlist and include a balanced mix of well-known, visually dramatic, sweet/festival, comfort, harvest/source, and regional-gem food ideas.

- [x] **Step 3: Add food magnet locks**

Add food magnet category, audience recognition/search promise, visual/ASMR transformation promise, and crave-shot promise to the raw premise lock list.

- [x] **Step 4: Expand L3 scoring and rejection**

Add food fame/search pull, visual appetite appeal, ASMR transformation richness, and title/thumbnail food promise to the scoring rubric. Reject or repair concepts with weak food magnet scores.

- [x] **Step 5: Expand L5 output format and recommendation**

Add output fields for food magnet category, audience recognition/search promise, visual/ASMR food promise, and crave-shot promise. Update the recommended lead reason to include food magnetism and visual appetite.

- [x] **Step 6: Expand L6 concept audit**

Add audit checks that catch merely valid but weak food ideas, low search familiarity, poor crave shots, missing tactile ASMR transformation, and flat/obscure foods.

- [x] **Step 7: Verify**

Run:

```powershell
rg -n "Food-Idea Magnetism Gate|food magnet shortlist|Food Magnet Category|Audience Recognition/Search Promise|Visual/ASMR Food Promise|Crave-Shot Promise|food fame/search pull|title/thumbnail food promise|visually flat|obscure" dish-to-cinematic-story-director-jkl-v2.md
git diff -- dish-to-cinematic-story-director-jkl-v2.md docs/superpowers/specs/2026-07-20-jkl-food-idea-magnetism-design.md docs/superpowers/plans/2026-07-20-jkl-food-idea-magnetism.md
```

Expected: All new gate, scoring, output, and audit strings are present; diff touches only the intended files.
