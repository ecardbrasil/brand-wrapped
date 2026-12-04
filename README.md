# brand-wrapped

An [Agent Skill](https://docs.claude.com/en/docs/claude-code/skills) that builds a **"Wrapped"-style year-in-review video** for any brand: vertical 1080x1920 stories, liquid thermal-gradient backgrounds, giant count-up numbers, playful analogies (stack your product to the height of the Eiffel Tower and Everest), a ranking, a share card, and a complete sound design.

Built with [Remotion](https://www.remotion.dev). Born from a real retrospective video made for a beach club.

*Leia em português: [README.pt-BR.md](README.pt-BR.md)*

## Screenshots

| | | | |
|---|---|---|---|
| ![Opener](docs/screenshots/opener.jpg) | ![Number](docs/screenshots/number.jpg) | ![Scale: climb](docs/screenshots/scale-climb.jpg) | ![Scale: summit](docs/screenshots/scale-summit.jpg) |
| ![Cut](docs/screenshots/cut.jpg) | ![Ranking](docs/screenshots/ranking.jpg) | ![Share card](docs/screenshots/share.jpg) | ![Outro](docs/screenshots/outro.jpg) |

*Frames rendered from the template with sample data (a fictional coffee shop).*

## What you get

Tell your agent "make a Wrapped for my business". It will:

1. Interview you about the brand, voice and channel.
2. Ask for your real numbers (sales, visits, orders...) and keep an auditable `DATA.md`.
3. Turn totals into analogies and write the captions.
4. Copy the Remotion template, fill in `brand.ts` and `data.ts`, preview stills, and render `wrapped.mp4`.

Scenes: opener, hero number, scale scene (analogies), cut, supporting numbers, ranking, share card, outro. About 45 seconds.

## Install

Claude Code (personal skills):

```bash
git clone https://github.com/ecardbrasil/brand-wrapped.git
cp -r brand-wrapped/skills/brand-wrapped ~/.claude/skills/
```

For a single project, copy it to `<project>/.claude/skills/` instead. Then ask: *"Create a Wrapped video for my company"*.

You can also use the template alone:

```bash
cp -r skills/brand-wrapped/template my-wrapped && cd my-wrapped
npm install && npm run dev
```

Requires Node 20.19+ or 22.13+. Remotion rendering needs Chrome (downloaded automatically on first render).

## Layout

```
skills/brand-wrapped/
  SKILL.md                workflow the agent follows
  references/             design system, scenes, analogies, copywriting, sound, brand adaptation
  template/               working Remotion project (brand.ts + data.ts drive everything)
```

## Legal

- Code: MIT. See [LICENSE](LICENSE).
- Remotion has its own license (free for individuals and small teams; others need a company license). Read it before commercial use.
- Fonts and sounds: see [NOTICE.md](NOTICE.md).
- Independent homage to a format. Not affiliated with Spotify or any streaming service; no third-party marks or assets are included.

## Contributing

Issues and PRs welcome: new scene types, palettes, unit icons, landmark silhouettes, translations of the references.
