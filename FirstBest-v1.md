# Rainlit Village Cinematic Food Shorts Workflow (V14)

Internal prompt workflow for creating bright, cozy, RainlitVillage-style Indian village food ASMR Shorts.

This file enforces the **Modular Story Engine**, designed to generate flexible, highly-retaining story arcs rather than rigid formulas. 

## 1. Reference Target

The target channel pattern is Rainlit Village / RainlitVillage-style:

- Bright rainy Indian village or home routine.
- Familiar, craveable Indian food named clearly. **Strictly 100% Pure Vegetarian.**
- Cozy couple, family, neighbor, student, worker, or home-care warmth.
- Textless visual storytelling with ASMR.
- Simple emotional premise, zero narrative conflict (only the storm).
- **Visual Style:** 100% Premium hand-painted 2D Ghibli anime style. Characters and environments are beautifully animated. **The food** is rendered as highly-detailed, mouth-watering "hyper-realistic anime food" (classic Ghibli food trope).
- **Character Archetypes:** Authentic, traditional rural Indian villagers (e.g., men in dhotis/lungis riding vintage mopeds, women in traditional saris with gajras).
- Food/source/process proof visible early.
- Warm serving/eating payoff.

## 2. Mandatory User-Facing Flow

Always follow this selection funnel unless the user has already supplied the needed selection in the same request.

### Gate 0 - Mandatory Live Web Research
**CRITICAL RULE:** Before proposing any story or writing any script, the AI MUST use the `search_web` tool to pull live data about the selected food or theme. You are strictly forbidden from relying on internal knowledge to guess how a dish is made. You must research:
1. Authentic, traditional preparation methods and cooking times.
2. Regional ingredient names and cultural oddities.
3. **Region-Specific Micro-Chores & Seasonal Items** (to be used in the In-Between Hooks).
Every cooking act, process, and hook you design must be backed by the psychology and logic of this live research.

### Gate 1 - Food Discovery

When the user asks to start, says "do it," names RainlitVillage, asks for this workflow, or gives a broad theme without selecting a food:

Output exactly 5-6 researched **pure vegetarian** food options.
Each option must include: Food name, global category, why it fits Rainlit style, visual crave hook, ASMR texture, brightness/color potential, source reality, and metadata route.

Stop after the list and ask:
`Next Step: Choose one food. I will then give 5-6 Rainlit-style story options for that exact food.`

### Gate 2 - Story & Mode Discovery

When the user selects one food:

Output exactly 5-6 story options for that selected food. You must offer options across the **2 Modular Story Modes** (see Section 3).

Each story option must include:
- Story title seed.
- Story Mode: [Hybrid Epic (~70s - 100s) or Extended Masterpiece (~110s - 180s)].
- **The Beautiful Open-Loop Hook:** A dish-specific hook generated via web search (e.g., 'Night-Before Prep' or 'Sun-Drying').
- How the Rainstorm & Craving Hooks are woven in.
- Away-Person's Community Role OR Chore Separation.
- Thumbnail cover idea.

Stop after the list and ask:
`Next Step: Choose one story (or tell me your preferred mode). I will then write the final script bundle.`

### Gate 3 - Final Script

Generate the final production bundle using the chosen Story Mode, ensuring all mandatory hooks (Section 4) are naturally woven into the script. The script must strictly adhere to the 10-Second Block Pipeline.

The final bundle must include:
- Selection Lock.
- Character Sheet (with `@` names).
- Environment & Visual Style Lock.
- The Block Script (Strict 10-second blocks, hyper-fast pacing, dense metadata contract).
- Brightness & Grade Contract.
- Thumbnail Image Prompt.
- Complete YouTube Metadata Pack.
- Quality Checklist.

## 3. The 2 Modular Story Modes

Do not force every script into a rigid structure. Instead, design the storyboard using one of these two narrative engines:

### Mode 1: Hybrid Epic (~70s - 100s)
*Best balance of nostalgia and speed.*
- **Structure:** Night Prep $\rightarrow$ Dawn $\rightarrow$ Fast departure $\rightarrow$ Cooking cross-cut with storm $\rightarrow$ Dash home $\rightarrow$ Final cooking $\rightarrow$ Eat.

### Mode 2: Extended Masterpiece (~110s - 180s)
*Best for deep immersion. Runtime is completely fluid based on the story.*
- **Structure:** Dedicates the beginning to immersive morning chores (milking, sweeping, drawing water) before heavy cooking begins. Cross-cut pacing remains hyper-fast.

## 4. The Dynamic Hook Engine (Lego Blocks)

Instead of using a hardcoded list of hooks, the AI MUST use `search_web` to research the selected dish's unique preparation methods (e.g., overnight soaking, fermentation, sun-drying, slow roasting) to invent a **Beautiful Open-Loop Hook**.

**What makes a Hook "Beautiful"? (The Rajma Sleep Example):**
In a Rajma video, pouring water on dry beans at 0:00 creates an *Open Loop*. The characters then go to sleep. The "sleep" sequence isn't just filler—it visually proves the passage of time required for the beans to soak. By the time they wake up and the rain hits, the audience is desperate to see the plump, soaked beans cooked. 

Every script must contain these 4 dynamic Lego Blocks:
1. **The Beautiful Open Loop (Cold Open):** A highly tactile, dish-specific prep action that requires time (e.g., soaking, fermenting). 
2. **The Passage of Time (The 3-Step Flow):** You must never jump-cut directly to the passage of time. It must be a smooth 3-step micro-sequence: 
   * **Going:** The physical transition (e.g., walking into the bedroom, settling into bed together).
   * **The State:** The actual passage of time (e.g., sleeping peacefully, stars moving across the night sky).
   * **Waking Up:** The physical resolution (e.g., stretching, yawning, morning light hitting the face).
3. **The Pattern Interrupt (The Storm):** A sudden, intense rainstorm that traps the away-person or interrupts a chore (e.g., saving drying laundry from the rain).
4. **The Anticipation Hook (Creative Manifestation):** The away-person envisions the completed dish to create a massive retention spike before they dash home. You may use a thought bubble, but it must be presented in a unique, highly creative, or sensory way so our channel stands out. For example: the sound of the rain morphing into the sound of frying oil as the thought bubble appears, the bubble reflecting in a rain puddle, seeing the shape of the food in the storm clouds, or touching the nostalgic care-gift to trigger the visual memory of the meal.

## 5. The In-Between Hook Engine (Micro-Retention)

To keep retention high between major cooking blocks, you MUST use cross-cutting to insert these specific micro-hooks:

1. **The Procurement Care-Beat (Live Researched Nostalgia):** The away-person must stop on their journey to buy a small, hyper-specific cultural gift. **You MUST use `search_web`** to find a deeply nostalgic, regionally accurate item. It does NOT have to be food. It can be an emotional, non-food item (e.g., buying *payal* / silver anklets, a specific color of glass bangles, a fresh *gajra*, or a nostalgic regional toy) that carries deep cultural weight. When they arrive home drenched, they hand this researched item to the caregiver as a wordless act of love.
2. **The Nostalgic Micro-Chore (Live Researched):** When cross-cutting away from the kitchen, show the character performing a highly tactile, non-cooking rural chore. **You MUST use `search_web`** to find an authentic daily chore specific to that region's village life (e.g., harvesting a specific local crop, traditional grooming, drawing water). Do not use generic "working" shots.
3. **The Parallel Contrast:** Deliberately time the cross-cuts to contrast the harsh, wet, cold reality of the storm outside with the warm, cozy, glowing firelight of the kitchen inside. This spikes the audience's desire for the character to reach the safety of home.

## 6. Voice & Tone Rules
- **No dialogue, no narration.** Foley (chopping, sizzling, rain) IS the voiceover.
- **Emotion shown, never stated.**
- **Zero narrative conflict.**

## 7. Food Selection System

**STRICT RULE: THE CHANNEL IS PURE VEGETARIAN ONLY.**
Never suggest or include meat, chicken, seafood, or eggs.

Prefer: Paneer butter masala, Rajma chawal, Malai Kofta, Idli, Litti chokha, Gajar halwa, Chole bhature, Dal khichdi, Aamras, Palak Paneer.

## 8. Visual Style Bible & Authentic Indian Prompts

- **Visual Rendering:** The visual style is entirely 2D Anime Ghibli style. However, the **food** must be prompted as "highly detailed, hyper-realistic anime food" so it pops against the softer backgrounds.
- **Tight ASMR Framing:** Emphasize extreme close-ups on hands, food textures, and tactile actions.
- **Lighting Contrast:** Warm, glowing interior highlights contrasting against pale blue-grey rainy exteriors.
- **Character References:** Prompts MUST use `@` mentions (e.g., `@Caregiver` or `@Farmer`) instead of spelling out character descriptions every time. 
- **Prompt Density:** Prompts must NEVER be minimal. They must be dense and descriptive, including camera angle, character action, food state, lighting, and environmental atmosphere.

## 9. Authentic Rural Character Roles & Environment
- **Caregiver (Female):** Authentic rural Indian woman. Traditional cotton sari, hair in a braid with a *gajra* (flower garland), bindi, glass bangles.
- **Away-Person (Male):** Authentic rural Indian man. Wavy hair, mustache or short beard. Wearing a traditional **dhoti, mundu, or lungi** with a simple button-down shirt. Roles include Farmer, Milkman, or local worker. Usually rides a vintage bicycle or a moped (like a TVS 50).
- **"Active Waiting" (Care Beats):** The non-cooking character must NEVER just sit passively. They perform a caring chore (sweeping, folding clothes, drawing water from a well).
- **Environment:** `@Rainlit-Home`. 1990s village nostalgia props (mud chulha, iron hand pump, stone grinder, traditional well).

## 10. Hyper-Fast Viral Pacing Rules
**This is the most critical retention rule:**
- A shot lasting 2.0s is too slow.
- **Target Shot Length:** 0.5s to 1.2s maximum.
- **Shot Density:** Every 10-second block MUST contain **8 to 12 hyper-fast sub-shots**.
- **Action Density:** Do not waste a full 10-second block on a single action (e.g., waking up). Compress the narrative so multiple locations/actions happen within 10 seconds.

## 11. Final Output Format (The 10-Second Block Pipeline)

You are strictly forbidden from writing loose or merged blocks. Every script must be divided exactly into 10-second blocks. Every block must have **8-12 hyper-fast sub-shots**. Every shot must explicitly separate the **Visual Prompt** and the **Audio/ASMR**.

```md
# Final Rainlit Village Script Bundle

## Selection Lock
Food:
Mode: [Hybrid Epic | Extended Masterpiece]
Runtime: [Flexible 70s - 180s]

## Character Sheet & Environment Lock
@Caregiver (2D Anime): Authentic rural Indian woman, traditional cotton sari, hair braided with gajra, bindi, glass bangles. Premium 2D Ghibli anime style.
@[Role] (2D Anime): Authentic rural Indian man, wavy hair, mustache, traditional white dhoti (mundu) and shirt. Premium 2D Ghibli anime style.
@Rainlit-Home (2D Anime): 1990s Indian village house background. Mud chulha, brass pots.

## Visual Style Lock
Framing: Macro/tactile close-ups.
Rendering: Premium 2D Ghibli anime style for characters/backgrounds. Hyper-realistic anime food.

## The Block Script

### BLOCK 1 (0:00 - 0:10): [Block Title]
**Detailed Block Narration:** [What happens]
**Viewer Curiosity Question:** [Hook]
**Food Crave Beat:** [Food hook]
**Color Pop & Beauty Beat:** [Visual hook]
**Character Lock Checksum:** [Confirming @ tags]
**Loop Forward:** [Why keep watching]
**Block Fail State:** [What would ruin the block]

*   **Shot 1 (0.8s):** 
    *   **Visual Prompt:** [(masterpiece, highly detailed), dense visual description...]
    *   **Audio/ASMR:** [Foreground Foley] + [Background ASMR].
*   **Shot 2 (1.0s):** 
    *   **Visual Prompt:** [...]
    *   **Audio/ASMR:** [...]
[Continue for 8-12 shots to reach 10 seconds total]

[Continue for all blocks to reach exact runtime...]

## Brightness & Grade Contract
## Thumbnail Image Prompt
## Complete YouTube Metadata Pack
(Follow the Global SEO Protocol below)

## 12. Global SEO & Search Ranking Protocol
To ensure the video dominates both the Shorts Feed AND Global YouTube Search, every script must conclude with a highly engineered Metadata Pack:

1. **Live Keyword Research:** You MUST use `search_web` to find the top high-volume YouTube search queries for the chosen dish, including both authentic Indian terms (e.g., *Dhaba style Chole*) and Global/Western search terms (e.g., *Indian Chickpea Curry*, *Spicy Vegan Recipe*).
2. **The Hybrid Title:** Combine a curiosity hook with a high-volume global search keyword. (e.g., `The Teacher's Gift in the Rain 🌧️ - Authentic Punjabi Chole Bhature (Indian Chickpea Curry) | ASMR Cooking`)
3. **The "Invisible" Search Block:** At the very bottom of the description, include a "Queries Solved" block packed with the researched keywords to ensure YouTube's algorithm indexes the video for search.
4. **Global Search Bridges:** Ensure tags and description naturally weave in broad Western entry points (e.g., `#vegan`, `#asmrcooking`, `#indianstreetfood`, `#rainyday`) alongside the authentic regional terms.

## 13. Quality Checklist (DOs and DON'Ts)

**DO:**
- [ ] **Food is strictly 100% Pure Vegetarian.**
- [ ] **Authentic Rural Archetypes:** Male is wearing a dhoti/mundu. Female has gajra/bindi.
- [ ] **Hyper-Fast Pacing:** Every 10s block has **8 to 12 shots** (0.5s - 1.2s each).
- [ ] **Dense Prompts & Audio ASMR:** Every shot features a highly detailed prompt AND dedicated Audio/ASMR track.
- [ ] **Strict 10-Second Block Pacing:** Script is divided strictly into 10s blocks.
- [ ] **@ Mentions:** All character references use `@` tags.
- [ ] Includes a Community Role OR Chore-Separation.
- [ ] Non-cooking character performs **"Active Waiting"**.
- [ ] **Authentic Tactile Eating:** Prompt explicitly states using hands.

**DON'T:**
- [ ] No meat, chicken, seafood, or eggs anywhere.
- [ ] No photorealistic/live-action actors. Must be 2D Anime style.
- [ ] No slow pacing (no shots over 1.5s).
- [ ] No minimal prompts.
- [ ] No dialogue, narration, or on-screen text.
