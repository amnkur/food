# JKL vidIQ SEO Metadata Implementation Plan

> **For agentic workers:** REQUIRED SUB-SKILL: Use superpowers:subagent-driven-development (recommended) or superpowers:executing-plans to implement this plan task-by-task. Steps use checkbox (`- [ ]`) syntax for tracking.

**Goal:** Update Workflow K/J metadata rules so Shorts titles, descriptions, keywords, and hashtags match vidIQ-informed audience discovery for emotional nostalgic Indian village cooking ASMR.

**Architecture:** This is a narrow markdown director update in `dish-to-cinematic-story-director-jkl-v2.md`. The change replaces generic dish-first metadata rules with an emotional-hook-first title formula, stronger description structure, and tighter hashtag/tag rules.

**Tech Stack:** Markdown prompt director, vidIQ title suggestions, PowerShell, `rg` text audits, git commits.

## Global Constraints

- Keep rules provider-neutral.
- Do not turn titles/descriptions into recipe tutorial SEO.
- Preserve emotional nostalgic ASMR channel identity.
- Use dish, region, and ingredient keywords only when accurate.
- Preserve unrelated dirty or untracked user files.

---

### Task 1: Update vidIQ-Informed Metadata Rules

**Files:**
- Modify: `dish-to-cinematic-story-director-jkl-v2.md`

**Interfaces:**
- Consumes: Workflow L `Final Title Seed`, Workflow K `## K7. Title and Metadata`, and Workflow J `## J10. Metadata`.
- Produces: Better SEO rules for final title, description, keyword bank, hashtags, and backend tags.

- [ ] **Step 1: Run the failing text audit**

Run:

```powershell
rg -n "vidIQ-informed|emotional hook first|5-8 strong hashtags|The Dish That Brought Them Home|not recipe tutorial SEO" dish-to-cinematic-story-director-jkl-v2.md
```

Expected: FAIL for the desired final state because current metadata rules do not mention vidIQ-informed title structure or tighter hashtag strategy.

- [ ] **Step 2: Update title seed examples**

Replace the title formula in Workflow L and K/J metadata with:

```md
`[emotional mystery/nostalgia hook] + [specific dish, ingredient, or food promise] | [Indian/Ghibli/Village/Cooking ASMR identity]`
```

- [ ] **Step 3: Add vidIQ-informed title rules**

Add rules requiring:

```md
- Lead with the emotional hook, mystery, promise, memory, sacrifice, backyard, old recipe, family object, deadline, or reveal.
- Include the dish/ingredient naturally for search, but do not make the title sound like a recipe tutorial.
- Use one compact identity phrase such as `Indian Cooking ASMR`, `Ghibli Village ASMR`, `Cozy Indian ASMR`, `Ghibli-inspired Cooking`, or `Village Cooking ASMR`.
- Prefer story titles like `The Lunch He Promised Before Sunset | Kadhi Chawal Village ASMR`.
- Avoid generic tutorial titles like `Kadhi Chawal Recipe | Ghibli ASMR`.
```

- [ ] **Step 4: Update Workflow J description and hashtag rules**

Replace the current description bullets with:

```md
- first 160-180 characters: emotional hook + exact dish/ingredient + ASMR/channel identity + story signal
- one emotional story/process paragraph naming the visible promise, memory, harvest/source, tactile cooking transformation, village world, and earned payoff
- one explicit positioning line: `Textless nostalgic Indian village cooking ASMR, not a recipe tutorial.`
- natural keyword sentence using only accurate terms: dish, region/community, Indian village cooking, cooking ASMR, Ghibli-inspired, backyard harvest/source, family story, nostalgia, festival/occasion when true
- memory/goal-based CTA
- 5-8 strong hashtags, not 15 weak tags
```

Add hashtag guidance:

```md
Default core hashtag bank: `#shorts #indianfood #cookingasmr #villagecooking #ghiblistyle #nostalgia #asmr`

Add 1-3 dish, region, ingredient, or occasion hashtags only when accurate, such as `#kadhichawal`, `#bengalifood`, `#rasmalai`, `#backyardharvest`, or `#festivalfood`.
```

- [ ] **Step 5: Add backend tag guidance**

Replace backend tag line with:

```md
Backend tags remain under 500 characters and prioritize exact dish, regional food, Indian village cooking, cooking ASMR, cozy village ASMR, Ghibli-inspired animation, nostalgic food story, family cooking, backyard harvest, and the specific occasion/ingredient. Avoid tutorial/review misrouting unless the video is intentionally educational.
```

- [ ] **Step 6: Run the green text audit**

Run:

```powershell
rg -n "vidIQ-informed|emotional hook first|5-8 strong hashtags|Textless nostalgic Indian village cooking ASMR, not a recipe tutorial|Default core hashtag bank|Avoid generic tutorial titles|Backend tags remain under 500 characters" dish-to-cinematic-story-director-jkl-v2.md
```

Expected: PASS with matches in K/J metadata rules.

- [ ] **Step 7: Commit**

Run:

```powershell
git add -- docs/superpowers/plans/2026-07-20-jkl-vidiq-seo-metadata.md dish-to-cinematic-story-director-jkl-v2.md
git commit -m "fix: apply vidIQ-informed metadata rules"
```
