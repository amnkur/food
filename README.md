# Food Shorts Content Workflow

This repository contains a prompt-driven workflow for creating cozy Indian vegetarian YouTube Shorts featuring a Hybrid Style (3D stylized characters and 90% photorealistic food). It is designed as a repeatable content engine: choose the next unused food concept from a JSON state file, generate a character-led trend analysis package, then expand it into a complete portrait video production brief.

The workflow is optimized for YouTube posting, with `Stayed to watch >80%` used as an internal creative target. This is not a guaranteed platform outcome; it is a production standard for sharpening first-frame clarity, first motion, story curiosity, pacing, payoff, and replay loop while using one of four fixed Shorts lengths: 40, 45, 50, or 60 seconds.

## Repository Structure

| Path | Purpose |
| --- | --- |
| `food_series_config.json` | Stateful content ledger for the current series, episode index, available dishes, weather moods, utensil accents, story templates, character archetypes, history of used combinations, and post-upload analytics. |
| `automated_series_generator_workflow.md` | Main orchestration workflow. Reads the JSON config, selects the next available combination, produces a trend package, and returns an updated config block. |
| `scenario_trend_config_workflow.md` | Scenario-directed workflow. Use when you specify a dish, character, or situation and want a trend-analysis block plus an updated `food_series_config.json` block. |
| `food_trend_analysis_workflow.md` | Single-idea trend analysis prompt for manually analyzing a vegetarian food seed. |
| `food_portrait_video_production_workflow.md` | Converts a trend package into a full YouTube Shorts asset bundle with titles, description, hashtags, image prompt, scene prompts, foley, overlays, and loop strategy. |
| `analytics_feedback_workflow.md` | Feedback loop workflow. Processes post-upload video analytics and updates `food_series_config.json` state, archiving underperforming assets. |
| `character_reference_prompt.md` | Prompt for generating a story-fit character reference image for the selected episode lead character(s). |
| `output/` | Stores generated artifacts, including markdown production briefs and rendered video files. |

## Current Workflow

### 1. Maintain the series state

`food_series_config.json` is the source of truth for what has already been used.

It tracks:

- Current active series name.
- Current episode index and total episodes in the series.
- Available, active, and previously used matrix variables.
- Available story templates and character archetypes.
- A `history_log` of generated combinations.
- A `post_upload_analytics` log for actual Shorts results after publishing.

The main combination formula is:

```text
1 Core Vegetarian Dish + 1 Weather Mood Layer + 1 Traditional Utensil Accent + 1 Story Template + 1 Story-Fit Charismatic Character Archetype
```

Example combination code:

```text
1+A+X+S1+C1
```

This maps to:

- Dish `1`: Masala Khichdi
- Weather `A`: Heavy Monsoon Rain
- Utensil `X`: Traditional Clay Handi
- Story template `S1`: Storm Outside, Warmth Inside
- Character archetype `C1`: Grandmother

### 2A. Automated flow: generate the next series concept

Use `automated_series_generator_workflow.md` with the current contents of `food_series_config.json`.

The generator should:

- Read the current config.
- Filter only variables with `"status": "available"`.
- Increment `current_episode_index` when still inside the current series.
- Start a new thematic series and reset the episode index if the current series is complete.
- Choose a story template and character archetype by scoring dish, mood, weather, utensil, emotional hook, and likely Shorts retention appeal.
- Generate three competing first-hook candidates before committing to the final production concept.
- Select a combination that does not already exist in `history_log`.
- Return two blocks:
  - `BLOCK 1`: Detailed trend analysis output.
  - `BLOCK 2`: Full updated JSON config to overwrite `food_series_config.json`.

After generation, replace `food_series_config.json` with the full JSON returned in `BLOCK 2`.

### 2B. Scenario-directed flow: specify dish, character, or situation

Use `scenario_trend_config_workflow.md` when you want to force a specific dish, character, or situation instead of letting the automated generator choose everything.

Example input:

```text
Dal Tadka with grandmother during rainy midnight storm
```

That workflow returns:

- `BLOCK 1`: the same detailed trend-analysis package expected by `food_portrait_video_production_workflow.md`.
- `BLOCK 2`: a complete updated `food_series_config.json` block. If the dish or character is missing from the config, the workflow adds it; otherwise it marks the matching entry active and appends a new `history_log` entry.

Scenario-directed steps:

1. Open `food_series_config.json`.
2. Provide both the scenario text and the full current config to `scenario_trend_config_workflow.md`.
3. Let the workflow parse the requested dish, character, weather, utensil, and story template.
4. If the scenario omits weather, utensil, or story template, let the workflow choose the strongest available match.
5. Review `BLOCK 1` for the trend package, especially `Best Hook Chosen`, `Frame-1 Score`, `Recommended Length Seconds`, and `Character Continuity Lock`.
6. Replace `food_series_config.json` with the full JSON returned in `BLOCK 2`.
7. Pass `BLOCK 1` into `food_portrait_video_production_workflow.md`.

### 3. Produce the character-led video asset bundle

Pass `BLOCK 1` from either the automated flow or the scenario-directed flow into `food_portrait_video_production_workflow.md`.

Attach the selected episode character reference image at this step. This is the best time to attach it because the production workflow writes the starting still prompt and every video part prompt, so the image can be used consistently across the whole episode.

That workflow creates a complete Shorts production package:

- Three title options, with one best upload title.
- Feed-first distribution mode.
- Search-optimized description.
- Research and upload hashtags.
- Starting still image prompt with the selected charismatic lead character(s), weather mood, and collection action.
- Attached character reference image usage for consistent character identity.
- Story template rationale and character archetype rationale.
- Three first-hook candidates and one best hook choice.
- 40, 45, 50, or 60 second story-first scene structure.
- Independent AI video generator prompts with exact part timestamps.
- Character continuity sheet.
- Retention handoff with frame-1 image, first motion, visible sound source, overlay, 3-second reason-to-stay, swipe-away risk, first-frame fix, and loop-back device.
- 5-beat story spine and retention beat map every 5-7 seconds.
- Mid-video re-hook between 28-35 seconds.
- Title/frame/overlay alignment check.
- Visual comment trigger built into the ending.
- Environmental gathering sequence before cooking.
- Continuity handoffs between parts.
- Promise-payoff check.
- Strict food ASMR foley plan with scene-locked tactile sounds.
- Scene-locked sound QA confirming every sound has a visible source.
- Hindi/Hinglish opening text overlays.
- Loop-back strategy.
- Visual style QA for the Hybrid Style, high-contrast, colorfully vibrant output.
- Pinned comment.
- Global negative prompt.

### 4. Save generated outputs

Generated production briefs should be saved in `output/` as markdown files.

Suggested naming:

```text
output/<dish-or-topic-slug>.md
```

Rendered videos should also live in `output/`.

Example current outputs:

- `output/masalaKhichadi.md`
- `output/MasalaKhichadi.mp4`

## Manual Trend Analysis Option

For one-off content ideas, use `food_trend_analysis_workflow.md` directly.

Input a single vegetarian food seed, such as:

```text
Masala Khichdi in rain
Dal Tadka on Chulha
Pani Puri prep
```

The prompt returns exactly one retention-optimized opportunity block. That block can then be passed into `food_portrait_video_production_workflow.md`.

## State Management Rules

When updating `food_series_config.json`:

- Mark selected matrix items as `"active"` after they are used.
- Do not reuse any combination code already present in `history_log`.
- Append a new `history_log` entry for every generated episode.
- Include timestamp, series name, episode number, combination code, dish, weather, utensil, story template, character archetype, and best hook type.
- Keep JSON valid and fully replaceable.

Recommended history entry shape:

```json
{
  "timestamp": "2026-06-18T20:15:00Z",
  "series_name": "Monsoon Comforts",
  "episode": 1,
  "combination_used": "1+A+X+S1+C1",
  "dish": "Masala Khichdi",
  "weather": "Heavy Monsoon Rain",
  "utensil": "Traditional Clay Handi",
  "story_template": "Storm Outside, Warmth Inside",
  "character_archetype": "Grandmother",
  "best_hook_type": "weather/problem hook",
  "frame_1_score": 9,
  "recommended_length_seconds": 45
}
```

After upload, append one entry to `post_upload_analytics`:

```json
{
  "timestamp": "2026-06-19T12:00:00Z",
  "episode": 2,
  "combination_used": "2+C+Y+S9+C7",
  "upload_title": "Rainy Night Dal Tadka on Chulha",
  "video_length_seconds": 45,
  "first_hook_type": "weather/problem hook",
  "story_template": "Damp Chulha Challenge",
  "character_archetype": "Village Cook",
  "frame_1_score": 9,
  "viewed_vs_swiped_rate": null,
  "average_percentage_viewed": null,
  "average_view_duration_seconds": null,
  "replay_signal": null,
  "likes": null,
  "comments": null,
  "shares": null,
  "saves": null,
  "specific_food_memory_comments": [],
  "notes": ""
}
```

## Content Constraints

All generated content should follow these constraints:

- Indian vegetarian food only.
- Portrait 9:16 format.
- 40, 45, 50, or 60 seconds total. Do not generate 28-second, 30-second, 35-second, or other durations.
- Four or five self-contained parts, with timing adjusted to the selected 40s, 45s, 50s, or 60s length.
- Hybrid Style: 3D stylized character animation style, clay-sculpted look (soft clay-sculpted features, large expressive eyes, simple outlines, clean non-photoreal hands, and no realistic skin texture) for characters, and 90% realistic food photography style (photorealistic textures, glistening oils/sauces, realistic volumetric steam, and highly appetizing details) for food.
- Every generated still and video prompt must explicitly lock this Hybrid Style: 3D stylized animation look for characters, 90% realistic food photography style for dishes, high contrast, vibrant Indian colors, and rich volumetric lighting.
- A story-fit charismatic lead character or character pair selected for the episode, such as a grandmother, mother-child pair, elderly couple, young woman, husband-wife pair, siblings, village cook, or another emotionally strong Indian vegetarian food lead.
- Choose the lead character(s) by analyzing the dish, weather mood, emotional angle, collection task, and likely Shorts retention appeal. Do not default to husband-wife unless that pairing is the strongest fit.
- Every story must pass a story research and engagement gate before hook selection: identify the food memory, cultural habit, seasonal trigger, character desire, visible conflict, emotional contrast, novelty, sensory payoff, and why the audience should care.
- The story must feel researched and specific to the dish and setting, not generic cooking. Include concrete ingredient habits, serving habits, utensil choices, weather behaviors, household rituals, or regional memory cues where appropriate.
- If a scenario is weak for Shorts, improve it while preserving the requested dish and character intent. Strengthen the weather pressure, visible problem, emotional contrast, story template, utensil action, or serving payoff instead of accepting a flat idea.
- Use `Story Strategy` for the research/template/why-it-matters reasoning, and `Retention Audit` for the first-frame, pacing, hook, re-hook, comment trigger, and loop checks. Avoid duplicating the same reasoning in multiple sections.
- Use the attached character reference image whenever running `food_portrait_video_production_workflow.md`.
- Preserve the reference image's faces, clothing colors, hairstyles, body proportions, age impression, props, and emotional warmth across every generated still and video part.
- Character-led story arc: weather trigger, ingredient/item collection, shared preparation, cooking transformation, serving payoff.
- Collection actions should match the selected weather, mood, monsoon, and environment.
- First frame must show a concrete human action, food object, visible sound source, or emotional expression.
- Do not start with scenic-first zoom-outs or wide establishing shots. Any zoom-out, pull-back, pan-in, or environment reveal must begin on a clear foreground action, food object, visible sound source, or emotional expression; reveal the colorful environment only after the hook is readable.
- By 3 seconds, the viewer must have a clear reason to stay.
- Every story needs a tiny entertaining objective or problem, not just beautiful cooking.
- Every story must select a reusable story template, such as storm outside/warmth inside, ingredient almost lost, power cut cooking, festival prep rush, unexpected guest plate, childhood memory recreated, last papad problem, damp chulha challenge, or market basket rescue.
- Every story must compare three first-hook candidates before production: character action hook, food texture hook, and weather/problem hook.
- The best hook must be chosen before writing the final video asset bundle, with a clear swipe-away risk and first-frame fix.
- Every story must include a `frame_1_score` from 1-10. Scores below 8 must be rejected and revised before production.
- Every story must choose `recommended_length_seconds` as exactly 40, 45, 50, or 60, with a clear reason and a cut plan if pacing feels slow.
- Every story must include one pattern interrupt between 15-20 seconds, such as a lid jump, papad break, lamp flicker, spice tin spill, steam reveal, rolling ingredient, or sudden weather action.
- Every story must end with a visual comment choice, not only a pinned comment, such as papad vs achar, ghee or no ghee, clay handi vs iron kadhai, or soft rice vs grainy rice.
- Every story must include AI artifact guardrails: no changing character face, no extra hands, no melting utensils, no food morphing into unrelated objects, no text artifacts, and no mouth movement.
- Every Short needs a fresh retention beat every 5-7 seconds.
- Every Short must follow the 5-beat spine: 0-4s hook/problem, 4-12s lead character reaction and collection start, 12-25s obstacle/playful task with 15-20s pattern interrupt, 25-45s cooking transformation with a mid-video re-hook between 28-35s, and a final serving payoff, visual comment trigger, and loop-back within the selected 40s, 45s, 50s, or 60s duration.
- The title, first frame, and first overlay must promise the same dish, mood, and story problem.
- No spoken audio of any kind: no narration, voiceover, dialogue, whispering, verbal calls, crowd chatter, market chatter, radio voices, lyrics, chanting, singing with words, TTS, lip-sync, mouth-moving speech, or generated speech artifacts.
- Every sound must be tied to a visible object or action.
- Each video part must include a timestamped `Scene-Locked Sound Map`.
- Audio style must be strict food ASMR foley: close, tactile, clean, scene-locked practical sounds only. No generic ambience, no invisible sound source, no spoken audio, and no music overpowering foley. Music is optional and must stay extremely low.
- Allowed sounds include visible rain, cutting, sizzling, steam, utensil movement, footsteps, basket handling, chulha crackle, water pouring, plate placement, and papad crunch.
- Disallowed sounds include generic ambience, off-screen speech, market chatter, radio, singing, narration, verbal calls, lyrics, chanting, voice artifacts, or any sound without a visible source.
- Strong first-frame visual clarity for Shorts retention.
- A loop-back ending that visually and sonically connects to the opening frame.

## Recommended End-to-End Runs

### Flow A: Automated next episode

Use this when you want the system to choose the next unused combination from the config.

1. Open `food_series_config.json`.
2. Run `automated_series_generator_workflow.md` with the current config.
3. Review `BLOCK 1`, especially the selected dish, story template, character archetype, best hook, frame-1 score, and recommended length.
4. Replace `food_series_config.json` with the full JSON returned in `BLOCK 2`.
5. Generate the story-fit character reference image using `character_reference_prompt.md`, based on the selected character archetype and continuity lock.
6. Save the character reference image in `output/`.
7. Send `BLOCK 1` into `food_portrait_video_production_workflow.md` and attach the selected character reference image in the same run.
8. Save the resulting production brief into `output/`.
9. Generate the starting still image from the still prompt, using the attached character reference image.
10. Generate each timestamped video part from the scene prompts, preserving the same character identity and same clothing details across every part.
11. Edit the parts together with the recommended foley, overlays, hashtags, pinned comment, and loop strategy.
12. Export the final portrait video into `output/`.
13. After publishing, run `analytics_feedback_workflow.md` to feed performance data back into the state ledger (Flow C).

### Flow B: Scenario-directed episode

Use this when you want to specify the dish, character, mood, or story situation.

1. Write the scenario in plain language.

```text
Dal Tadka with grandmother during rainy midnight storm
```

2. Open `food_series_config.json`.
3. Run `scenario_trend_config_workflow.md` with both the scenario text and the current config.
4. Review `BLOCK 1`, especially how the workflow parsed the dish, character, weather, utensil, story template, best hook, frame-1 score, and recommended length.
5. Replace `food_series_config.json` with the full JSON returned in `BLOCK 2`.
6. Generate the story-fit character reference image using `character_reference_prompt.md`, based on the selected character archetype and continuity lock.
7. Save the character reference image in `output/`.
8. Send `BLOCK 1` into `food_portrait_video_production_workflow.md` and attach the selected character reference image in the same run.
9. Save the resulting production brief into `output/`.
10. Generate the starting still image from the still prompt, using the attached character reference image.
11. Generate each timestamped video part from the scene prompts, preserving the same character identity and same clothing details across every part.
12. Edit the parts together with the recommended foley, overlays, hashtags, pinned comment, and loop strategy.
13. Export the final portrait video into `output/`.
14. After publishing, run `analytics_feedback_workflow.md` to feed performance data back into the state ledger (Flow C).

### Flow C: Analytics Feedback Loop

Use this when you want to feed real performance metrics (retention, watch vs. swipe-away rate) back into the engine to automatically refine future episode generation.

1. Retrieve post-upload metrics from YouTube Studio for the published episode (Views, View vs. Swipe-away rate, Average View Duration %, specific drop-off timestamps, and comment patterns).
2. Open `food_series_config.json`.
3. Run `analytics_feedback_workflow.md` with the analytics data and the current config.
4. Review `BLOCK 1` for the Optimization Report and check if any matrix variables have been marked as `"under_review"` or `"archived"` due to underperformance.
5. Replace `food_series_config.json` with the updated JSON block from `BLOCK 2`.

## Notes

- Keep all markdown and JSON files encoded as UTF-8 so Hindi/Hinglish text and emoji render correctly.
- The current sample output appears to have some mojibake in Hindi/emoji text. Regenerate or re-save affected text as UTF-8 before publishing.
- The workflow is deterministic only if the selected matrix values and config update rules are followed consistently.

## Research Notes

- YouTube Shorts public view counts can include starts or replays, so this workflow treats engaged views, viewed-vs-swiped-away behavior, average percentage viewed, replays, shares, and specific comments as stronger creative diagnostics than raw views alone.
- Shorts are heavily entertainment-led, so the food videos should not behave like passive recipe montages. Each episode needs an entertaining micro-problem, character action, sensory payoff, and loop.
- The retention rules were adapted from `D:\Project\nostalgia\workflows\attach_only_story_package.md`: frame-1 recognition, visible sound source, 3-second reason-to-stay, concrete story anchor, no scenic slow starts, and an ending that pays off the opening.

Reference links:

- [The Verge: YouTube Shorts view counting update](https://www.theverge.com/news/636876/youtube-shorts-views-counting-update)
- [arXiv: Shorts vs. Regular Videos on YouTube](https://arxiv.org/abs/2403.00454)
- [arXiv: Investigating Algorithmic Bias in YouTube Shorts](https://arxiv.org/abs/2507.04605)
