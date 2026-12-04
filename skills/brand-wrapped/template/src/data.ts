import type { SceneData } from "./types";

// The story, scene by scene, in playback order. Replace the sample numbers
// and copy with the brand's real data. Rules of thumb:
//  - "**bold**" in a caption renders bold in the slide's accent color.
//  - 8-10 scenes, one idea each, one punchline per caption.
//  - every number must come from real data supplied by the brand.
export const scenes: SceneData[] = [
  {
    kind: "opener",
    line1: "You drank it.",
    line2: "We counted.",
  },
  {
    kind: "number",
    theme: "violet",
    label: "You ordered",
    value: 48000,
    name: "coffees",
    caption: "One by one. **We counted every cup.**",
  },
  {
    kind: "scale",
    unit: { kind: "bottle", heightM: 0.23 },
    total: 22000,
    stack: { label: "We stacked it all.", name: "22,000 bottles", caption: "One on top of the other: 5 km high." },
    refs: [
      { label: "That's", name: "Christ the Redeemer", plural: "Christ the Redeemer statues", heightM: 38, silhouette: "statue", caption: "He would need an elevator." },
      { label: "Or", name: "Eiffel Tower", plural: "Eiffel Towers", heightM: 330, silhouette: "tower", caption: "Paris called to ask what is going on." },
    ],
    goal: { label: "And it reached", name: "of Everest", heightM: 8849, caption: "Next year **we reach the top.**" },
  },
  {
    kind: "cut",
    theme: "salmon",
    text: "But coffee is not everything.",
  },
  {
    kind: "number",
    theme: "salmon",
    label: "There was also",
    value: 5200,
    name: "croissants",
    size: 220,
    caption: "The only case where **“just one”** became 5,200.",
  },
  {
    kind: "number",
    theme: "lime",
    label: "And still",
    value: 2066,
    name: "cold brews",
    size: 220,
    caption: "2,066 times someone said: **“last one, I promise.”**",
  },
  {
    kind: "number",
    theme: "aqua",
    question: "What about water?",
    label: "Relax, there was",
    value: 8203,
    name: "waters",
    size: 220,
    caption: "At least you stayed hydrated.",
    extra: "Sometimes.",
  },
  {
    kind: "top",
    title: "Your year in orders",
    countLabel: "orders",
    items: [
      { name: "Coffee", count: "48,000" },
      { name: "Water", count: "8,203" },
      { name: "Croissant", count: "5,200" },
      { name: "Cold brew", count: "2,066" },
    ],
  },
  {
    kind: "share",
    theme: "salmon",
    leftTitle: "Top orders",
    left: ["Coffee", "Water", "Croissant", "Cold brew"],
    rightTitle: "Quotes of the year",
    right: ["“Just one more”", "“Last one, I promise”", "“More ice, please”", "“One more water”"],
    stat1: { label: "Items served", value: "63,469" },
    stat2: { label: "Year profile", value: "Just One More" },
  },
  {
    kind: "outro",
    line1: "Next year",
    line2: "there is more.",
    site: "acmecoffee.com",
  },
];
