# V4 70s Viral Story Workflow Design

## Objective
Create a new reusable production workflow for Indian village food Shorts that treats 70 seconds as the final upload length, not a master edit. The workflow targets million-view behavior, Swipe-To-Watch above 90%, and Average Percentage Viewed above 120% by combining a professional story engine, high-density ASMR pacing, bright food-first visuals, and a seamless loop.

## Constraints
- Do not overwrite existing workflow files.
- Preserve the user's required 5 story blocks:
  1. The Scenic Establishing Shot
  2. The Routine or Awakening
  3. The Harvest or Preparation
  4. Detailed ASMR Cooking
  5. The Shared Meal & Cozy Climax
- Keep the hybrid aesthetic: 2D anime world, photorealistic food and utensils only in macro shots.
- Use useful rules from `v3_master_production_workflow.md` and `v3_peaceful_production_workflow.md`, but avoid prompt language that conflicts with generator safety or the peaceful channel tone.

## Selected Approach
The workflow will be a 70-second final-upload system with 5 macro story blocks. Each macro block contains several short cinematic cuts, generally 1.5-3.5 seconds each. This keeps the user's desired story shape while preserving the master workflow's retention density.

The workflow rejects the "make 70 seconds and cut later" model. Every generated second must be upload-worthy.

## Retention Strategy
- The first 0.5 seconds must contain a food, weather, or tactile sensory hook.
- Block 1 can include scenery, but it cannot begin as passive scenery.
- Every 7 seconds must contain a sensory reward: puff, tear, dip, pour, steam, crackle, rain burst, brass tap, spice grind, or bite.
- No two quiet shots may appear back-to-back.
- No shot may exceed 3.5 seconds.
- The final shot must visually restart the first shot's action or composition.

## Story Strategy
Each episode must be built around this dramatic engine:

`Someone needs comfort now; nature or circumstance delays it; careful hands transform ingredients into hot food; sharing the first bite completes the emotional loop.`

The workflow will require story stakes before prompts are written. Stakes must be simple, visible, and silent: hunger, rain delay, damp chulha, waiting guest, cold morning, festival timing, a child leaving for school, or a soaked farmer returning from fields.

## Research Strategy
Every production bundle must include a short research pass before metadata and story details are finalized. Research must cover:
- Live/trending semantic keywords for YouTube Shorts metadata.
- Dish-specific cultural details, ingredient logic, or regional serving habits.
- Comparable top-performing Shorts patterns when relevant.

The research should inform story texture and metadata, not turn the workflow into a lecture.

## Visual Strategy
The workflow will enforce a constant brightness formula:

`warm amber foreground light + saturated cool rainy or atmospheric background + reflective brass/steel + visible steam + strong food color contrast`

This prevents rainy, foggy, night, or mud-house prompts from becoming dull. Every close-up must restate the surrounding environment so generation does not drift.

## Master Workflow Rules Adopted
- Configuration matrix and de-duplication guardrail.
- Hybrid anime/photoreal food split.
- Millisecond-1 hook requirement.
- Anchor-frame thumbnail protocol.
- Scale shifting between wide, medium, close-up, and macro shots.
- Temporal consistency lock for every character.
- Ethnicity and rural Indian architecture lock.
- Dual-band ASMR.
- Environmental surrounding anchor.
- No fade-out, no aftermath, and hard loop ending.

## Master Workflow Rules Modified
The master workflow's intense wording is converted into generator-safe language:
- "violent" becomes "energetic" or "forceful-looking but peaceful."
- "aggressive" becomes "swift," "crisp," or "high-density."
- "frenzy" becomes "high-density ASMR sequence."
- "exploding droplets" becomes "bursting droplets."

This preserves retention intensity while protecting the peaceful aesthetic and negative-prompt safety.

## Deliverables
- New root workflow file: `v4_70s_viral_story_production_workflow.md`
- Existing workflow files remain unchanged.

## Self-Review
- No placeholders remain.
- The design is internally consistent: 70 seconds is the final upload, not a cut-down master.
- The 5-block structure is preserved.
- The workflow includes research, story, brightness, retention, ASMR, loop, and generator-safety requirements.

## Hardening Addendum
After a full workflow audit, the implementation should also enforce:
- Exact 70.0-second timeline checksum with no shot gaps or overlaps.
- Exactly 7 AI generation groups of 10.0 seconds or less: 0-10, 10-20, 20-30, 30-40, 40-50, 50-60, 60-70.
- A dual map system: 5 story blocks for narrative logic and 7 generation groups for AI rendering.
- Cross-group consistency locks for character, environment, weather, light, palette, props, food state, utensil state, and handoff motion.
- Reference-channel alignment notes when examples are provided.
- Finished-food or near-final food promise before 2 seconds.
- Meal abundance signal in the first 3 seconds or thumbnail anchor.
- Optional editor-added hook caption guidance, with no AI-generated text inside visual prompts.
- Separate live-researched metadata packs for YouTube Shorts and Instagram Reels.
- YouTube output: title, description, hashtags, backend tags, and pinned comment.
- Instagram output: title/cover line, description/caption, CTA, hashtags, and pinned comment.
- Platform SEO research summary with source date, keyword patterns, official guidance, and confidence level.
- Block-specific minimum cut counts based on duration.
- Literal `Millisecond 1:` first-frame hook in the first shot.
- Literal `Loop Match:` note in the final shot.
- No visible black frames inside the rendered Short.
- Mobile 9:16 safe-frame composition.
- Required per-shot fields for retention purpose, visual prompt, ASMR foley, and continuity link.
- Filled `PASS` or `FIXED` QA checklists instead of unanswered checklist questions.
- A suggested history-log JSON entry without silently modifying the config.
