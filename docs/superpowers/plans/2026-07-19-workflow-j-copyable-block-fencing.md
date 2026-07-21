# Workflow J Copy-Pasteable Block Fencing Implementation Plan

> **For agentic workers:** REQUIRED SUB-SKILL: Use superpowers:subagent-driven-development (recommended) or superpowers:executing-plans to implement this plan task-by-task. Steps use checkbox (`- [ ]`) syntax for tracking.

**Goal:** Make every complete ten-second Workflow J block independently copy-pasteable as one fenced Markdown block.

**Architecture:** Add one regression test that regenerates and parses the production bundle as thirteen isolated fenced sections. Make the generator own the opening and closing fence emission so the generated Markdown remains reproducible and story/prompt content is unchanged.

**Tech Stack:** Node.js ESM, built-in `node:assert`, built-in `node:child_process`, Markdown, Git.

## Global Constraints

- Preserve exactly thirteen blocks.
- Preserve exactly ten seconds per block and a total runtime of 02:10.
- Preserve all three subshots inside each block.
- Preserve one Character Consistency Lock and one Environment/Location Consistency Lock inside every block.
- Preserve all first-frame, motion, negative, standalone-video, alias, and sound-design fields.
- Keep metadata and final audit sections outside the per-block fences.
- Do not split the bundle into separate files or alter story and prompt content.

---

### Task 1: Generate Thirteen Independently Copyable Markdown Blocks

**Files:**
- Create: `test-workflow-j-copyable-blocks.mjs`
- Modify: `generate-bengali-rasgulla-workflow-j-v3.mjs`
- Regenerate: `bengali-rasgulla-workflow-j-v3.md`

**Interfaces:**
- Consumes: `node generate-bengali-rasgulla-workflow-j-v3.mjs`, which writes `bengali-rasgulla-workflow-j-v3.md`.
- Produces: thirteen top-level ```` ```markdown ```` fenced sections, each containing one complete numbered block.

- [ ] **Step 1: Write the failing regression test**

Create `test-workflow-j-copyable-blocks.mjs`:

```js
import assert from "node:assert/strict";
import fs from "node:fs";
import { spawnSync } from "node:child_process";

const generated = spawnSync(
  process.execPath,
  ["generate-bengali-rasgulla-workflow-j-v3.mjs"],
  { encoding: "utf8" },
);

assert.equal(generated.status, 0, generated.stderr || generated.stdout);

const markdown = fs.readFileSync("bengali-rasgulla-workflow-j-v3.md", "utf8");
const sections = [
  ...markdown.matchAll(/^```markdown\r?\n([\s\S]*?)^```$/gm),
].map((match) => match[1]);

assert.equal(sections.length, 13, "expected thirteen independently fenced blocks");
assert.equal((markdown.match(/^```markdown$/gm) || []).length, 13);
assert.equal((markdown.match(/^```$/gm) || []).length, 13);

sections.forEach((section, index) => {
  const number = index + 1;
  const start = index * 10;
  const end = start + 10;
  const clock = (seconds) =>
    `${String(Math.floor(seconds / 60)).padStart(2, "0")}:${String(seconds % 60).padStart(2, "0")}`;

  assert.match(
    section,
    new RegExp(`^## Block ${number} — ${clock(start)}–${clock(end)} —`, "m"),
  );
  assert.equal((section.match(/^## Block \d+ —/gm) || []).length, 1);
  assert.equal((section.match(/^\*\*Sub-shot \d+ —/gm) || []).length, 3);
  assert.equal(
    (section.match(/^- \*\*Character Consistency Lock:\*\*/gm) || []).length,
    1,
  );
  assert.equal(
    (section.match(/^- \*\*Environment\/Location Consistency Lock:\*\*/gm) || []).length,
    1,
  );
  assert.equal(
    (section.match(/^\*\*End-State Handoff:\*\*/gm) || []).length,
    1,
  );
});

const outside = markdown.replace(/^```markdown\r?\n[\s\S]*?^```$/gm, "");
assert.doesNotMatch(outside, /^## Block \d+ —/m);
assert.match(outside, /^## Social Metadata$/m);
assert.match(outside, /^## Final Director Audit$/m);

console.log("PASS: 13 independently copyable Workflow J Markdown blocks");
```

- [ ] **Step 2: Run the regression test and verify RED**

Run:

```powershell
node test-workflow-j-copyable-blocks.mjs
```

Expected: assertion failure containing `expected thirteen independently fenced blocks` because the current generator emits zero fenced block sections.

- [ ] **Step 3: Add minimal fence emission to the generator**

In `generate-bengali-rasgulla-workflow-j-v3.mjs`, define the reusable fence immediately before the block loop:

```js
const codeFence = "```";
```

Change the beginning of each emitted block from:

```js
  md += `

## Block ${number} — ${block.time} — ${block.title}
```

to:

```js
  md += `

${codeFence}markdown
## Block ${number} — ${block.time} — ${block.title}
```

Change the end-state handoff template from:

```js
**End-State Handoff:** The third sub-shot’s exact visible result becomes the next block’s starting continuity state; no face, outfit, location, object, money, inventory, recipe, deadline, or weather value changes off-screen unless the next block explicitly shows a time ellipse.
`;
```

to:

```js
**End-State Handoff:** The third sub-shot’s exact visible result becomes the next block’s starting continuity state; no face, outfit, location, object, money, inventory, recipe, deadline, or weather value changes off-screen unless the next block explicitly shows a time ellipse.
${codeFence}
`;
```

- [ ] **Step 4: Run the regression test and verify GREEN**

Run:

```powershell
node test-workflow-j-copyable-blocks.mjs
```

Expected:

```text
PASS: 13 independently copyable Workflow J Markdown blocks
```

- [ ] **Step 5: Run the complete existing structural audit**

Run:

```powershell
node --check generate-bengali-rasgulla-workflow-j-v3.mjs
node test-workflow-j-copyable-blocks.mjs
git diff --check
```

Expected: generator syntax check exits `0`; the regression test reports thirteen copyable blocks; `git diff --check` reports no whitespace errors.

- [ ] **Step 6: Confirm regeneration is deterministic**

Run:

```powershell
$before = (Get-FileHash bengali-rasgulla-workflow-j-v3.md -Algorithm SHA256).Hash
node generate-bengali-rasgulla-workflow-j-v3.mjs
$after = (Get-FileHash bengali-rasgulla-workflow-j-v3.md -Algorithm SHA256).Hash
if ($before -ne $after) { throw "Regeneration changed the generated bundle" }
```

Expected: generation reports `blocks=13 shots=39`; both SHA-256 values match and the command exits `0`.

- [ ] **Step 7: Commit the tested implementation**

Run:

```powershell
git add -- test-workflow-j-copyable-blocks.mjs generate-bengali-rasgulla-workflow-j-v3.mjs bengali-rasgulla-workflow-j-v3.md
git diff --cached --check
git commit -m "docs: make Workflow J blocks independently copyable"
```

Expected: one commit containing the regression test, generator change, and regenerated Markdown bundle.
