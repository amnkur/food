# JKL Ghibli ASMR Village Life Design

## Goal

Repair Workflow J/K/L so generated final video prompts stay Ghibli-inspired and hand-painted, treat cooking as emotional fast-paced ASMR storytelling, and include living village/nature inserts when they improve silent comprehension, beauty, rhythm, or emotional contrast.

## Problems

1. Character language still over-specifies sculpted attractiveness through terms such as cheekbones and jawline. That nudges video models toward photoreal, Pixar, glossy CGI, or fashion-model anatomy instead of soft hand-drawn Indian animation.
2. Recipe continuity exists, but cooking is not explicitly framed as the core emotional ASMR engine. The workflow can degrade into either a tutorial checklist or slow pretty cooking shots.
3. Village life is described as background texture, but there is no formal block type that protects regionally plausible living-world inserts from being deleted as non-essential scenery.

## Design

### 1. Soft Ghibli-Inspired Indian Character Standard

Replace the sculpted handsome-face default with a provider-neutral hand-drawn Indian identity standard:

- visible Indian regional identity, age, role, face, hair, skin tone, clothing, fabric, footwear, accessory, and posture
- soft expressive hand-drawn facial proportions, warm brown skin, lively eyes, simple readable nose and mouth, natural hair shape, and dignified body language
- beauty expressed through warmth, clarity, cultural specificity, cloth, gesture, care, and consistency
- no cheekbone/jawline modeling language unless the user explicitly requests realistic anatomy

Every visible-character prompt must include positive hand-painted 2D cues and anti-real/anti-3D negatives. The negative rules must reject photorealism, Pixar, Disney 3D, DreamWorks, glossy CGI, plastic skin, ray-traced skin, sculpted cheekbones, sharp jawline emphasis, fashion-model anatomy, and generic non-Indian faces.

### 2. Cooking ASMR Story Grammar

Add a global rule that cooking is not decorative and not a tutorial. Each major cooking event must be a silent mini-story:

`pre-state -> tactile action -> visible transformation -> story/emotional consequence`

Examples:

- dry grain in a brass bowl -> water pours and fingers swirl -> cloudy water clears -> the caregiver relaxes because the food can move forward
- cold batter in a small pot -> spoon folds cardamom through it -> surface becomes glossy and speckled -> the promised treat feels possible
- oil shimmering in an iron kadhai -> batter drops and crackles -> edges puff and brown -> deadline pressure sharpens because the dish is finally forming

Each important cooking event must show:

- the starting state before touch or heat
- the exact hand/tool/vessel contact
- the sound-compatible tactile motion
- the visible transformation after the action
- the story reason the transformation matters

### 3. Fast Pace Without Rushing

Add pacing rules that prevent slow recipe footage:

- calm shots are allowed only when something changes visually or emotionally
- no repeated stirring, chopping, pouring, smiling, or scenery unless each instance reveals a new state, obstacle, sensory payoff, deadline change, or emotional shift
- a block may extend the runtime only when the extra time protects comprehension, transformation, contrast, or payoff
- each sub-shot must contain one readable action or environmental change, not a static mood plate

### 4. Living Village ASMR Intercut Block

Add a formal optional block type that Workflow K may plan and Workflow J may output when it strengthens the story. It should contain 4-6 short subshots, normally 1-3 seconds each, and may be placed between cooking or story blocks.

The block must be regionally plausible and researched for the selected location. It can include greenery, crops, trees, flowers, courtyards, wells, ponds, riverbanks, monsoon paths, smoke, cloth lines, hand tools, market texture, pets, livestock, birds, insects, worms in soil, water ripples, grinding stones, bicycle bells, bangles, anklets, vessels, firewood, or other lived-in details.

The block cannot be random scenery. Each insert must do at least one job:

- show time passing
- show weather or deadline pressure
- echo a cooking texture or sound
- reveal local ecology or household life
- create contrast before/after tension
- preserve spatial continuity between locations
- make the village feel beautiful, green, high-contrast, inhabited, and full of life

### 5. Workflow Placement

Update global rules so character style, cooking ASMR grammar, pacing, and living village requirements affect all workflows.

Update Workflow K so the blueprint can plan:

- cooking ASMR mini-chains
- living village/environmental intercut opportunities
- regionally plausible greenery and life details
- pacing guardrails against slow filler

Update Workflow J so final scripts include:

- a completed Cooking ASMR Story Map
- a Living Village ASMR Intercut Plan when useful
- copyable block format support for a 4-6 subshot intercut block
- prompt audits that reject Pixar/realistic character drift, tutorial-style cooking, slow repeated actions, and empty scenery

## Out of Scope

- No provider-specific video platform rules.
- No fixed runtime or fixed number of blocks.
- No change to the zero-speech rule.
- No requirement that every story must include animals or insects if the selected region, season, household, or food story does not support them.

## Acceptance Criteria

1. The director no longer uses cheekbones/jawline as default character attractiveness requirements.
2. The director explicitly rejects Pixar/real/3D face drift and sculpted model anatomy in visible-character prompts.
3. Every major cooking beat is required to use the fast emotional ASMR mini-story grammar.
4. Workflow K plans cooking ASMR mini-chains and living village intercut opportunities.
5. Workflow J output sections include cooking ASMR and living village planning/audit requirements.
6. The copyable block format supports an earned living village intercut block with 4-6 short subshots.
7. Audits reject slow repeated cooking, empty scenery, tutorial framing, and unsupported beauty words.
8. All changes remain provider-neutral.
