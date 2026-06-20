# Husband-Wife Character Reference Prompt

Use this prompt to create the recurring husband-wife character reference image for the food Shorts workflow.

## Character Reference Image Prompt

Create a single clean character reference sheet for a recurring Indian village husband and wife for a Ghibli-inspired vegetarian cooking Shorts series. Non-photoreal hand-painted animation style, stylized expressive characters, soft painterly textures, high-contrast lighting, vibrant Indian color palette, warm kitchen golds, rich monsoon greens, deep clay reds, bright spice colors, cinematic storybook look.

The couple should feel warm, relatable, and gently playful, like partners who cook together during monsoon evenings.

Husband: Indian man in his early 30s, kind expressive face, warm brown skin, short black hair, light stubble or neat moustache, average build, wearing a simple off-white cotton kurta with a muted indigo or earthy brown sleeveless vest, rolled sleeves, simple sandals. Body language calm, protective, practical, slightly playful.

Wife: Indian woman in her late 20s or early 30s, warm expressive face, warm brown skin, long black hair tied in a loose braid or low bun, average build, wearing a vibrant marigold-yellow or deep red cotton saree with a teal or green blouse, simple bangles, small bindi, practical village-kitchen styling. Body language lively, clever, affectionate, focused.

Show both characters full-body and three-quarter view, standing side by side with clear readable silhouettes. Include small prop hints beside them: woven ingredient basket, clay handi, brass plate, wooden ladle, fresh coriander, green chilies, tomatoes, and rain-wet village kitchen atmosphere. Keep the background simple and uncluttered so the characters are easy to reuse as a reference.

Important consistency requirements: keep clothing colors, hairstyles, facial design, body proportions, and relationship warmth clear and memorable. Make them look like original illustrated characters, not real people, not celebrities, not photorealistic, not 3D, not plastic render.

Negative prompt: photorealistic, live action, real person likeness, celebrity likeness, hyperreal skin, 3D render, plastic texture, dull colors, washed out, low contrast, modern city fashion, western kitchen, text, logo, watermark, extra fingers, distorted hands, distorted faces, child characters.

## How To Use

Generate this image once before running the production workflow. Save it in `output/` or another easy-to-find location, then attach it when running `food_portrait_video_production_workflow.md`.

Attach the image at the production stage, when passing `BLOCK 1` from `automated_series_generator_workflow.md` into `food_portrait_video_production_workflow.md`. The production workflow uses the image to keep the husband and wife visually consistent across the starting still and every 10-second video part.
