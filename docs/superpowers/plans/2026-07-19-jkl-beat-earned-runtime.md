# J/K/L Beat-Earned Runtime Implementation Plan

> **For agentic workers:** REQUIRED SUB-SKILL: Use superpowers:subagent-driven-development (recommended) or superpowers:executing-plans to implement this plan task-by-task. Steps use checkbox (`- [ ]`) syntax for tracking.

**Goal:** Make visually necessary story beats determine runtime while preventing slow, padded, or compressed final scripts.

**Architecture:** Add one global beat-earned-runtime contract, then enforce it at Workflow L concept selection, Workflow K block allocation, and Workflow J final scripting. Remove fixed six-to-thirteen-block and 130-second ceilings while preserving ten-second blocks, fast microshots, existing story architectures, research gates, and standalone prompt descriptiveness.

**Tech Stack:** Markdown prompt specification, PowerShell structural verification, UTF-8 text.

## Global Constraints

- Modify only `dish-to-cinematic-story-director-jkl-v2.md`.
- Preserve `kadhi-chawal-workflow-j-v2.md` unchanged.
- Preserve all existing story architectures, research gates, recipe verification, Story-DNA inheritance, prompt descriptiveness, metadata behavior, and ten-second block organization.
- Runtime may extend beyond 130 seconds only when visually necessary beats earn the extension.
- Pacing must never feel slow; every retained block must add comprehension, causality, pressure, progress, reversal, transformation, payoff, or loop resolution.
- Do not use narration, dialogue, subtitles, or readable text to repair silent-story clarity.

## Spec Coverage Mapping

- **Adaptive Runtime:** Task 1, Steps 2–5 remove fixed ceilings and apply guided, beat-earned ranges across L/K/J.
- **Mandatory Private Beat Inventory:** Task 1, Steps 2–5 define the inventory globally and require it before L/K/J runtime selection.
- **Block Allocation:** Task 1, Steps 2 and 4 enforce one dominant job per block and split major causal changes.
- **Fast-Pacing Protection:** Task 1, Steps 2, 4, and 5 require new information or change in every block and reject padding.
- **Silent-Comprehension Checkpoints:** Task 1, Steps 2, 4, and 5 enforce the 0–3-second, first-20-second, midpoint, pre-climax, and ending checks.
- **Completeness and Density Audits:** Task 1, Steps 2–6 implement compression, removal, silent-retelling, pacing, beauty-with-purpose, and food-completeness checks.

---

### Task 1: Add and Enforce Beat-Earned Runtime

**Files:**
- Modify: `dish-to-cinematic-story-director-jkl-v2.md`
- Reference: `docs/superpowers/specs/2026-07-19-jkl-beat-earned-runtime-design.md`

**Interfaces:**
- Consumes: Global watchability rules, Workflow L concept format/audit, Workflow K adaptive block map/audit, and Workflow J runtime/final audit.
- Produces: One consistent runtime-selection and pacing contract across L, K, and J.

- [ ] **Step 1: Run the pre-change structural test**

```powershell
$text = Get-Content -Raw -Encoding UTF8 'dish-to-cinematic-story-director-jkl-v2.md'
$required = @(
  '## 23. Beat-Earned Runtime and Fast Pacing',
  'Mandatory private beat inventory',
  'Typical simple story: approximately 80–100 seconds',
  'Remove-this-block test',
  'Silent-retelling test',
  'Beauty-with-purpose test',
  'Do not compress `journey -> failed attempt -> sacrifice -> exchange -> return`'
)
$missing = $required | Where-Object { -not $text.Contains($_) }
if ($missing.Count -eq 0) { throw 'Pre-change test unexpectedly passed.' }
'EXPECTED RED'
$missing
```

Expected: `EXPECTED RED` followed by missing markers.

- [ ] **Step 2: Add the global beat-earned-runtime contract**

Insert `## 23. Beat-Earned Runtime and Fast Pacing` before the analytics feedback loop and renumber analytics to `## 24`.

The section must include:

```md
- Determine runtime only after completing a private beat inventory.
- Typical simple story: approximately 80–100 seconds.
- Typical goal-driven story: approximately 100–140 seconds.
- Complex journey, economic quest, or outcome-first mystery: approximately 140–180 seconds when earned.
- Longer than 180 seconds only when every additional block remains essential.
- Each ten-second block has one dominant story job.
- Two compatible minor beats may share a block only when neither requires its own setup, choice, obstacle, consequence, or reaction.
- Major causal changes receive separate readable blocks.
- Do not compress `journey -> failed attempt -> sacrifice -> exchange -> return`.
- Do not compress `preparation -> transformation -> deadline convergence -> arrival -> serving`.
```

Add the applicable twenty-beat private inventory from the approved design and architecture-specific substitution rule.

Add explicit `Compression test`, `Remove-this-block test`, `Silent-retelling test`, `Pacing test`, `Beauty-with-purpose test`, and `Food-completeness test`.

- [ ] **Step 3: Enforce runtime completeness in Workflow L**

Replace:

```md
**Runtime and Block Count:** [director-chosen, max 13 blocks / 130 seconds]
```

with:

```md
**Mandatory Beat Inventory:** [list every applicable visually necessary beat]
**Runtime and Block Count:** [beat-earned estimate; no fixed ceiling; explain why this number is complete but not padded]
**Compression Risk:** [major beats that must receive separate blocks]
```

Add L6 audit questions verifying that runtime follows the inventory, major causal changes are not compressed, silent retelling works, and no removable/padded block is planned.

- [ ] **Step 4: Enforce runtime completeness in Workflow K**

Require `Runtime and Pacing Plan` to include:

```md
- Mandatory Beat Inventory
- Beat-to-Block Allocation
- Silent-Comprehension Checkpoints
- Compression Risks and Required Splits
- Removal-Test Results
- Why the Runtime Is Complete but Not Slow
```

Replace `Choose 6–13 ten-second blocks` with beat-earned allocation instructions and guided runtime ranges. Keep ten-second blocks and the existing story-job table, but replace the fixed `7–13 if earned` row with `Continue until every mandatory beat is allocated; stop when the next block would be removable`.

Add K8 checks for multi-major-beat compression, first-20-second clarity, midpoint change, removal test, and beauty with purpose.

- [ ] **Step 5: Enforce runtime completeness in Workflow J**

Replace J3’s fixed range and ceiling with:

```md
- Complete the mandatory private beat inventory before choosing runtime.
- Inherit K's beat-to-block allocation when present; do not silently shorten it.
- Use the guided runtime ranges without treating them as quotas.
- Extend beyond 180 seconds only when every added block is indispensable.
- Never select the minimum structure merely because it is permitted.
- Give each major causal change a separate readable block.
- Split any block containing multiple setup/choice/obstacle/consequence/reaction changes.
```

Retain fast microshot guidance and the instruction to protect the non-food mission.

Add final-audit questions covering the twenty-second checkpoint, midpoint change, compression test, removal test, silent retelling, fast pacing, beauty with purpose, and complete food process.

- [ ] **Step 6: Run the post-change structural test**

```powershell
$text = Get-Content -Raw -Encoding UTF8 'dish-to-cinematic-story-director-jkl-v2.md'
$required = @(
  '## 23. Beat-Earned Runtime and Fast Pacing',
  'Mandatory private beat inventory',
  'Typical simple story: approximately 80–100 seconds',
  'Remove-this-block test',
  'Silent-retelling test',
  'Beauty-with-purpose test',
  'Do not compress `journey -> failed attempt -> sacrifice -> exchange -> return`',
  '**Mandatory Beat Inventory:**',
  '**Compression Risk:**',
  'Why the Runtime Is Complete but Not Slow'
)
$forbidden = @(
  'max 13 blocks / 130 seconds',
  'Choose 6–13 ten-second blocks',
  'Director chooses 6–13 blocks, maximum 130 seconds'
)
$missing = $required | Where-Object { -not $text.Contains($_) }
$presentForbidden = $forbidden | Where-Object { $text.Contains($_) }
if ($missing.Count -gt 0) { throw "Missing markers: $($missing -join ', ')" }
if ($presentForbidden.Count -gt 0) { throw "Old ceilings remain: $($presentForbidden -join ', ')" }
$fences = ([regex]::Matches($text, '(?m)^```')).Count
if ($fences % 2 -ne 0) { throw "Unbalanced Markdown fences: $fences" }
if ($text.Contains('â€”') -or $text.Contains('â€“') -or $text.Contains('â€œ') -or $text.Contains('â€')) {
  throw 'Literal mojibake marker found.'
}
'PASS: beat-earned runtime present, fixed ceilings absent, UTF-8 intact, Markdown balanced.'
```

Expected:

```text
PASS: beat-earned runtime present, fixed ceilings absent, UTF-8 intact, Markdown balanced.
```

- [ ] **Step 7: Verify scope and preserve the user sheet**

```powershell
git diff --check -- 'dish-to-cinematic-story-director-jkl-v2.md'
git diff --stat -- 'dish-to-cinematic-story-director-jkl-v2.md'
git status --short
```

Expected: the workflow and this plan are the only implementation changes; `kadhi-chawal-workflow-j-v2.md` remains untracked and unmodified.

- [ ] **Step 8: Commit**

```powershell
git add -- 'dish-to-cinematic-story-director-jkl-v2.md' 'docs/superpowers/plans/2026-07-19-jkl-beat-earned-runtime.md'
git commit -m "fix: make JKL runtime beat earned"
```
