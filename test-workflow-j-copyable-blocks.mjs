import assert from "node:assert/strict";
import fs from "node:fs";
import { spawnSync } from "node:child_process";

const generated = spawnSync(
  process.execPath,
  ["generate-bengali-rasgulla-workflow-j-v3.mjs"],
  { encoding: "utf8" },
);

assert.equal(generated.status, 0, generated.stderr || generated.stdout);

const markdown = fs.readFileSync("bengali-rasgulla-workflow-j-v3.md", "utf8");
const sections = [
  ...markdown.matchAll(/^```markdown\r?\n([\s\S]*?)^```$/gm),
].map((match) => match[1]);

assert.equal(sections.length, 14, "expected thirteen story blocks plus one reusable ASMR insert block");
assert.equal((markdown.match(/^```markdown$/gm) || []).length, 14);
assert.equal((markdown.match(/^```$/gm) || []).length, 14);

const storySections = sections.slice(0, 13);
const insertSection = sections[13];

storySections.forEach((section, index) => {
  const number = index + 1;
  const start = index * 10;
  const end = start + 10;
  const clock = (seconds) =>
    `${String(Math.floor(seconds / 60)).padStart(2, "0")}:${String(seconds % 60).padStart(2, "0")}`;

  assert.match(
    section,
    new RegExp(`^## Block ${number} — ${clock(start)}–${clock(end)} —`, "m"),
  );
  assert.equal((section.match(/^## Block \d+ —/gm) || []).length, 1);
  assert.equal((section.match(/^\*\*Sub-shot \d+ —/gm) || []).length, 3);
  assert.equal(
    (section.match(/^- \*\*Character Consistency Lock:\*\*/gm) || []).length,
    1,
  );
  assert.equal(
    (section.match(/^- \*\*Environment\/Location Consistency Lock:\*\*/gm) || []).length,
    1,
  );
  assert.equal(
    (section.match(/^\*\*End-State Handoff:\*\*/gm) || []).length,
    1,
  );
  assert.equal(
    (section.match(/^- \*\*Continuous Background Nature\/Animal\/Environmental ASMR Lock:\*\*/gm) || []).length,
    1,
  );
  assert.equal(
    (
      section.match(
        /continuous layered West Bengal village ASMR bed of local insects, birds, cow bell or gentle stall air when animal is visible, leaves or bamboo, wooden shutters, carts, hearth fire, lamp hiss, and soft air movement/gm,
      ) || []
    ).length,
    4,
    `Block ${number} should carry one block-level ASMR bed plus one per sub-shot`,
  );
  assert.equal(
    (
      section.match(
        /non-vocal audio only: no human voices, no crowd murmurs, no whispers, no singing, no crying, no laughter, no spoken words/gm,
      ) || []
    ).length,
    4,
    `Block ${number} should carry one block-level non-vocal rule plus one per sub-shot`,
  );
});

const outside = markdown.replace(/^```markdown\r?\n[\s\S]*?^```$/gm, "");
assert.doesNotMatch(outside, /^## Block \d+ —/m);
assert.match(outside, /^## Social Metadata$/m);
assert.match(outside, /^## Final Director Audit$/m);

assert.match(
  insertSection,
  /^## Reusable Natural Environmental ASMR Insert - 00:00-00:10 - 5 x 2s West Bengal Ambience$/m,
);
assert.equal((insertSection.match(/^\*\*Sub-shot \d+ - 2\.0s\*\*/gm) || []).length, 5);
assert.doesNotMatch(insertSection, /^- \*\*Character Consistency Lock:\*\*/m);
assert.match(
  insertSection,
  /No characters appear; no hands, faces, silhouettes, dialogue, voices, crowd murmurs, whispers, singing, crying, laughter, subtitles, voiceover, or readable text./,
);
const insertNonVocalCount = (
  insertSection.match(
    /non-vocal audio only: no human voices, no crowd murmurs, no whispers, no singing, no crying, no laughter, no spoken words/gm,
  ) || []
).length;
assert.ok(insertNonVocalCount >= 6, `expected at least 6 insert non-vocal rules, got ${insertNonVocalCount}`);

const insertAsmrBedCount = (
  insertSection.match(
    /continuous layered West Bengal village ASMR bed of local insects, birds, cow bell or gentle stall air when animal is visible, leaves or bamboo, wooden shutters, carts, hearth fire, lamp hiss, and soft air movement/gm,
  ) || []
).length;
assert.ok(insertAsmrBedCount >= 6, `expected at least 6 insert ASMR-bed mentions, got ${insertAsmrBedCount}`);

const f01HandDrawnMarkers = [
  "a strikingly handsome hand-drawn Bengali Indian father",
  "unmistakably illustrated in a warm Ghibli-inspired 2D storybook style",
  "a simple elegant nose indicated with minimal linework",
  "a strong but rounded drawn jaw",
  "one simplified matte ink-and-paint shape with soft irregular hand-drawn edges",
  "handsome through warmth, dignity, and expressive design rather than model-like realism",
  "flat hand-painted facial planes",
  "unmistakably traditional hand-drawn 2D animation",
];

for (const marker of f01HandDrawnMarkers) {
  assert.match(markdown, new RegExp(marker.replace(/[.*+?^${}()|[\]\\]/g, "\\$&")));
}

const removedF01RealismMarkers = [
  "straight defined nose bridge with a rounded narrow tip",
  "high quiet cheekbones",
  "clean strong jawline and square-rounded chin",
  "full black beard and moustache with clean cheek edges and 18 mm length",
];

for (const marker of removedF01RealismMarkers) {
  assert.doesNotMatch(
    markdown,
    new RegExp(marker.replace(/[.*+?^${}()|[\]\\]/g, "\\$&")),
  );
}

const strengthenedAntiStyleMarkers = [
  "model-like facial rendering",
  "individually rendered beard hairs",
];

for (const marker of strengthenedAntiStyleMarkers) {
  assert.match(markdown, new RegExp(marker.replace(/[.*+?^${}()|[\]\\]/g, "\\$&")));
}

const voiceTriggeringAmbienceMarkers = [
  "human-market",
  "thinning crowd",
  "crowd and sun shadows",
  "crowd move",
  "footsteps",
  "breath, no audible words",
  "breathing, no audible words",
  "non-verbal breath",
  "family breath",
];

for (const marker of voiceTriggeringAmbienceMarkers) {
  assert.doesNotMatch(
    markdown,
    new RegExp(marker.replace(/[.*+?^${}()|[\]\\]/g, "\\$&")),
  );
}

console.log("PASS: 13 independently copyable Workflow J Markdown blocks");
