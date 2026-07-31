import sys

with open("d:/Project/food/clay-pot-monsoon-kathal-dum-curry-workflow-j.md", "r", encoding="utf-8") as f:
    lines = f.readlines()

first_loop_idx = -1
for i, line in enumerate(lines):
    if "**Loop Continuity Note:** The final shot (10B)" in line:
        first_loop_idx = i
        break

if first_loop_idx != -1:
    clean_lines = lines[:first_loop_idx + 2]
    
    metadata = """---

## YOUTUBE METADATA & SEO STRATEGY
*Synthesized using live search data for ASMR Outdoor Cooking and Monsoon Kathal Curry trends.*

**Target Audience:** ASMR cooking enthusiasts, rainy season comfort seekers, and viewers looking for authentic vegan/vegetarian "meat alternative" Indian recipes.

### 1. The Titles (A/B Test Options)
*The viral formula for this niche combines Sensory Triggers (ASMR/Rain) + The "No-Talk" Hook + The Dish.*
- **Title 1 (Sensory & ASMR Focus):** Heavy Monsoon Rain Cooking in the Forest | Clay Pot Jackfruit Curry (No Talking) 🌧️
- **Title 2 (Recipe & Texture Focus):** The Ultimate Veg "Meat" Curry: Primitive Clay Pot Kathal Sabji | ASMR Outdoor Cooking
- **Title 3 (Emotion & Nostalgia Focus):** Rainy Day Comfort Food in the Wild | Authentic Konkani Jackfruit Dum Curry

### 2. Full SEO Video Description
The ultimate rainy season comfort food escape. 🌧️ Watch as we leave the exhausting city corporate life behind and retreat deep into the lush Konkan jungle during a heavy monsoon storm. In this pure ASMR, no-talking outdoor cooking adventure, a father prepares a deeply nostalgic, rich, and spicy Clay-Pot Kathal Dum Curry (Raw Jackfruit) to comfort his tired daughter. 

Listen to the hypnotic sounds of the roaring river, heavy rain hitting the canvas canopy, and the crackling campfire. We do everything from scratch the traditional way: chopping the sticky raw jackfruit, hand-grinding fresh coconut and fiery dry red chillies on a wet river stone, and slow-cooking the curry in an earthen matka sealed with wheat dough (Dum style) over hot embers. The final sizzle of the coconut oil tadka with mustard seeds and curry leaves is pure magic!

If you love peaceful nature ASMR, primitive outdoor cooking, and authentic Indian vegetarian "meat alternative" recipes, this video is for you.

🔔 **Don't forget to LIKE and SUBSCRIBE for more relaxing outdoor cooking!**

**Chapters:**
0:00 - Escaping the City (The Arrival)
0:10 - Setting up the Rainy River Camp
0:20 - Chopping the Raw Jackfruit (ASMR)
0:30 - Hand-Grinding the Coconut Stone Masala
0:40 - Boiling the Curry in a Clay Pot
0:50 - The Traditional "Dum" Dough Seal
1:00 - The Sizzling Tadka (Hot Oil Tempering)
1:07 - Nostalgic First Bite

**Ingredients Used (Kathal Kadgi Gashi):**
- Fresh Raw Jackfruit (Kathal/Kadgi)
- Freshly Grated Coconut
- Dry Red Chillies & Coriander Seeds
- Coconut Oil (for cooking & tadka)
- Mustard Seeds & Fresh Curry Leaves
- Traditional Clay Pot (Matka)

### 3. High-Intent Tags
`#ASMR` `#OutdoorCooking` `#MonsoonRecipes` `#KathalKiSabji` `#JackfruitCurry` `Raw Jackfruit Recipe` `Veg Meat Recipe` `Indian Vegetarian Recipes` `Primitive Cooking` `No Talking ASMR` `Rain Sound ASMR` `Konkani Food` `Dhaba Style Kathal`

### 4. The Pinned Comment (Algorithm Engagement Hook)
"There is nothing better than the sound of heavy monsoon rain hitting the canvas while the coconut oil sizzles! 🌧️🔥 If you had to choose: are you grabbing a bowl of this steaming Kathal Curry with hot rice, or dipping fresh naan into it? Let me know below! 👇"
"""
    clean_lines.append(metadata)
    
    with open("d:/Project/food/clay-pot-monsoon-kathal-dum-curry-workflow-j.md", "w", encoding="utf-8") as f:
        f.writelines(clean_lines)
    print("FIXED")
else:
    print("NOT FOUND")
