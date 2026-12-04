# Scene catalog

All scenes are entries of the `scenes` array in `src/data.ts`, played in order. Types live in `src/types.ts`. Durations are fixed per kind in `src/Wrapped.tsx` (`durationOf`), at 30 fps.

| kind | frames | seconds | purpose |
|---|---|---|---|
| `opener` | 105 | 3.5 | Hook: field blooms, brand lockup, two-line headline |
| `number` | 105 (135 with `question`) | 3.5 / 4.5 | One count-up number with label, name, caption |
| `scale` | 360 | 12 | Analogy scene: stack climbs, two landmark comparisons, goal mountain |
| `cut` | 45 | 1.5 | One-line turn that resets the mood |
| `top` | 120 | 4 | Ranked list (3-5 items) with stepping highlight |
| `share` | 120 | 4 | Share card with two lists and two highlights |
| `outro` | 90 | 3 | Closing line, site, disclaimer |

A typical video: opener, number, scale, cut, number x3, top, share, outro = about 45 s.

## Fields

### opener
`line1`, `line2`: the hook, two short lines (max ~16 characters each at 84 px). `theme` optional (default violet). The lockup shows `"<BRAND> WRAPPED"` in text, or the wordmark plus "WRAPPED" when `brand.logo` is true.

### number
`theme`, `label` (above), `value` (integer), `name` (unit, below), `caption` (supports `**bold**`), optional `extra` (a second punchline that pops in last), optional `question` (a setup line shown alone first: "What about water?"), optional `size` (default 200; use 220 for short numbers, 180 for 7+ digits).

Numbers are rounded and grouped with `brand.locale`. For decimals or currency, put the formatted value in `name`/`caption` and count an integer (cents, units).

### scale
Keep each landmark `plural` under ~20 characters: it must fit on one line at 64 px or it collides with the caption.
See `analogies.md`. Fields: `unit` (`bottle`, `can`, `box`, `dot` and its real `heightM`), `total` (count of units), `stack`, `refs` (exactly two landmarks, each with `heightM`, `silhouette`, texts), `goal` (the mountain, with `heightM`). Derived and computed in code: total height, how many of each landmark, percent of the goal, remaining distance. `goal.heightM` must be larger than `total * unit.heightM`, otherwise the percent clamps at 97 %.

If the brand has nothing stackable (software, services), stack **time** instead: pick a unit like "support tickets" and give it a physical stand-in (a sheet of paper, 0.1 mm) and be explicit in copy that it is a stand-in; or skip the `scale` scene and use two extra `number` slides with a comparison in the caption ("that is 3 full days of ... non-stop").

### cut
`theme`, `text`: one sentence that pivots the story (from the hero metric to the rest).

### top
`title`, `items` (name + formatted count, 3-5 items), `countLabel` ("orders", "visits"). The highlight walks down the list and the palette rotates salmon, lime, violet, aqua.

### share
`theme`, two lists of 4 (`left`, `right`) with titles, two highlights (`stat1`, `stat2`). The right list works best as a playful list ("quotes of the year", "top excuses", "peak hours"). `stat2` is the "profile of the year": a two- or three-word persona ("Just One More").

### outro
`line1`, `line2` (big lavender title), `site`, optional `disclaimer` (the legal line).

## Adding a new scene type

1. Add the type to `types.ts` and to the `SceneData` union.
2. Create `src/scenes/<Name>.tsx` with a `data` prop. Use `Stage`, `Reveal`, `Center`, `ThermalField` and `Sfx` from the shared files.
3. Add the case in `durationOf` and `SceneView` in `Wrapped.tsx`.

Keep the grammar: black background, one accent, one number or one list, a field only at the edges, a sound for every entrance.
