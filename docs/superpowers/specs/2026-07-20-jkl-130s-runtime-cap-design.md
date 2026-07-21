# JKL 130s Runtime Cap Design

## Goal

Update the director so Workflow J final videos never exceed 2 minutes 10 seconds: 130 seconds total, normally expressed as a maximum of 13 copyable 10-second blocks.

## Problem

The director still contains older beat-earned runtime language that allows 140-180 seconds, extension beyond 180 seconds, and a "no fixed ceiling" estimate. That now conflicts with the channel requirement.

## Design

- Set a hard maximum runtime of 130 seconds.
- Set a hard maximum block count of 13 ten-second blocks.
- Allow fewer blocks when the silent story is complete.
- Keep completeness and pacing rules: the story must remain understandable without speech, but weak scenic/editor inserts must be removed or compressed before exceeding 13 blocks.
- Replace previous runtime guidance with:
  - simple story: approximately 70-90 seconds
  - goal-driven story: approximately 90-110 seconds
  - complex emotional journey: approximately 110-130 seconds maximum
- If a beat inventory appears to require more than 13 blocks, the director must restructure: combine compatible minor beats, use faster ASMR mini-chains, sharpen the opening, remove weaker inserts, or simplify the premise. It must not extend runtime.

## Acceptance Criteria

1. No director rule permits 140-180 seconds or extension beyond 180 seconds.
2. No director rule says runtime has no fixed ceiling.
3. Global runtime rules state 130 seconds / 13 blocks is the maximum.
4. Workflow J runtime rules state the same maximum.
5. Workflow K block map stops at 13 blocks and says to restructure if more is needed.
6. The director still protects completeness and fast pacing under the cap.
