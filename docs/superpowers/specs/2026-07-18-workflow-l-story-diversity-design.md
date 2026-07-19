# Workflow L Story Diversity Design

## Goal

Make Workflow L generate 5-6 genuinely different, interesting, nostalgic, and emotionally legible family-food story concepts instead of surface variations of the same care story.

## Design

Workflow L will generate each concept from a memory-first causal chain:

`Specific Past Event -> Physical Evidence -> Present Trigger -> Unspoken Need -> Food Repair -> Emotional Resistance/Choice -> Embodied Acceptance -> Transformed Memory Object`

Each batch will assign unique story DNA across relationship, story engine, wound, region, dish family, weather/time, village-life context, memory-object category, resistance, acceptance action, and ending tone. No two concepts may share more than two major story-DNA values.

The batch must cover different emotional engines, including role reversal, repaired shame/regret, promise/ritual/inheritance, and at least one bittersweet story. At least one concept must avoid rain, illness, tiredness, and a simple homecoming.

The anniversary seed will be explicitly conditional and ignored unless the user requests that premise. When invoked, it will produce one directed concept plus other genuinely different concepts unless the user specifically asks for anniversary variations.

## Output Changes

Add compact fields that expose the story's causal logic:

- Emotional Story Engine
- Specific Past Event
- Physical Evidence
- Present-Day Trigger
- Emotional Resistance/Choice
- Embodied Acceptance
- Memory Object Transformation
- One-Sentence Silent Audience Test

Metadata and food-process fields remain, but cannot substitute for distinct story premises.

## Validation

Before output, Workflow L will:

1. Build a private Story-DNA matrix.
2. Compare every pair of concepts.
3. Regenerate concepts sharing more than two major axes.
4. Reject concepts that reduce to substantially the same one-sentence premise.
5. Confirm each dish repairs the exact emotional wound.
6. Confirm nostalgia is carried by a functional, recurring object rather than decorative period props.

