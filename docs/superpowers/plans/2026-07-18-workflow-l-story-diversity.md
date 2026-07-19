# Workflow L Story Diversity Implementation Plan

> **For agentic workers:** REQUIRED SUB-SKILL: Use superpowers:subagent-driven-development (recommended) or superpowers:executing-plans to implement this plan task-by-task. Steps use checkbox (`- [ ]`) syntax for tracking.

**Goal:** Revise Workflow L so each generated batch contains distinct, memory-first, emotionally causal story concepts.

**Architecture:** Add a generation-stage Story-DNA matrix, a memory-first story chain, explicit emotional-engine coverage, new concept-card fields, and a final pairwise duplicate audit. Isolate the anniversary seed so it cannot prime unrelated runs.

**Tech Stack:** Markdown prompt specification.

## Global Constraints

- Preserve all existing global hard rules.
- Preserve exactly 5-6 Workflow L options.
- Preserve one primary relationship and one SEO hero dish per option.
- Do not overwrite unrelated uncommitted changes in the workflow file.

---

### Task 1: Strengthen Workflow L generation logic

**Files:**
- Modify: `dish-to-cinematic-script-workflow.md`

**Interfaces:**
- Consumes: Existing Workflow L trigger, directed anniversary seed, option format, and concept rules.
- Produces: A diversity-gated Workflow L prompt specification.

- [ ] **Step 1: Capture the current failure conditions**

Verify that Workflow L currently lacks a pairwise diversity matrix, a memory-first causal chain, and a duplicate audit, and that its anniversary seed is not explicitly excluded from general runs.

- [ ] **Step 2: Add mode isolation and story generation stages**

Add explicit General Discovery and Directed Seed behavior, followed by a private Story-DNA matrix and memory-first emotional chain.

- [ ] **Step 3: Extend the option schema**

Add fields for story engine, past event, evidence, trigger, resistance, embodied acceptance, object transformation, and silent-audience summary.

- [ ] **Step 4: Add cross-option validation**

Require unique story axes, mandatory engine coverage, pairwise comparison, premise-level duplicate rejection, and exact food-to-wound repair.

- [ ] **Step 5: Run structural verification**

Run:

```powershell
rg -n "General Discovery Mode|Memory-First Emotional Chain|Story-DNA|Emotional Story Engine|Pairwise Duplicate Audit" dish-to-cinematic-script-workflow.md
```

Expected: Every new section and field is found within Workflow L.

- [ ] **Step 6: Review the final diff**

Run:

```powershell
git diff --check
git diff -- dish-to-cinematic-script-workflow.md
```

Expected: No whitespace errors; only intended Workflow L additions appear alongside pre-existing user changes.

