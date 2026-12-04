# Sound design

Every entrance has a sound. The result feels "tactile" with very quiet effects (volumes 0.2-0.75). All files are in `public/sfx`; the `Sound` union in `src/ui.tsx` lists the available names.

## Palette

| Sound | Use |
|---|---|
| `pluck_001`, `pluck_002` | Text entrances (alternate them so lines have a melody) |
| `click_002`, `click_003` | Small entrances, buttons, captions |
| `select_002`, `select_004`, `toggle_002` | List rows, highlight steps |
| `tick_001/002/004` | Count-up ticks (`CountTicks`), spaced to follow the deceleration |
| `subhit.wav` + `shimmer.wav` | The "hit" when a number lands, opener, outro title |
| `whoosh.wav`, `swoosh_down.wav` | Scene transitions, big entrances |
| `riser.wav` | Build-up during a climb |
| `pop.wav` | Final punchline (`extra`) |
| `glass_*`, `impactGlass_*`, `bong_001`, `drop_*` | Physical hits (units landing in a stack); swap for the brand's material |
| `maximize_006`, `minimize_006`, `confirmation_002` | Card open/close, share |

## Recipe for a number slide

1. Entrance sound at the label (`pluck_002`).
2. `select_002` at count start.
3. `CountTicks` through the count.
4. `subhit` + `shimmer` + `pluck_001` on the hit frame.
5. `click_003` on the caption.
6. `pop` on the `extra` line.

## Adding sounds

Use sounds with a license you can redistribute (CC0 is safest). Drop the file in `public/sfx`, add its name to the `Sound` union, then use `<Sfx sound="name.ogg" at={frame} volume={0.4} />`. Keep the loudest sound (`subhit`) under 0.8 and everything else under 0.55; the video is usually watched with the phone speaker, so avoid low-frequency-only effects without a click layer.

## Music

The template has no music track. To add one, place a licensed track in `public/music.mp3` and add `<Html5Audio src={staticFile("music.mp3")} volume={0.25} />` in `Wrapped.tsx`; keep it at 0.15-0.3 so the effects stay clear.
