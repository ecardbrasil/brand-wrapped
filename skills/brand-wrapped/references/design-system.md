# Design system

Visual language of a story-format "year in review": dark, bold, liquid, loud numbers.

## Canvas

1080 x 1920 (9:16), 30 fps. All layout is absolute-positioned in these pixels. The story chrome (progress bars at y=34, brand row at y=70, "Next" at the bottom) occupies the top 160 px and the bottom 160 px: keep copy between y=190 and y=1700.

## Color

| Token | Value | Use |
|---|---|---|
| `bg` | `#121212` | Every slide background. Never pure black. |
| `card` | `#1e1e1e` | Share card background |
| `lavender` | `#a59ff8` | Text accent, violet theme |
| `salmon` | `#f59d8b` | Text accent, salmon theme |
| `lime` | `#c3e27a` | Text accent, lime theme |
| `blue` | `#9fd3f7` | Text accent, aqua theme |
| `white` | `#ffffff` | Captions, highlights |
| `gray` | `#b3b3b3` | Secondary labels |
| `line` | `rgba(255,255,255,0.22)` | Dividers |

Rule: **one accent per slide**. Label, number, name and bold caption use the same accent; the plain caption is white.

### Palettes (thermal field)

Each palette has 9 stops, from 0 (background) to 1 (band core). The field samples them across a sine wave, so the order matters:

1. background `#121212`
2. very dark tone of the hue
3. saturated mid tone
4. lighter tone of the hue
5. pale accent
6. complementary accent 1 (the "heat")
7. complementary accent 2
8. near-white
9. warm highlight

To brand it: pick the brand's primary color as stop 3, derive stop 2 (darker, ~35% lightness) and stop 4/5 (lighter), then use two analogous or complementary hues for stops 6-9. Check that on a black band the result still reads as "glowing bands", not mud. Add the new palette to `palettes` and `themes` in `theme.ts` and to the `ThemeName` union automatically (it is derived from the object keys).

## Type

Archivo variable font, with width and weight axes.

| Style | wdth / wght | Use |
|---|---|---|
| `wide` | 125 / 800 | Numbers, titles, names |
| `wideMedium` | 125 / 600 | Labels above numbers |
| `condensed` | 62 / 800 | The "WRAPPED" lockup word, skewed -12 deg |
| `body` | 100 / 400 | Captions |
| `bodyBold` | 100 / 700 | Bold caption spans |

Sizes: hero number 200-220, name 64, label 60, caption 44, secondary label 32-36, opener headline 84, outro headline 112. Letter-spacing `-0.04em` on numbers, `-0.02em` on titles. Use `font-variant-numeric: tabular-nums` on any counting number so it does not jitter.

## The thermal field

`ThermalField` renders a 144x256 canvas of warped sine bands colored through a palette lookup table, then upscales it with a 7 px blur. It is the signature element. Two modes:

- `waves`: straight bands at an `angle`, warped by noise.
- `rings`: concentric bands around a `center`.

Always mask it: the field fills the edges and a black band holds the text (`blackBand(y0, y1)`), or it is cut into a shape (mountain via `clip-path`), or it grows from a point (opener). Full-bleed field behind text is never used; text always sits on `#121212`.

Tuning: `freq` (band density, 3-5), `speed` (flow, 0.3-1.2), `warp` (wobble, 0.3-0.9). Slow = calm, fast + high freq = urgency (used for the "cut").

## Motion

- Entrances: `Reveal`, 10 frames, blur 14 px to 0, translateY 24 px to 0, cubic ease-out. Stagger siblings by 4-10 frames.
- Numbers: count from 0 with cubic deceleration over 24-40 frames, then a spring "hit" (scale 1.08 to 1) on the last frame with a sub-bass sound.
- Cuts between scenes are hard. No cross-fades.
- Ranking rows: highlight steps down every 20 frames, palette rotates, equalizer bars on the highlighted row.
- Flash (white, 0.6 opacity, 10 frames) only on the share card to simulate a screenshot.

## Story chrome

Progress bars (one per scene), back chevron, brand wordmark, speaker icon, "Next" with a down chevron. Hidden on the opener, share card and outro so those feel like full-screen moments.
