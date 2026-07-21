# J/K/L V2 Prompt Descriptiveness Repair Implementation Plan

> **For agentic workers:** REQUIRED SUB-SKILL: Use superpowers:subagent-driven-development (recommended) or superpowers:executing-plans to implement this plan task-by-task. Steps use checkbox (`- [ ]`) syntax for tracking.

**Goal:** Make every Workflow J video prompt concrete, cinematic, complete, and independently generatable without changing Workflow L/K story architecture.

**Architecture:** Strengthen the existing global standalone-prompt rule, define the missing Workflow J descriptiveness lock, replace the underspecified copyable-block schema, and add a prompt-by-prompt rejection audit. Keep all behavior in the existing standalone Markdown director file.

**Tech Stack:** Markdown prompt specification, PowerShell verification, UTF-8 text.

## Global Constraints

- Modify only `dish-to-cinematic-story-director-jkl-v2.md`.
- Preserve Workflow L research, Workflow K blueprinting, story architectures, routing, recipe verification, and metadata behavior.
- Every sub-shot prompt must carry all applicable generation details internally.
- Block consistency locks are planning aids and must never substitute for prompt payload.
- Concrete visible evidence must support adjectives such as “beautiful,” “cinematic,” and “premium.”
- Preserve valid UTF-8 punctuation.

---

### Task 1: Enforce Complete Standalone Workflow J Prompts

**Files:**
- Modify: `dish-to-cinematic-story-director-jkl-v2.md`
- Reference: `docs/superpowers/specs/2026-07-19-jkl-prompt-descriptiveness-repair-design.md`

**Interfaces:**
- Consumes: Existing Global Rule 8, Workflow J delivery bundle, block template, prompt-accuracy rules, and final audit.
- Produces: A self-contained Markdown contract used whenever Workflow J generates final video prompts.

- [ ] **Step 1: Run the pre-change contract check and verify it fails**

Run:

```powershell
$text = Get-Content -Raw -Encoding UTF8 'dish-to-cinematic-story-director-jkl-v2.md'
$required = @(
  '## J5A. Non-Negotiable Prompt Descriptiveness Lock',
  'Block locks are planning and audit summaries, not prompt payload.',
  '**Composition and Camera:**',
  '**Lighting, Palette, and Material Rendering:**',
  '**Visible A -> B -> C Action:**',
  '## J9A. Prompt-by-Prompt Descriptiveness Audit',
  '**Sub-shot 3',
  '**Sub-shot 4'
)
$missing = $required | Where-Object { -not $text.Contains($_) }
if ($missing.Count -eq 0) { throw 'Pre-change check unexpectedly passed.' }
$missing
```

Expected: prints the missing contract markers and does not report an unexpected pass.

- [ ] **Step 2: Strengthen Global Rule 8**

Add requirements that each prompt explicitly describes:

```md
- camera angle, height, subject placement, composition, depth, focus, and lens feeling
- foreground, middle-ground, and background as applicable
- gaze, facial expression, light source/direction/softness, color contrast, palette, and material rendering
- food quantity, vessel scale, color, texture, moisture, heat, steam, and doneness when food is visible
```

Add:

```md
Words such as `beautiful`, `cinematic`, `premium`, `lush`, `emotional`, or `detailed` never satisfy a visual requirement by themselves. Translate each into visible evidence: composition, light, color, material, texture, motion, expression, atmosphere, or spatial depth.
```

- [ ] **Step 3: Define the missing Workflow J descriptiveness lock**

Insert `## J5A. Non-Negotiable Prompt Descriptiveness Lock` immediately before `## J6. Copyable Block Format`.

Require each prompt to include, in prose rather than external references:

```md
1. Composition and Camera
2. Place, Period, and Atmosphere
3. Character Rendering and Body Mechanics
4. Spatial and Continuity Anchors
5. Visible A -> B -> C Action
6. Food and Material Specificity
7. Lighting, Palette, and Painterly Finish
8. Sound-Compatible Visible Motion
9. Shot-Specific Negatives and Anti-Speech Clause
```

State exactly:

```md
Block locks are planning and audit summaries, not prompt payload. Repeat every applicable locked fact inside every individual `Video Generation Prompt`. Never use `same character`, `same location`, `same outfit`, `as before`, `as above`, or any equivalent dependency in place of a full description.
```

- [ ] **Step 4: Replace the copyable sub-shot schema**

Preserve the block metadata and consistency locks, then add:

```md
**Prompt Payload Reminder:** The Block Consistency Lock is not passed to the video generator. Expand every applicable fact below inside each standalone prompt.
```

For each sub-shot template, use these planning fields:

```md
**Composition and Camera:**
**Place, Period, and Atmosphere:**
**Visible Character and Body Mechanics:**
**Objects, Ingredients, and Starting State:**
**Visible A -> B -> C Action:**
**Lighting, Palette, and Material Rendering:**
**Continuity and Safety Negatives:**
Video Generation Prompt: [merge every applicable field above into one fluent, framing-first, independently generatable prompt ending with the full anti-speech clause.]
Sound Design: Foreground: [specific transient]. Background: [continuous ambience, no audible words].
```

Show Sub-shots 1–3 as required normal slots and Sub-shot 4 as conditional. State that a two-shot block is allowed only for two deliberate longer emotional beats and must include a `Two-Shot Exception Reason`.

- [ ] **Step 5: Add the prompt-by-prompt rejection audit**

Insert `## J9A. Prompt-by-Prompt Descriptiveness Audit` after recipe and prompt accuracy. Require the director to inspect each prompt in isolation and rewrite it if any applicable field is missing, if vague adjectives replace visible evidence, or if it relies on another section.

Add corresponding yes/no checks to `J11. Final Director Audit` for:

```md
- Is every video prompt independently generatable without its block lock or any previous prompt?
- Does every prompt specify concrete composition, spatial depth, lighting, palette, and material detail when applicable?
- Are every visible character's identity, clothing, pose, gaze, expression, and body mechanics explicit?
- Does every action prompt show a visible starting state, exact physical movement, and visible end state?
- Are food shots specific about quantity, vessel scale, color, texture, moisture, heat, steam, and doneness as applicable?
- Has every unsupported beauty adjective been replaced or supported by visible evidence?
```

- [ ] **Step 6: Run the post-change structural verification**

Run:

```powershell
$text = Get-Content -Raw -Encoding UTF8 'dish-to-cinematic-story-director-jkl-v2.md'
$required = @(
  '## J5A. Non-Negotiable Prompt Descriptiveness Lock',
  'Block locks are planning and audit summaries, not prompt payload.',
  '**Composition and Camera:**',
  '**Lighting, Palette, and Material Rendering:**',
  '**Visible A -> B -> C Action:**',
  '## J9A. Prompt-by-Prompt Descriptiveness Audit',
  '**Sub-shot 3',
  '**Sub-shot 4'
)
$missing = $required | Where-Object { -not $text.Contains($_) }
if ($missing.Count -gt 0) { throw "Missing markers: $($missing -join ', ')" }
if ($text.Contains('â€”') -or $text.Contains('â€“') -or $text.Contains('â€œ') -or $text.Contains('â€')) {
  throw 'Literal mojibake marker found.'
}
$fences = ([regex]::Matches($text, '(?m)^```')).Count
if ($fences % 2 -ne 0) { throw "Unbalanced Markdown fences: $fences" }
'PASS: descriptiveness contract present, UTF-8 intact, Markdown fences balanced.'
```

Expected:

```text
PASS: descriptiveness contract present, UTF-8 intact, Markdown fences balanced.
```

- [ ] **Step 7: Review scope and diff**

Run:

```powershell
git diff --check -- 'dish-to-cinematic-story-director-jkl-v2.md'
git diff --stat -- 'dish-to-cinematic-story-director-jkl-v2.md'
git diff -- 'dish-to-cinematic-story-director-jkl-v2.md'
```

Expected: no whitespace errors; changes are limited to standalone prompt descriptiveness, the Workflow J block schema, and its audit.

- [ ] **Step 8: Commit the implementation**

```powershell
git add -- 'dish-to-cinematic-story-director-jkl-v2.md' 'docs/superpowers/plans/2026-07-19-jkl-prompt-descriptiveness-repair.md'
git commit -m "fix: enforce descriptive Workflow J prompts"
```
