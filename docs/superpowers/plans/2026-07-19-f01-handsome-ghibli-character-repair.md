# F01 Handsome Ghibli Character Repair Implementation Plan

> **For agentic workers:** REQUIRED SUB-SKILL: Use superpowers:subagent-driven-development (recommended) or superpowers:executing-plans to implement this plan task-by-task. Steps use checkbox (`- [ ]`) syntax for tracking.

**Goal:** Make F01/Biren render as a handsome, unmistakably hand-drawn Ghibli-inspired Bengali father instead of a realistic or Pixar-like character.

**Architecture:** Workflow K remains the single source of truth for the immutable F01 and anti-style capsules. The existing Workflow J generator reads those capsules and expands them into every applicable block and prompt, so implementation changes the blueprint, regenerates the tracked Markdown output, and adds regression assertions around both the desired and forbidden wording.

**Tech Stack:** Markdown prompt blueprints, Node.js ES modules, built-in `node:assert`, built-in `node:child_process`, Git.

## Global Constraints

- Revise only F01/Biren's identity rendering; do not change M01 or D01.
- Preserve F01's age, height, build, Bengali identity, clothing, accessories, posture, dynamic state, actions, blocking, props, money, inventory, camera, lighting, and story timing.
- Handsomeness must arise from warmth, dignity, silhouette, and expressive hand-drawn design rather than photographic perfection.
- F01's beard and moustache must render as simplified matte ink-and-paint shapes, never individually rendered photorealistic hairs.
- Positive prompts must require hand-drawn 2D facial construction.
- Negative prompts must reject photorealistic, live-action, Pixar-like, glossy CGI, plastic, model-like, and individually haired beard rendering.
- Do not alter generator architecture or add dependencies.

---

### Task 1: Replace the upstream F01 capsule and verify every generated expansion

**Files:**
- Modify: `test-workflow-j-copyable-blocks.mjs`
- Modify: `docs/superpowers/plans/2026-07-19-last-flower-vase-workflow-k.md:69-73`
- Modify: `docs/superpowers/plans/2026-07-19-last-flower-vase-workflow-k.md:134-138`
- Regenerate: `bengali-rasgulla-workflow-j-v3.md`
- Read only: `generate-bengali-rasgulla-workflow-j-v3.mjs`

**Interfaces:**
- Consumes: `capsule("F01")` and the `Anti-Style Capsule` captured by `generate-bengali-rasgulla-workflow-j-v3.mjs`.
- Produces: a single revised F01 capsule and strengthened anti-style capsule expanded into every applicable Workflow J character lock, visible-character section, first-frame prompt, standalone prompt, and video-generation prompt.

- [ ] **Step 1: Add regression assertions for the new hand-drawn F01 language**

Append the following assertions after the existing `outside` assertions and before the final `console.log` in `test-workflow-j-copyable-blocks.mjs`:

```js
const f01HandDrawnMarkers = [
  "a strikingly handsome hand-drawn Bengali Indian father",
  "unmistakably illustrated in a warm Ghibli-inspired 2D storybook style",
  "a simple elegant nose indicated with minimal linework",
  "a strong but rounded drawn jaw",
  "one simplified matte ink-and-paint shape with soft irregular hand-drawn edges",
  "handsome through warmth, dignity, and expressive design rather than model-like realism",
  "flat hand-painted facial planes",
  "unmistakably traditional hand-drawn 2D animation",
];

for (const marker of f01HandDrawnMarkers) {
  assert.match(markdown, new RegExp(marker.replace(/[.*+?^${}()|[\]\\]/g, "\\$&")));
}

const removedF01RealismMarkers = [
  "straight defined nose bridge with a rounded narrow tip",
  "high quiet cheekbones",
  "clean strong jawline and square-rounded chin",
  "full black beard and moustache with clean cheek edges and 18 mm length",
];

for (const marker of removedF01RealismMarkers) {
  assert.doesNotMatch(
    markdown,
    new RegExp(marker.replace(/[.*+?^${}()|[\]\\]/g, "\\$&")),
  );
}

const strengthenedAntiStyleMarkers = [
  "model-like facial rendering",
  "individually rendered beard hairs",
];

for (const marker of strengthenedAntiStyleMarkers) {
  assert.match(markdown, new RegExp(marker.replace(/[.*+?^${}()|[\]\\]/g, "\\$&")));
}
```

- [ ] **Step 2: Run the regression test and confirm it fails for the missing new capsule**

Run:

```powershell
node test-workflow-j-copyable-blocks.mjs
```

Expected: exit code `1` with an assertion failure showing that `bengali-rasgulla-workflow-j-v3.md` does not match the first missing hand-drawn marker.

- [ ] **Step 3: Replace the immutable F01 capsule in Workflow K**

Replace only the backtick-delimited value after `**Immutable Identity Capsule:**` under `### F01 — Biren, Potter and Birthday-Quest Protagonist` with:

```text
F01, Biren, a strikingly handsome hand-drawn Bengali Indian father, exactly 35 years old, 176 cm tall, with a lean rope-muscled hardworking build, broad work-hardened shoulders, and a long upright silhouette; unmistakably illustrated in a warm Ghibli-inspired 2D storybook style. His medium-deep warm umber-brown skin is formed from flat luminous matte-painted color planes with no pores, photographic texture, or glossy highlights. His face uses softly simplified, appealing South Asian shapes: a gently angular oval silhouette, expressive almond-shaped dark-brown eyes drawn with warm ink lines and natural proportions, bold natural black eyebrows, a simple elegant nose indicated with minimal linework, softly sculpted illustrated cheek planes, a strong but rounded drawn jaw, and a calm closed mouth with a subtly fuller lower lip. His thick swept-back wavy black hair forms a clean hand-drawn silhouette with a few loose expressive strands. His full black beard and moustache are rendered as one simplified matte ink-and-paint shape with soft irregular hand-drawn edges, never as individually rendered photorealistic hairs. He is handsome through warmth, dignity, and expressive design rather than model-like realism. Preserve his faded indigo handloom-cotton knee-length kurta with rolled forearms, repaired right elbow and soft straight fit; off-white cotton dhoti with one narrow rust-red woven border; red-and-white checked cotton gamcha looped over his left shoulder; small worn tan leather coin pouch tied inside the waist fold; plain brass wedding ring; repaired dark-brown leather sandals; dignified forward-leaning worker posture, measured gait, steady downward craft gaze, and visibly Indian Bengali regional identity. Use delicate hand-inked line variation, subtle natural asymmetry, flat hand-painted facial planes, two-tone cel shadows, and soft watercolor texture; unmistakably traditional hand-drawn 2D animation.
```

Do not edit the adjacent `Dynamic Progression` paragraph.

- [ ] **Step 4: Strengthen the upstream anti-style capsule**

In `docs/superpowers/plans/2026-07-19-last-flower-vase-workflow-k.md`, add these comma-separated exclusions before the final period of the existing `Anti-Style Capsule`:

```text
model-like facial rendering, sculpted realistic facial anatomy, individually rendered beard hairs
```

Keep every existing exclusion intact.

- [ ] **Step 5: Regenerate Workflow J from the updated source of truth**

Run:

```powershell
node generate-bengali-rasgulla-workflow-j-v3.mjs
```

Expected: exit code `0`; `bengali-rasgulla-workflow-j-v3.md` is rewritten with the revised F01 capsule and strengthened anti-style capsule while the generator reports no validation error.

- [ ] **Step 6: Run the complete Workflow J regression test**

Run:

```powershell
node test-workflow-j-copyable-blocks.mjs
```

Expected:

```text
PASS: 13 independently copyable Workflow J Markdown blocks
```

- [ ] **Step 7: Verify scope, generated coverage, and formatting**

Run:

```powershell
git diff --check
rg -n "straight defined nose bridge with a rounded narrow tip|high quiet cheekbones|clean strong jawline and square-rounded chin|18 mm length" docs/superpowers/plans/2026-07-19-last-flower-vase-workflow-k.md bengali-rasgulla-workflow-j-v3.md
rg -n "a strikingly handsome hand-drawn Bengali Indian father|model-like facial rendering|individually rendered beard hairs" docs/superpowers/plans/2026-07-19-last-flower-vase-workflow-k.md bengali-rasgulla-workflow-j-v3.md
git diff --stat
```

Expected:

- `git diff --check` produces no output.
- The removed-marker search produces no output.
- The new-marker search finds the Workflow K source and repeated generated Workflow J expansions.
- The diff contains only the test, Workflow K blueprint, regenerated Workflow J output, and this implementation plan unless unrelated pre-existing changes are already present.

- [ ] **Step 8: Commit the implementation**

Stage only the implementation files:

```powershell
git add -- test-workflow-j-copyable-blocks.mjs docs/superpowers/plans/2026-07-19-last-flower-vase-workflow-k.md bengali-rasgulla-workflow-j-v3.md
git commit -m "fix: keep Biren hand-drawn and Ghibli inspired"
```

Expected: one commit containing the regression assertions, upstream capsule change, anti-style strengthening, and regenerated output, with unrelated workspace files left untouched.

