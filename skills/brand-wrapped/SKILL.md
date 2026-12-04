---
name: brand-wrapped
description: Build a "Wrapped"-style year-in-review video (vertical 1080x1920 stories, animated thermal-gradient backgrounds, giant count-up numbers, playful analogies, sound design) for any company, using Remotion. Use when the user wants a retrospective, year in review, "Wrapped", annual recap or milestone video for their brand, business, product or community, or wants to turn their own numbers into a shareable story-format video.
---

# Brand Wrapped

Turns a company's real numbers into a 40-60 second vertical video in the visual language of streaming "year in review" stories: near-black background, liquid color-band gradients, extra-wide type, giant count-up numbers, one joke per slide, and a share card at the end.

The deliverable is a working Remotion project built from `template/`, filled with the user's data, brand and voice. The design system, the analogy method and the sound design are documented in `references/`.

## Workflow

Follow these steps in order. Do not skip step 2: the whole value of the video is that the numbers are true.

### 1. Interview (ask, do not assume)

Ask only what you cannot infer. Get:

- **Brand**: name, site, language/locale, logo files (transparent PNG, white and black versions) if they exist.
- **Period**: the year, season or milestone being recapped.
- **Voice**: playful, warm, deadpan, premium. Pick one and hold it. See `references/copywriting.md`.
- **Audience and channel**: customers on Instagram/TikTok stories, an internal team recap, investors. This sets how much humor and how much data.
- **Constraints**: sensitive topics (alcohol, health, money), words to avoid, legal lines to add (e.g. "drink responsibly").

### 2. Collect real data

Ask for the numbers or the export they come from (sales, orders, visits, sessions, tickets, km, members...). Then:

- Pick **4-6 headline metrics** a stranger would find striking: the biggest total, a surprising runner-up, a "contrast" metric (the opposite of the first one), a top-N ranking.
- Never invent, round up or "estimate" a figure to look better. If a number is missing, ask or leave the slide out. Mark any assumption (e.g. unit height) in the final message so the user can confirm.
- Keep a short `DATA.md` next to the project with each number, its source and date, so the user can audit the video.

### 3. Design the story

Map the metrics onto scenes (`references/scenes.md` has the catalog and the default order). A good arc:

1. **Opener**: two-line hook ("You drank it. We counted.").
2. **Hero number**: the biggest total, count-up.
3. **Scale scene**: make the hero number physical with analogies (stack height vs. landmarks vs. a mountain). See `references/analogies.md`: it has the math, a reference table with real heights, and the rules for choosing comparisons.
4. **Cut**: one-line turn ("But coffee is not everything.").
5. **2-4 supporting numbers**, each with its own palette, each with one punchline caption.
6. **Top list** (ranking) and **share card**.
7. **Outro** with the site and any required disclaimer.

Write all copy in the user's language. Write it first as a table (scene, number, label, caption) and show it to the user before building when the copy is not yet approved.

### 4. Build

1. Copy `template/` into the user's workspace (for example `apps/wrapped/` or `./wrapped/`). Do not edit the skill folder itself.
2. `npm install`, then `node scripts/make-sfx.mjs` is only needed if `public/sfx/*.wav` is missing.
3. Edit **`src/brand.ts`** (name, site, locale, logo flag, UI strings) and **`src/data.ts`** (the scene list). That is normally all that is needed.
4. Put logos in `public/brand/` (`wordmark-white.png`, `wordmark-black.png`) and set `logo: true`; optional share-card photo in `public/` and set `photo`.
5. To match the brand colors, adjust `src/theme.ts` using the palette rule in `references/design-system.md`. Keep the near-black background and the 9-stop palette structure.
6. Run `npx tsc` (must pass), then `npm run dev` to preview in Remotion Studio. Each scene is also a standalone composition under "Scenes".

### 5. Verify

- Render stills of every scene at its key frame and look at them: `npx remotion still 02-number out/s.png --frame=80`. Check text fits (long numbers, long names), contrast, and that no caption is cut off.
- Re-check each number on screen against `DATA.md`. Re-check derived numbers (counts of landmarks, percentages): the template computes them from `heightM`, so verify the heights in `data.ts` are right.
- Render the full video: `npm run render` (output `out/wrapped.mp4`). Check the audio is in sync and not clipping.

### 6. Hand over

Tell the user: where the project is, the render command, what assumptions were made, and the legal checklist below. Offer 9:16 stills for the share card.

## Rules that keep it good

- One idea per slide. One number per slide. One joke per slide.
- Numbers are the hero: 200-220 px extra-wide type, count-up with deceleration, a hit sound when it lands.
- Captions are short (max ~12 words). Use `**bold**` for the punchline.
- Alternate palettes slide to slide (violet, salmon, lime, aqua); never two slides in a row with the same palette.
- The brand logo appears small (story chrome) and large only in the opener and outro.
- Humor must be kind to the audience and never about a sensitive group or a real person's data.
- Do not use any streaming service's name, logo, fonts or assets. This is an homage to a format, not a copy of a product.

## Legal checklist (mention to the user)

- **Remotion** has its own license; companies above a size threshold need a paid license. Read https://www.remotion.dev/license before commercial use.
- **Fonts**: Archivo is SIL OFL 1.1 (included). If the user switches fonts, check the license.
- **Sound**: Kenney sounds are CC0; the other six are synthesized by `scripts/make-sfx.mjs` (CC0). Check any sound added later.
- **Personal data**: use aggregates only. No customer names, no individual order histories.
- **Claims**: any superlative ("most", "best") must be backed by the data.
- **Regulated products** (alcohol, gambling, finance, health): add the legal line required in the user's country on the outro.

## References

- `references/design-system.md`: tokens, type, palettes, motion rules, story chrome.
- `references/scenes.md`: every scene type, its fields, timing and when to use it.
- `references/analogies.md`: how to turn a number into a comparison, with reference heights and distances.
- `references/copywriting.md`: voice, structure of a caption, examples by industry.
- `references/sound.md`: how the sound design is built and how to add new effects.
- `references/brand-adaptation.md`: checklist for logo, colors, fonts, locale and legal line.
