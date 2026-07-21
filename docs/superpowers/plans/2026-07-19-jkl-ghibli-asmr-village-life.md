# JKL Ghibli ASMR Village Life Implementation Plan

> **For agentic workers:** REQUIRED SUB-SKILL: Use superpowers:subagent-driven-development (recommended) or superpowers:executing-plans to implement this plan task-by-task. Steps use checkbox (`- [ ]`) syntax for tracking.

**Goal:** Update the J/K/L director so final video prompts stay soft hand-painted Ghibli-inspired, treat cooking as fast emotional ASMR storytelling, and include earned living-village ASMR intercut blocks.

**Architecture:** This is a single-document rules update in `dish-to-cinematic-story-director-jkl-v2.md`. The implementation adds global constraints, Workflow K planning fields, Workflow J output fields, copyable block guidance, and audits so downstream generated sheets inherit the behavior without provider-specific assumptions.

**Tech Stack:** Markdown prompt director, PowerShell verification, `rg` text audits, git commits.

## Global Constraints

- No provider-specific video platform rules.
- No fixed runtime or fixed number of blocks.
- No change to the zero-speech rule.
- No requirement that every story must include animals or insects if the selected region, season, household, or food story does not support them.
- Use ASCII-only edits unless preserving existing text requires otherwise.
- Preserve unrelated dirty or untracked user files.

---

### Task 1: Repair Character Style Defaults

**Files:**
- Modify: `dish-to-cinematic-story-director-jkl-v2.md`

**Interfaces:**
- Consumes: Global Hard Rules section `## 2. Indian Regional Identity and Character Beauty` and `## 3. Premium Painterly 2D Anime`.
- Produces: Provider-neutral character style rules used by all Workflow J `Video Generation Prompt` entries and style audits.

- [ ] **Step 1: Run the failing text audit**

Run:

```powershell
rg -n "cheekbones|jawline|fashion-model anatomy|sculpted cheekbones|sharp jawline" dish-to-cinematic-story-director-jkl-v2.md
```

Expected: FAIL for the desired final state because `cheekbones` and `jawline` appear as positive default character traits.

- [ ] **Step 2: Replace the sculpted handsome-face default**

In `## 2. Indian Regional Identity and Character Beauty`, replace the adult male default sentence with:

```md
- Adult men use the recurring handsome Indian hand-drawn face standard unless the user supplies a different reference: warm brown skin, thick natural black hair shaped by the region and labor, lively almond-shaped eyes, expressive brows, simple readable nose and mouth, soft 2D facial planes, full beard and moustache when appropriate, region-appropriate workwear, and dignified posture. Beauty must come from Indian identity, face, cloth, gesture, warmth, and consistency, not sculpted model anatomy.
```

- [ ] **Step 3: Strengthen the anti-style rule**

In `## 3. Premium Painterly 2D Anime`, replace the negative sentence with:

```md
- Reject photorealism, live action, Pixar, Disney 3D, DreamWorks, glossy CGI, ray-traced skin, plastic toy faces, oversized glass eyes, rounded 3D cheeks, sculpted cheekbones, sharp jawline emphasis, fashion-model anatomy, cheap flat anime, and generic non-Indian faces.
```

- [ ] **Step 4: Run the green text audit**

Run:

```powershell
rg -n "cheekbones|jawline" dish-to-cinematic-story-director-jkl-v2.md
rg -n "soft 2D facial planes|not sculpted model anatomy|sculpted cheekbones|sharp jawline emphasis|fashion-model anatomy" dish-to-cinematic-story-director-jkl-v2.md
```

Expected: `cheekbones` and `jawline` appear only in negative anti-style language, and the positive soft 2D face wording appears once.

- [ ] **Step 5: Commit**

Run:

```powershell
git add -- dish-to-cinematic-story-director-jkl-v2.md
git commit -m "fix: keep JKL characters hand-drawn"
```

---

### Task 2: Add Cooking ASMR Story Grammar And Fast Pacing Rules

**Files:**
- Modify: `dish-to-cinematic-story-director-jkl-v2.md`

**Interfaces:**
- Consumes: `## 19. Ingredient and Recipe Continuity`, `## 20. Macro Food and Appetite Appeal`, `## J5A. Non-Negotiable Prompt Descriptiveness Lock`, `## J9A. Prompt-by-Prompt Descriptiveness Audit`, and `## J11. Final Director Audit`.
- Produces: Global and final-output rules that force every major cooking event to be an emotional, tactile, fast ASMR mini-story.

- [ ] **Step 1: Run the failing text audit**

Run:

```powershell
rg -n "Cooking ASMR Story Grammar|pre-state -> tactile action -> visible transformation -> story/emotional consequence|not a recipe tutorial|slow repeated cooking" dish-to-cinematic-story-director-jkl-v2.md
```

Expected: FAIL for the desired final state because these exact rules do not exist.

- [ ] **Step 2: Add the global cooking ASMR rule**

After `## 20. Macro Food and Appetite Appeal`, add:

```md
## 20A. Cooking ASMR Story Grammar

The whole film is a cooking ASMR story, not a recipe tutorial and not passive food beauty. Every major cooking event must read as a fast silent mini-story:

`pre-state -> tactile action -> visible transformation -> story/emotional consequence`

For each major wash, peel, cut, grind, mix, knead, pour, fry, simmer, steam, bake, temper, garnish, serve, or bite event, show:

- the visible starting state before touch or heat
- the exact hand, tool, vessel, fire, steam, or ingredient contact
- the sound-compatible tactile motion
- the visible transformation after the action
- why this change matters to the goal, deadline, care, memory, promise, scarcity, or payoff

Do not show generic step-by-step cooking show coverage. A cooking shot earns its place only when it creates sensory pleasure and moves the silent story forward.
```

- [ ] **Step 3: Add the fast-pacing rule**

After `## 22. Flexible First-20-Second Retention Architecture`, add:

```md
## 22A. Fast Pace Without Looking Slow

Calm is allowed; slowness is not. Every block and sub-shot must create new visual information through action, texture, transformation, pressure, contrast, environmental change, or emotional shift.

- Do not repeat stirring, chopping, pouring, smiling, walking, waiting, or scenery unless the repeated action has a new visible state, obstacle, sensory payoff, deadline change, or emotional consequence.
- Keep hand actions readable and tactile, but do not linger after the viewer has understood the change.
- Use tight ASMR inserts, reaction glances, environmental pressure, and progress meters to make process feel alive instead of padded.
- Extend runtime only when the added beat protects comprehension, transformation, contrast, escalation, acceptance, or payoff.
```

- [ ] **Step 4: Add final-output planning and audit requirements**

In the Workflow J required contents list, add:

```md
13. Cooking ASMR Story Map
14. Crave-Shot Plan
15. Living Village ASMR Intercut Plan
```

Renumber the following items in that list.

In `## J5A. Non-Negotiable Prompt Descriptiveness Lock`, add a category after visible action:

```md
6. **Cooking ASMR Mini-Story:** when cooking is visible, the prompt must include the pre-state, tactile contact, visible transformation, sensory motion, and story consequence so the shot feels emotional and necessary rather than tutorial-like.
```

Renumber following categories.

In `## J9A. Prompt-by-Prompt Descriptiveness Audit`, add:

```md
13. If cooking is visible, does the prompt show a complete pre-state -> tactile action -> visible transformation -> story/emotional consequence mini-story?
14. Does the prompt avoid slow repeated cooking or tutorial framing unless the repetition creates a new state, pressure, sensory payoff, or emotional shift?
```

In `## J11. Final Director Audit`, add:

```md
- Does every major cooking event function as emotional ASMR storytelling rather than recipe tutorial footage?
- Does every calm or beautiful beat contain new action, transformation, environmental change, pressure, contrast, or emotional shift?
```

- [ ] **Step 5: Run the green text audit**

Run:

```powershell
rg -n "Cooking ASMR Story Grammar|pre-state -> tactile action -> visible transformation -> story/emotional consequence|not a recipe tutorial|Fast Pace Without Looking Slow|slow repeated cooking|tutorial framing" dish-to-cinematic-story-director-jkl-v2.md
```

Expected: PASS with matches in global rules, Workflow J prompt requirements, and audits.

- [ ] **Step 6: Commit**

Run:

```powershell
git add -- dish-to-cinematic-story-director-jkl-v2.md
git commit -m "fix: make JKL cooking emotional ASMR story"
```

---

### Task 3: Add Living Village ASMR Intercut Support

**Files:**
- Modify: `dish-to-cinematic-story-director-jkl-v2.md`

**Interfaces:**
- Consumes: `## 4. Beautiful World Without Sanitizing Stakes`, Workflow K blueprint sections, `## J6. Copyable Block Format`, `## J9A. Prompt-by-Prompt Descriptiveness Audit`, and `## J11. Final Director Audit`.
- Produces: A formal intercut block type and planning/audit rules for beautiful, green, regionally researched village-life inserts.

- [ ] **Step 1: Run the failing text audit**

Run:

```powershell
rg -n "Living Village ASMR Intercut|4-6 short subshots|regionally plausible greenery|pets, livestock, birds, insects|empty scenery" dish-to-cinematic-story-director-jkl-v2.md
```

Expected: FAIL for the desired final state because the formal intercut block does not exist.

- [ ] **Step 2: Strengthen the global living-world rule**

In `## 4. Beautiful World Without Sanitizing Stakes`, add:

```md
- Every exterior, village, home, backyard, field, path, market, water edge, or courtyard should feel beautiful, green where regionally plausible, high-contrast, inhabited, and full of life through researched local plants, trees, crops, flowers, domestic animals, birds, insects, soil life, water, smoke, tools, textiles, and human traces.
- Do not invent generic tropical greenery. Select living-world details that plausibly belong to the specific Indian region, season, altitude, weather, household economy, and food story.
```

- [ ] **Step 3: Add the formal intercut rule**

After `## 22A. Fast Pace Without Looking Slow`, add:

```md
## 22B. Living Village ASMR Intercut Blocks

Workflow K may plan and Workflow J may output one or more Living Village ASMR Intercut Blocks when they strengthen rhythm, silent comprehension, environmental beauty, or emotional contrast.

A Living Village ASMR Intercut Block contains 4-6 short subshots, normally 1-3 seconds each. It may show researched greenery, crops, trees, flowers, courtyards, wells, ponds, riverbanks, monsoon paths, smoke, cloth lines, hand tools, market texture, pets, livestock, birds, insects, worms in soil, water ripples, grinding stones, bicycle bells, bangles, anklets, vessels, firewood, or other regionally plausible lived-in details.

The block must not be empty scenery. Every insert must perform at least one visible story job: show time passing, show weather or deadline pressure, echo a cooking texture or sound, reveal local ecology or household life, create emotional contrast, preserve spatial continuity, or make the setting feel beautiful, green, high-contrast, inhabited, and full of life.
```

- [ ] **Step 4: Add Workflow K and J planning hooks**

In Workflow K blueprint output requirements, add fields for:

```md
- Living Village ASMR Intercut Opportunities
- Regionally Plausible Greenery and Life Details
- Environmental ASMR Story Jobs
```

In Workflow J required contents list, ensure `Living Village ASMR Intercut Plan` appears before copyable blocks.

- [ ] **Step 5: Add copyable intercut block format**

After the standard `## J6. Copyable Block Format`, add:

````md
### Living Village ASMR Intercut Block Format

Use only when planned or clearly earned by rhythm, continuity, beauty, or emotional contrast.

```md
## Block [Number] - [MM:SS-MM:SS] - Living Village ASMR Intercut

**Story Job:**
**Rhythm/Continuity Reason:**
**Regionally Researched Life Details:**
**Time/Weather/Deadline Signal:**
**Retention Reason:**

**Sub-shot 1 - [1-3s]**
**Composition and Camera:**
**Place, Period, and Atmosphere:**
**Living-World Subject and Motion:**
**Story/Continuity Job:**
**Lighting, Palette, and Material Rendering:**
**Continuity and Safety Negatives:**
Video Generation Prompt: [one fluent standalone cinematic paragraph with exact region, visible greenery/life detail, motion, sound-compatible action, story job, painterly 2D style, and anti-speech clause.]
Sound Design: Foreground: [specific transient]. Background: [continuous ambience, no audible words].

**Sub-shot 2 - [1-3s]**
**Composition and Camera:**
**Place, Period, and Atmosphere:**
**Living-World Subject and Motion:**
**Story/Continuity Job:**
**Lighting, Palette, and Material Rendering:**
**Continuity and Safety Negatives:**
Video Generation Prompt: [one fluent standalone cinematic paragraph with exact region, visible greenery/life detail, motion, sound-compatible action, story job, painterly 2D style, and anti-speech clause.]
Sound Design: Foreground: [specific transient]. Background: [continuous ambience, no audible words].

**Sub-shot 3 - [1-3s]**
**Composition and Camera:**
**Place, Period, and Atmosphere:**
**Living-World Subject and Motion:**
**Story/Continuity Job:**
**Lighting, Palette, and Material Rendering:**
**Continuity and Safety Negatives:**
Video Generation Prompt: [one fluent standalone cinematic paragraph with exact region, visible greenery/life detail, motion, sound-compatible action, story job, painterly 2D style, and anti-speech clause.]
Sound Design: Foreground: [specific transient]. Background: [continuous ambience, no audible words].

**Sub-shot 4 - [1-3s]**
**Composition and Camera:**
**Place, Period, and Atmosphere:**
**Living-World Subject and Motion:**
**Story/Continuity Job:**
**Lighting, Palette, and Material Rendering:**
**Continuity and Safety Negatives:**
Video Generation Prompt: [one fluent standalone cinematic paragraph with exact region, visible greenery/life detail, motion, sound-compatible action, story job, painterly 2D style, and anti-speech clause.]
Sound Design: Foreground: [specific transient]. Background: [continuous ambience, no audible words].

**Sub-shot 5 - [1-3s; optional]**
**Composition and Camera:**
**Place, Period, and Atmosphere:**
**Living-World Subject and Motion:**
**Story/Continuity Job:**
**Lighting, Palette, and Material Rendering:**
**Continuity and Safety Negatives:**
Video Generation Prompt: [one fluent standalone cinematic paragraph with exact region, visible greenery/life detail, motion, sound-compatible action, story job, painterly 2D style, and anti-speech clause.]
Sound Design: Foreground: [specific transient]. Background: [continuous ambience, no audible words].

**Sub-shot 6 - [1-3s; optional]**
**Composition and Camera:**
**Place, Period, and Atmosphere:**
**Living-World Subject and Motion:**
**Story/Continuity Job:**
**Lighting, Palette, and Material Rendering:**
**Continuity and Safety Negatives:**
Video Generation Prompt: [one fluent standalone cinematic paragraph with exact region, visible greenery/life detail, motion, sound-compatible action, story job, painterly 2D style, and anti-speech clause.]
Sound Design: Foreground: [specific transient]. Background: [continuous ambience, no audible words].

**End-State Handoff:** [exact story, time, weather, location, or emotional state carried into next block]
```
````

- [ ] **Step 6: Add audit checks**

In `## J9A. Prompt-by-Prompt Descriptiveness Audit`, add:

```md
15. If this is a living-world insert, does it include regionally plausible greenery, household life, animals, birds, insects, soil/water/smoke/tool motion, or other researched life details with a clear story or continuity job?
```

In `## J11. Final Director Audit`, add:

```md
- Does every exterior, village, home, backyard, field, path, market, water edge, or courtyard feel regionally researched, beautiful, green where plausible, high-contrast, inhabited, and full of life?
- Are living-world inserts doing a rhythm, continuity, pressure, ecology, contrast, or emotional job rather than acting as empty scenery?
```

- [ ] **Step 7: Run the green text audit**

Run:

```powershell
rg -n "Living Village ASMR Intercut|4-6 short subshots|regionally plausible|green where regionally plausible|pets, livestock, birds, insects|worms in soil|empty scenery" dish-to-cinematic-story-director-jkl-v2.md
```

Expected: PASS with matches in global rules, final-script contents, copyable block support, and audits.

- [ ] **Step 8: Commit**

Run:

```powershell
git add -- dish-to-cinematic-story-director-jkl-v2.md
git commit -m "fix: add JKL living village ASMR blocks"
```
