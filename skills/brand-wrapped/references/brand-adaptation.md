# Adapting to a brand

Checklist when the user's brand does not look like the sample.

1. **Name and site** in `brand.ts`. Names longer than ~16 characters wrap in the text lockup: provide a PNG wordmark instead (`logo: true`).
2. **Logo files**: transparent PNG, about 1000 px wide, in `public/brand/` as `wordmark-white.png` (for the dark slides and story chrome) and `wordmark-black.png` (for the opener and outro, which sit on the bright field).
3. **Colors**: keep `bg` near-black. Replace the four accents only if the brand palette needs it, keeping each accent bright enough (contrast >= 4.5:1 on `#121212`). Build matching 9-stop palettes (see `design-system.md`).
4. **Language and locale**: `brand.locale` controls digit grouping. Translate `brand.ui`. Write `data.ts` in the target language.
5. **Photo** (share card): square, high contrast, at least 1080x1080, in `public/`. Without a photo the card shows a thermal field.
6. **Unit icon** for the `scale` scene: choose `bottle`, `can`, `box` or `dot`; for something else add a shape to `unitShapes` in `scenes/Scale.tsx` (64x120 viewBox, fill `url(#g)` for the gradient).
7. **Fonts**: the template uses Archivo. A brand font can replace it: put the file in `public/fonts`, change the `FontFace` in `theme.ts`, and adjust the `font()` variation settings if the font is not variable.
8. **Legal line** on the outro if the industry requires it.
