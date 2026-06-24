# Character Reference Prompt

Use this prompt to create the selected episode character reference image for the food Shorts workflow.

## Character Reference Image Prompt

Create a single clean character reference sheet for the selected story-fit lead character or character pair for an Indian vegetarian cooking Shorts episode featuring a Hybrid Style. Characters must have a 3D stylized character animation style, clay-sculpted look (soft clay-sculpted features, large expressive eyes, simple clean outlines, non-photorealistic skin, clean stylized hands). High-contrast lighting, vibrant Indian color palette, warm kitchen golds, rich monsoon greens, deep clay reds, bright spice colors, cinematic storybook look. Do not include copyrighted brand names (like Ghibli, Pixar, Disney) in any generated prompt.

Choose the most charismatic lead character(s) for the specific dish, weather mood, emotional hook, and likely Shorts retention appeal. Valid directions include a grandmother, mother-child pair, elderly couple, young woman, husband-wife pair, siblings, village cook, or another emotionally strong Indian vegetarian food lead. Do not default to husband-wife unless that pairing is the strongest story fit.

The character(s) should feel warm, memorable, emotionally readable, and capable of carrying a tiny visual problem without dialogue. Their expression and posture should communicate charm, resourcefulness, care, and food-memory warmth.

Define the selected lead character(s) clearly:
- Character role and relationship, such as grandmother, mother-child, elderly couple, young woman, husband-wife, siblings, or village cook.
- Age impression, face shape, skin tone, hairstyle, body proportions, and readable silhouette.
- Exact clothing details and colors, including saree/kurta/blouse/shawl/vest/apron/dupatta/sandals as appropriate.
- Signature accessories or props, such as bangles, bindi, glasses, shawl, brass key ring, woven basket, clay handi, brass plate, wooden ladle, herb bunch, or lantern.
- Body language and emotional energy, such as clever, protective, playful, calm, fast-moving, nurturing, stubborn, or joyful.

Show the selected character(s) full-body and three-quarter view with clear readable silhouettes. Include small prop hints beside them that match the episode: woven ingredient basket, clay handi, brass plate, wooden ladle, fresh coriander, green chilies, tomatoes, potatoes, rice, dal, papad, lantern, umbrella, or rain-wet village kitchen atmosphere. Keep the background simple and uncluttered so the character(s) are easy to reuse as a reference.

Important consistency requirements: keep clothing colors, hairstyles, facial design, age impression, body proportions, accessories, props, and emotional warmth clear and memorable. Make them look like original 3D stylized illustrated animation characters, not real people, not celebrities, not photorealistic, not live-action, not flat 2D style.

Negative prompt: photorealistic, live action, real person likeness, celebrity likeness, hyperreal skin, realistic human skin texture, flat 2D style, cheap 3D game asset render, dull colors, washed out, low contrast, modern city fashion, western kitchen, text, logo, watermark, extra fingers, distorted hands, distorted faces, unplanned extra characters.

## How To Use

Generate this image once before running the production workflow. Save it in `output/` or another easy-to-find location, then attach it when running `food_portrait_video_production_workflow.md`.

Attach the image at the production stage, when passing `BLOCK 1` from `automated_series_generator_workflow.md` into `food_portrait_video_production_workflow.md`. The production workflow uses the image to keep the selected character(s), face, clothing, hairstyle, body proportions, accessories, props, and emotional warmth visually consistent across the starting still and every 10-second video part.
