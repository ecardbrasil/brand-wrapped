# Analogies: turning a number into a picture

A large number stops meaning anything past about four digits. The `scale` scene makes it physical: stack the unit, then compare the stack with things people can see in their head. The same method works without the scene, in a caption.

## Method

1. **Pick the unit** the brand sells in volume (cups, boxes, tickets, rides, visits). It must have a physical size you can defend. If it does not, use a stand-in and say so.
2. **Measure it** (`heightM`). Use the real product dimension (bottle 0.23 m, can 0.12 m, pizza box 0.04 m...). Show the value in `data.ts` and mention it in the hand-over.
3. **Total height** = `total x heightM`.
4. **Choose two landmarks** such that the first count is a surprising integer (tens to low hundreds) and the second is a smaller integer (single or double digit). Counts of 1-5 feel weak; counts above 500 feel like noise.
5. **Choose a goal** taller than the stack, so the final beat is "we got to X % of Y, next year we make it". Pick the goal that gives a percent between 30 and 90.
6. **Write the punchline** for each step (see `copywriting.md`): the comparison is the setup, the caption is the joke.

## Worked example

22,000 bottles x 0.23 m = 5,060 m.
- Christ the Redeemer, 38 m: 5,060 / 38 = 133 statues. "He would need an elevator."
- Eiffel Tower, 330 m: 5,060 / 330 = 15 towers. "Paris called to ask what is going on."
- Everest, 8,849 m: 5,060 / 8,849 = 57 %. "Next year we reach the top." Remaining: 3.8 km.

## Reference heights (real)

Pick landmarks the audience knows. Prefer local ones.

| Reference | Height |
|---|---|
| Statue of Liberty (with pedestal) | 93 m |
| Big Ben (Elizabeth Tower) | 96 m |
| Christ the Redeemer (with pedestal) | 38 m |
| Great Pyramid of Giza | about 139 m |
| Eiffel Tower | 330 m |
| Empire State Building (to antenna) | 443 m |
| Burj Khalifa | 828 m |
| Mount Everest | 8,849 m |

The template draws three silhouettes (`statue`, `tower`, `skyscraper`). Add new ones in `silhouettes` in `scenes/Scale.tsx` (an SVG body in a width x height box).

## Other comparisons (for captions or `number` slides)

| Axis | Formula | Reference |
|---|---|---|
| Distance (laid end to end) | `total x lengthM` | Marathon 42.195 km, Earth equator 40,075 km, Earth-Moon 384,400 km |
| Time (each unit takes N seconds) | `total x s / 3600` hours | A workday 8 h, a week 168 h, a long-haul flight 11 h |
| Weight | `total x kg` | An adult elephant about 5,000 kg, a Boeing 747 about 180,000 kg empty |
| Area | `total x m2` | A football pitch about 7,140 m2 |
| Per-day rate | `total / days` | "one every 3 minutes, all year" |

Verify any constant that is not in the tables with a reliable source before using it; do not rely on memory.

## Rules

- Round honestly. Say "about" in the caption if you round more than 5 %.
- Do not chain more than two analogies in one slide.
- Never compare people or customers to objects. Compare the *product*.
- Keep the joke on the brand or the situation, not on the audience's habits (especially for alcohol, food, money).
- A caption that needs a calculator to be believed is a bad caption. Leave the math in `DATA.md`.
