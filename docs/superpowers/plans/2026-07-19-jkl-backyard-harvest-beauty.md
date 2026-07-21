# JKL Backyard Harvest Beauty Implementation Plan

> **For agentic workers:** REQUIRED SUB-SKILL: Use superpowers:subagent-driven-development (recommended) or superpowers:executing-plans to implement this plan task-by-task. Steps use checkbox (`- [ ]`) syntax for tracking.

**Goal:** Make important fresh produce prefer a lush, regionally plausible backyard, kitchen-garden, or vegetable-farm harvest beat connected to cooking.

**Architecture:** This is a narrow markdown director update in `dish-to-cinematic-story-director-jkl-v2.md`. The change adds one global harvest rule, one Workflow K planning hook, one Workflow J output requirement, and prompt/final audit checks.

**Tech Stack:** Markdown prompt director, PowerShell, `rg` text audits, git commits.

## Global Constraints

- Do not force backyard harvest when the dish realistically uses stored pantry ingredients, market-purchased produce, dairy, grains, or packaged goods.
- Do not invent impossible crops for the chosen region or season.
- Do not slow pacing to admire the farm after the ingredient source is understood.
- Preserve unrelated dirty or untracked user files.
- Keep the rule provider-neutral.

---

### Task 1: Add Backyard Harvest Beauty Rules

**Files:**
- Modify: `dish-to-cinematic-story-director-jkl-v2.md`

**Interfaces:**
- Consumes: `## 21. Greens and Hero Produce`, Workflow K blueprint output, Workflow J delivery bundle, `## J9A. Prompt-by-Prompt Descriptiveness Audit`, and `## J11. Final Director Audit`.
- Produces: Director rules requiring plausible lush harvest/source beats for important fresh produce and continuity from plant/source to washing, prep, and cooking.

- [ ] **Step 1: Run the failing text audit**

Run:

```powershell
rg -n "Backyard and Vegetable-Farm Harvest Beauty|growing/source state -> hand/tool harvest -> basket/washed ingredient ready for cooking|Backyard/Vegetable-Farm Harvest Opportunities|Fresh Produce Harvest and Source Continuity" dish-to-cinematic-story-director-jkl-v2.md
```

Expected: FAIL for the desired final state because the specific harvest-beauty rule and planning/audit hooks do not exist.

- [ ] **Step 2: Add the global harvest rule**

After `## 21. Greens and Hero Produce`, add:

```md
## 21A. Backyard and Vegetable-Farm Harvest Beauty

When fresh vegetables, greens, herbs, edible flowers, fruits, or garden produce are important to the dish, prefer a visible backyard, kitchen-garden, courtyard patch, field-edge, or lush vegetable-farm harvest beat if the selected region, season, household economy, and recipe can plausibly support it.

The harvest beat should feel beautiful, green, high-contrast, full of life, and tactile through exact crop structure, leaf shape, vines or stems, soil, dew or water, baskets, hands, simple tools, and living-world motion. Research the crop before using it; do not invent generic lush greenery or impossible seasonal produce.

The harvest is not scenery. It must move quickly as an ASMR mini-chain:

`growing/source state -> hand/tool harvest -> basket/washed ingredient ready for cooking`

Preserve produce continuity from plant/source to washing, cutting, grinding, cooking, garnish, or serving. If backyard/farm harvest is not plausible, show a correct stored-source or market-source beat instead.
```

- [ ] **Step 3: Add Workflow K planning hook**

In Workflow K blueprint output, after `## Food Journey Map`, add:

```md
## Backyard/Vegetable-Farm Harvest Opportunities
```

- [ ] **Step 4: Add Workflow J delivery requirement**

In `## J5. Mandatory Delivery Bundle`, after `Food Journey Map`, add:

```md
Fresh Produce Harvest and Source Continuity
```

Renumber the following list items.

- [ ] **Step 5: Add audits**

In `## J9A. Prompt-by-Prompt Descriptiveness Audit`, add:

```md
16. If important fresh produce is visible, does the prompt show a regionally plausible backyard, kitchen-garden, field, farm, stored-source, or market-source beat with concrete plant/source detail and continuity into washing, prep, or cooking?
```

In `## J11. Final Director Audit`, add:

```md
- Did every important fresh vegetable, green, herb, fruit, flower, or garden produce item receive a plausible lush harvest/source beat and preserve continuity into washing, prep, cooking, garnish, or serving?
```

- [ ] **Step 6: Run the green text audit**

Run:

```powershell
rg -n "Backyard and Vegetable-Farm Harvest Beauty|growing/source state -> hand/tool harvest -> basket/washed ingredient ready for cooking|Backyard/Vegetable-Farm Harvest Opportunities|Fresh Produce Harvest and Source Continuity|plausible lush harvest/source beat" dish-to-cinematic-story-director-jkl-v2.md
```

Expected: PASS with matches in the global rule, Workflow K, Workflow J, and audits.

- [ ] **Step 7: Commit**

Run:

```powershell
git add -- docs/superpowers/plans/2026-07-19-jkl-backyard-harvest-beauty.md dish-to-cinematic-story-director-jkl-v2.md
git commit -m "fix: require plausible lush harvest beats"
```
