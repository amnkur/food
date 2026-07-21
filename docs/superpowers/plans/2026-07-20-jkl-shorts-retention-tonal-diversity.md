# JKL Shorts Retention and Tonal Diversity Implementation Plan

> **For agentic workers:** REQUIRED SUB-SKILL: Use superpowers:subagent-driven-development (recommended) or superpowers:executing-plans to implement this plan task-by-task. Steps use checkbox (`- [ ]`) syntax for tracking.

**Goal:** Make Workflow L generate YouTube Shorts concepts with stronger retention/rewatch design and broader emotional tones beyond sad stories.

**Architecture:** This is a markdown prompt-governance update. Add one global retention gate, one Workflow L tonal gate, and wire the requirements into brainstorming, scoring, diversity, output, and audit sections.

**Tech Stack:** Markdown prompt workflow documentation.

## Global Constraints

- Modify only `dish-to-cinematic-story-director-jkl-v2.md` plus this spec/plan.
- Preserve unrelated dirty and untracked workspace files.
- Do not promise guaranteed analytics; frame STW and retention as design targets.
- Keep the change compatible with existing ASMR cooking, Ghibli-inspired 2D style, lush village-world rules, food magnetism, and the 130-second runtime cap.

---

### Task 1: Add retention-first tonal diversity rules

**Files:**
- Modify: `dish-to-cinematic-story-director-jkl-v2.md`

**Interfaces:**
- Consumes: Existing global watchability, Workflow L food magnetism, and story diversity rules.
- Produces: A Shorts-first concept selection pipeline that values retention, rewatch loops, tonal variety, nostalgic objects, and living village micro-hooks.

- [x] **Step 1: Add a global Shorts Retention and Rewatch Gate**

Add a global section that names the design target: STW above 100% and retention above 140%. Require frame-one curiosity, new information every few seconds, visual questions, food-process gratification, nostalgic prop hooks, living-world motion, and loopable endings.

- [x] **Step 2: Add a Workflow L Tonal Diversity and Life-Texture Gate**

Add a section before L2 requiring the private concept pool to include fun, warm, playful, celebratory, nostalgic, slice-of-life, new-mother, village-day, and curious tones, not only sadness.

- [x] **Step 3: Expand L2 premise pool and locks**

Require at least three non-sad tones in the final 5-6 options and add tone, Shorts hook, nostalgic object hook, living-world hook, and rewatch loop reason to each raw premise.

- [x] **Step 4: Expand L3 scoring**

Add Shorts retention pull, rewatch/loop strength, tonal freshness, nostalgic object magnetism, and living-world interest to scoring and rejection.

- [x] **Step 5: Expand L4/L5/L6**

Prevent same-tone batches, expose retention/tone/hooks in output, and audit against sad repetition, decorative village scenery, weak food process, and missing loop logic.

- [x] **Step 6: Verify**

Run:

```powershell
rg -n "Shorts Retention and Rewatch Gate|Tonal Diversity and Life-Texture Gate|STW|retention|new mother|jhula|nostalgic object|living-world hook|rewatch loop|tonal freshness" dish-to-cinematic-story-director-jkl-v2.md
git diff -- dish-to-cinematic-story-director-jkl-v2.md docs/superpowers/specs/2026-07-20-jkl-shorts-retention-tonal-diversity-design.md docs/superpowers/plans/2026-07-20-jkl-shorts-retention-tonal-diversity.md
```

Expected: All new retention, tone, nostalgic object, living-world, and loopability rules are present; diff touches only intended files.
