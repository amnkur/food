# Workflow L/K/J Research Gates Implementation Plan

> **For agentic workers:** REQUIRED SUB-SKILL: Use superpowers:subagent-driven-development (recommended) or superpowers:executing-plans to implement this plan task-by-task. Steps use checkbox (`- [ ]`) syntax for tracking.

**Goal:** Enforce researched cultural ideation, verified recipe processes, and research-preserving final scripts across L, K, and J.

**Architecture:** L researches story ingredients and curates a larger private idea pool; K verifies one coherent regional recipe into a dossier; J inherits that dossier or performs equivalent research before scripting.

**Tech Stack:** Markdown prompt specification.

## Global Constraints

- Live research is mandatory for research-backed claims.
- Use at least two credible culinary sources for the hero dish.
- Never mix incompatible regional recipe variants.
- Clearly separate verified cultural facts from fictional story elements.
- Do not claim research when live research was unavailable.
- Preserve unrelated uncommitted changes.

---

### Task 1: Add Workflow L research and curation gates

**Files:**
- Modify: `dish-to-cinematic-script-workflow.md`

- [ ] Replace optional “research or account for” language with a mandatory live cultural/food context pass.
- [ ] Add source standards and research-honesty fallback.
- [ ] Add private 12-15-premise divergent brainstorming and scoring.
- [ ] Add compact cultural/food research and fictional-element fields to each option.

### Task 2: Add Workflow K Recipe Accuracy Dossier

**Files:**
- Modify: `dish-to-cinematic-script-workflow.md`

- [ ] Require at least two credible culinary sources.
- [ ] Select one exact regional variant and resolve disagreements.
- [ ] Record ingredient order, process sequence, cookware, heat, serving, timing-critical steps, conflicts, and research changes.
- [ ] Add dossier presence and completeness to the blueprint quality audit.

### Task 3: Add Workflow J research inheritance

**Files:**
- Modify: `dish-to-cinematic-script-workflow.md`

- [ ] Require an inherited K dossier before block generation.
- [ ] Run equivalent direct research when the dossier is absent.
- [ ] Prohibit invented ingredients, reordered steps, or mixed variants.
- [ ] Add research traceability to final delivery and audit.

### Task 4: Verify specification integrity

**Files:**
- Verify: `dish-to-cinematic-script-workflow.md`

- [ ] Check mandatory markers in L, K, and J.
- [ ] Confirm “research or infer/account” no longer weakens the applicable gates.
- [ ] Confirm Markdown fences are balanced.
- [ ] Run `git diff --check`.

