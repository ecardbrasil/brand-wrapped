# Wrapped video template

Remotion project (1080x1920, 30 fps). Edit `src/brand.ts` and `src/data.ts`, then:

```console
npm install
npm run dev      # Remotion Studio: full video "Wrapped" + each scene under "Scenes"
npm run lint     # tsc
npm run render   # out/wrapped.mp4
npx remotion still 02-number out/slide.png --frame=80
```

Files: `src/ThermalField.tsx` (gradient), `src/ui.tsx` (reveal, count-up, sound), `src/StoryChrome.tsx`, `src/scenes/*` (scene types), `src/Wrapped.tsx` (timeline). `public/sfx` has the sounds, `scripts/make-sfx.mjs` regenerates the six synthesized ones.
