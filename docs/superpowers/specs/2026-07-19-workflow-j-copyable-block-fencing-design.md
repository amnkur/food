# Workflow J Copy-Pasteable Block Fencing Design

## Goal

Make every one of the thirteen ten-second Workflow J blocks independently copy-pasteable from the final Markdown bundle without changing story content, timing, prompt payloads, continuity, character locks, or environment locks.

## Approved Format

Keep the existing single-file production bundle. Wrap each complete block in one fenced Markdown code block:

````text
```markdown
## Block N — MM:SS–MM:SS — Title

...complete block content...

**End-State Handoff:** ...
```
````

The opening fence appears immediately before the `## Block N` heading. The closing fence appears immediately after that block's `End-State Handoff`. No block content may sit outside its fence.

## Scope

- Preserve exactly thirteen blocks.
- Preserve exactly ten seconds per block and a total runtime of 02:10.
- Preserve all three subshots inside each block.
- Preserve the Character Consistency Lock and Environment/Location Consistency Lock inside every block.
- Preserve first-frame, motion, negative, standalone-video, alias, and sound-design fields.
- Keep title, story contract, global capsules, social metadata, descriptiveness audit, compliance audit, editor plan, loop note, and final director audit outside the per-block fences.
- Update the generator so regeneration reproduces the fenced structure.

## Generator Behavior

For each block iteration, the generator emits one opening ```` ```markdown ```` fence before the block heading and one closing ```` ``` ```` fence after the end-state handoff. The generator must not emit nested fences inside a block.

## Validation

Automated checks must prove:

1. There are exactly thirteen opening `markdown` fences and thirteen matching closing fences around the copyable block region.
2. Each fence contains exactly one numbered block heading.
3. Each fenced block contains exactly three subshots.
4. Each fenced block contains one Character Consistency Lock and one Environment/Location Consistency Lock.
5. Block timecodes remain contiguous from `00:00–00:10` through `02:00–02:10`.
6. All existing 39-prompt and silent-film compliance checks still pass.
7. Regenerating the bundle leaves the worktree clean.

## Non-Goals

- Do not split the bundle into thirteen separate files.
- Do not shorten, deduplicate, or move consistency payloads outside their blocks.
- Do not alter the story, characters, food process, shot design, metadata, or provider-neutral prompt behavior.
