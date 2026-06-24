# Scenario-Directed Trend + Config Workflow

Use this workflow when the user gives a specific scenario, such as:

```text
Dal Tadka with grandmother during rainy midnight storm
Aloo Chokha with a village cook in a power cut
Paneer Lifafa Paratha with siblings at golden rural sunrise
```

This workflow is different from `automated_series_generator_workflow.md` because the dish and lead character may be user-directed instead of fully selected from the next available matrix item. It must still produce the same trend-analysis package expected by `food_portrait_video_production_workflow.md`, and it must return a complete updated `food_series_config.json` block.

## Required Inputs

1. User scenario text.
2. Current full contents of `food_series_config.json`.

The scenario may include:

- Core vegetarian dish.
- Lead character or character pair, such as grandmother, village cook, mother-child pair, siblings, elderly couple, young woman, husband-wife pair, or another charismatic lead.
- Weather/mood, if specified.
- Utensil, if specified.
- Story template, if specified.
- Any specific visual moment, problem, or emotional tone.

If the scenario omits weather, utensil, story template, or length, choose the strongest available option from the config by scoring likely Shorts retention appeal, story clarity, visual contrast, and replay potential.

## Config Selection + Update Rules

1. Read the current `food_series_config.json`.
2. Treat `series_metadata.current_episode_index` as the episode number being generated.
3. If the current episode index exceeds `total_episodes_in_series`, create a new thematic series name and reset the generated episode number to 1.
4. Parse the scenario for the requested dish:
   - If the dish already exists in `matrix_variables.core_vegetarian_dishes`, use its existing `id`.
   - If the dish does not exist, append it to `core_vegetarian_dishes` with the next numeric `id`.
   - Mark the selected dish as `"active"`.
5. Parse the scenario for the requested lead character/archetype:
   - If it maps to an existing `matrix_variables.character_archetypes` item, use that `id`.
   - If it does not exist, append it to `character_archetypes` with the next `C` id.
   - Mark the selected character archetype as `"active"`.
6. Parse the scenario for weather/mood:
   - If specified and present in `weather_mood_layers`, use it.
   - If specified and missing, append it with the next alphabetic id.
   - If omitted, choose the strongest available weather/mood for the dish, character, and story template.
   - Mark the selected weather/mood as `"active"`.
7. Parse the scenario for utensil:
   - If specified and present in `traditional_utensil_accents`, use it.
   - If specified and missing, append it with the next available uppercase id after existing ids.
   - If omitted, choose the strongest available utensil for the dish texture and story.
   - Mark the selected utensil as `"active"`.
8. Parse the scenario for story template:
   - If specified and present in `story_templates`, use it.
   - If specified and missing, append it with the next `S` id.
   - If omitted, choose the strongest available story template for the dish, character, weather, utensil, and likely Shorts retention appeal.
   - Mark the selected story template as `"active"`.
9. Build a combination code:

```text
[Dish ID]+[Weather ID]+[Utensil ID]+[Story Template ID]+[Character Archetype ID]
```

10. Never reuse an exact `combination_used` already present in `history_log`. If the requested exact combination was already used, keep the user-requested dish and character, then choose the nearest alternate weather, utensil, or story template that preserves the scenario intent.
11. Append a new `history_log` entry with timestamp, series name, episode, combination code, dish, weather, utensil, story template, character archetype, best hook type, frame-1 score, and recommended length.
12. After appending history, increment `series_metadata.current_episode_index` by 1 for the next run, unless starting a new series reset was required.
13. Preserve the top-level `post_upload_analytics` array exactly. Do not invent analytics results before upload.
14. Return the full updated JSON as `BLOCK 2`, ready to overwrite `food_series_config.json`.

## Creative Rules

1. Output exactly one trend-analysis package, not multiple ideas.
2. Indian vegetarian food only.
3. Use the user-specified dish and character when provided, unless the request violates the content constraints.
4. Make the selected character charismatic and visually memorable under the Hybrid Style: 3D stylized character animation style, clay-sculpted look (soft clay-sculpted features, large expressive eyes, simple outlines, clean non-photoreal hands, and no realistic skin texture) for characters, and 90% realistic food photography style (photorealistic textures, glistening oils/sauces, realistic volumetric steam, and highly appetizing details) for food. Never output copyrighted brand names (such as "Ghibli", "Pixar", "Disney") in any generated prompt.
5. Before selecting the final story, run a strict search intent and aesthetic audit. You must:
   - Identify high-intent search terms (using search data or trending Indian food keywords) for the target dish.
   - Align the core video action (such as the main cooking gesture, slicing, grinding, or squeezing) to directly showcase that search intent in the opening frames.
   - Integrate it seamlessly with the weather mood and monsoon aesthetic (e.g., heavy rain, misty dawn, twilight, wet clay, chulha wood fire, rising steam, glowing lights).
   - Identify the dish-specific food memory, cultural history, household habit, seasonal/weather trigger, character desire, visible conflict, emotional contrast, novelty, sensory payoff, and why the audience should care. The story must feel specific, well-thought, and culturally researched, incorporating authentic step-by-step regional preparation methods and exact cooking sequences rather than a generic cooking montage. Every step of the authentic recipe must be visibly represented. The final title, starting still, and description must form a perfect tri-alignment: promising the searched dish, showing the hook action, and evoking the monsoon/seasonal aesthetic.
6. Lock the selected character identity across the whole episode: same face, age impression, clothing colors, hairstyle, body proportions, accessories, props, and body language.
7. Choose a reusable story template, such as Storm Outside/Warmth Inside, Grandmother's Secret Fix, Ingredient Almost Lost, Power Cut Cooking, Festival Prep Rush, Unexpected Guest Plate, Childhood Memory Recreated, Last Papad Problem, Damp Chulha Challenge, or Market Basket Rescue.
8. If the scenario is weak for Shorts, improve it while preserving the user's dish and character intent. Improve the weather pressure, visible problem, emotional contrast, story template, utensil action, or serving payoff rather than accepting a flat idea.
9. Generate exactly three competing hook candidates before committing:
   - Hook A: Character action hook.
   - Hook B: Food texture hook.
   - Hook C: Weather/problem hook.
10. Score each hook for frame-1 clarity, mute-test readability, curiosity by 3 seconds, visual novelty, and loop potential.
11. Choose one best hook and carry it through the whole output.
12. Do not use scenic-first zoom-outs, wide establishing shots, or delayed camera moves as the opening. Any zoom-out, pull-back, pan-in, or environment reveal must begin on a clear foreground action, food object, visible sound source, or emotional expression; reveal the colorful environment only after the hook is readable.
13. Every idea must choose `recommended_length_seconds` as exactly 40, 45, or 50. Do not choose 60 or any other duration. Include a clear length rationale and a cut plan if pacing feels slow.
14. Include a `frame_1_score` from 1-10. Reject and revise any hook below 8 before finalizing.
15. Include one pattern interrupt between 15-20 seconds.
16. Include a mid-video re-hook between 28-35 seconds.
17. End with a visual comment choice, such as papad vs achar, ghee or no ghee, clay handi vs iron kadhai, or soft rice vs grainy rice.
18. No spoken audio of any kind: no voiceover, narration, dialogue, whispering, verbal calls, crowd chatter, market chatter, radio voices, lyrics, chanting, singing with words, TTS, lip-sync, mouth-moving speech, or unclear generated speech artifacts.
19. Every sound must be tied to a visible source.
20. Audio style must be strict food ASMR foley: close, tactile, clean, scene-locked practical sounds only. No generic ambience, no invisible sound source, no spoken audio, and no music overpowering foley. Music is optional and must stay extremely low.
21. Every idea must include a 5-beat retention spine adapted to the selected 40s, 45s, or 50s duration: 0-4s sourcing/harvesting process hook, 4-12s transition to kitchen (washing & early prep collaboration), 12-25s authentic step-by-step prep obstacle with a 15-20s pattern interrupt, 25-40s authentic cooking transformation climax with a mid-video re-hook (28-35s), and final serving payoff, visual comment trigger, and Action-Loop. Each part must be written as a rapid, rhythmic sequence of 3-5 cuts explicitly synchronized with ASMR audio spikes (e.g., fast *chop-chop-chop* synced to visuals) to maximize STW.
22. To avoid the "Too Cozy" trap, you must dynamically research and generate a Dish-Specific Mini-Hook every 7-12 seconds throughout the 15-35s cooking phase. These must be deeply researched visual/audio spikes unique to the specific recipe (e.g., charcoal smoking, fierce tadka crackle).
23. Every idea must include these dynamic mini-hooks every 7-12s, a visible micro-problem, a pattern interrupt between 15-20s, a mid-video re-hook between 28-35s, title/frame/overlay alignment, and a visual comment choice in the ending. The loop-back device must be an Action-Loop (last action visually flows back directly into the opening action).
23. Include AI artifact guardrails: no changing character face, no clothing drift, no extra hands, no melting utensils, no food morphing into unrelated objects, no text artifacts, no mouth movement, and no unplanned extra characters.

## Required Output Format

Return only these two blocks. Do not add conversational text outside them.

### BLOCK 1: DETAILED TREND ANALYSIS OUTPUT

Theme: [Thematic Title] Ep. [Generated Episode Index]: [Core Dish Name] under [Weather Layer]
Scenario Parsed: [Dish + selected character/archetype + specified or inferred weather + specified or inferred utensil + specified or inferred story template]
Combination Code: [Dish ID]+[Weather ID]+[Utensil ID]+[Story Template ID]+[Character Archetype ID]
Story Template Selected: [Story Template Name]
Story Strategy: [Dish-specific food memory + cultural/household habit + seasonal/weather trigger + selected story template rationale + character desire + visible conflict + emotional contrast + novelty + sensory payoff + why the audience should care + weak-scenario improvement if needed]
Story: [One concrete character-led progression starting with sourcing action: harvesting/sourcing process hook -> transition to kitchen & washing -> authentic step-by-step preparation -> authentic cooking transformation climax -> plating & cozy serving payoff]
Authentic Step-by-Step Recipe Breakdown: [List the exact traditional preparation and cooking steps that must be visually represented in the script]
Character Choice Rationale: [Why this specific charismatic lead character or character pair is the strongest fit for the dish, mood, emotional hook, and likely Shorts retention appeal]
Character Continuity Lock: [Exact face/age impression/clothing colors/hairstyle/body proportions/accessories/props/body language that must stay identical in every still and video part]
Hook Candidate A - Character Action Hook: [Frame-1 image + first motion + visible sound source + 3-second reason-to-stay + score out of 10 + weakness]
Hook Candidate B - Food Texture Hook: [Frame-1 image + first motion + visible sound source + 3-second reason-to-stay + score out of 10 + weakness]
Hook Candidate C - Weather/Problem Hook: [Frame-1 image + first motion + visible sound source + 3-second reason-to-stay + score out of 10 + weakness]
Best Hook Chosen: [A/B/C + exact reason this hook should beat the others + swipe-away risk + first-frame fix]
Frame-1 Score: [1-10 score; must be 8 or higher + one-sentence reason the frame is instantly readable]
Recommended Length Seconds: [40, 45, or 50 only]
Length Rationale & Cut Plan: [Why this length is right + what to cut first if pacing feels slow]
Emotional Angle: [Cozy, comfort, rainy-day warmth, village morning peace, festival urgency, power-cut resilience, childhood memory, etc.]
Opening Hook (0-1.5s): [The exact high-velocity foreground character/food/problem visual and visible foley action that stops the scroll; no scenic-first zoom-out or wide establishing shot; any environment reveal starts only after the foreground hook is readable]
Retention Handoff: [Concrete food-story anchor + Frame-1 image + First motion + Visible sound source + Editor-added Hindi/Hinglish overlay + 3-second reason-to-stay + Swipe-away risk + First-frame fix + Action-Loop]
5-Beat Story Spine: [0-4s sourcing/harvesting process hook + 4-12s transition to kitchen & washing + 12-25s authentic step-by-step prep & obstacle with 15-20s pattern interrupt + 25-40s authentic cooking transformation climax with 28-35s re-hook + final serving payoff/comment trigger/Action-Loop within selected 40s, 45s, or 50s duration]. Each part must be written as a rapid, rhythmic sequence of 3-5 cuts explicitly synchronized with ASMR audio spikes (e.g., fast *chop-chop-chop* synced to visuals) to maximize STW.
Dynamic Mini-Hook Map (Every 7-12s): [List a fresh, deeply researched, dish-specific visual/audio spike every 7-12 seconds across the video to prevent pacing dips]
Pattern Interrupt (15-20s): [Specific visual surprise or disruption that renews attention before the mid-video re-hook]
Micro-Problem & Payoff: [Tiny entertaining problem visible in the first 3s that blends a physical obstacle with a silent character-driven gesture of care + escalation + payoff]
Mid-Video Re-Hook: [Exact sensory or character beat between 28-35s]
Title/Frame/Overlay Alignment: [How title, frame-1 image, and first overlay all promise the same dish, mood, character, and story problem]
Audience Trigger: [The shared culinary memory or food craving that forces identification]
Search Language: [Likely Hindi, Hinglish, and English phrases viewers search for this food]
Comment Trigger: [One hyper-specific question inviting viewers to share their own cooking secrets/habits]
Visual Comment Trigger: [Final visual choice or habit viewers can answer in comments]
AI Artifact Guardrails: [Episode-specific guardrails preventing character face drift, clothing changes, extra hands, melting utensils, food morphing, text artifacts, mouth movement, and unplanned extra characters]
Distribution Mode: Feed-first
First 2-Second Visual Hook: [Detailed visual description of Frame 1 character/food/problem motion + swipe-away risk fix]
Character & Environment Spine: [Selected lead character(s), how their relationship/motivation unfolds from the farm/market to the kitchen stove, weather mood integrated into the harvest environment, props, emotional warmth, and why this lead fits the story]
Visual Motifs: [Specific Indian utensils, clay stoves, collection basket, ingredients, or environment accents]
Strict ASMR Foley Plan: [Foreground foley + texture sounds + weather sounds + utensil sounds + fire/steam sounds + serving sounds + optional ultra-low music bed + sounds explicitly forbidden; all sounds must be close, tactile, clean, scene-locked, visible, and non-vocal]
Retention Audit: [Frame-1 clarity + first motion + visible sound source + 3-second reason-to-stay + selected duration fit + retention beat density + pattern interrupt + mid-video re-hook + title/frame/overlay alignment + visual comment trigger + pacing risk + loop-back strength]

### BLOCK 2: NEW UPDATED CONFIGURATION STATE

```json
[Generate the entire, updated JSON block here. It must be valid JSON and fully replaceable as food_series_config.json. It must include the selected or newly appended dish, character archetype, weather, utensil, and story template; status updates; incremented episode index; appended history_log entry; and preserved post_upload_analytics array.]
```
